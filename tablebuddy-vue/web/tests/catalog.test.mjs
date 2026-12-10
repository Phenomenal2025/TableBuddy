import test from 'node:test';
import assert from 'node:assert/strict';
import {ref, effectScope} from 'vue';
import {games, findGame, gameFor, listGames, sourcesFor} from '../src/game.mjs';
import {createSession, validSession, transition, viewOf} from '../src/core.mjs';
import {retrieve, answerQuestion} from '../src/assistant.mjs';
import {useTeaching} from '../src/composables/useTeaching.mjs';
import {useAssistant} from '../src/composables/useAssistant.mjs';
import {createPortalStore} from '../src/portal-store.mjs';
import {createApp} from '../server.mjs';
import {translate} from '../src/i18n.mjs';
import {once} from 'node:events';
import {readdir, readFile} from 'node:fs/promises';

const chinese = /[\u3400-\u9fff]/;

test('六款游戏目录结构完整且英文模式无中文残留', () => {
  assert.equal(games.length, 6);
  const ids = games.map(g => g.id);
  assert.deepEqual(ids, [
    'no-thanks-base',
    'uno-classic',
    'sanguosha-standard',
    'goose-goose-duck',
    'aeon-trespass-odyssey',
    'suspect-no-7',
  ]);
  assert.equal(new Set(ids).size, 6);
  assert.equal(new Set(games.map(g => g.version)).size, 6);

  const enList = listGames('en');
  assert.equal(enList.length, 6);
  for (const item of enList) {
    for (const key of ['title', 'subtitle', 'category', 'editionText', 'summary', 'sampleQuestion']) {
      assert.ok(item[key] && !chinese.test(item[key]), `${item.id}.${key} leaked Chinese: ${item[key]}`);
    }
  }

  for (const pkg of games) {
    assert.ok(pkg.minPlayers <= pkg.defaultPlayers && pkg.defaultPlayers <= pkg.maxPlayers, pkg.id);
    assert.equal(pkg.steps.length, 6, pkg.id);
    assert.equal(pkg.rules.length, 8, pkg.id);
    const ruleIds = new Set(pkg.rules.map(r => r.id));
    for (const step of pkg.steps) {
      assert.ok(step.sources.length >= 1, `${pkg.id}.${step.id}`);
      for (const sid of step.sources) assert.ok(ruleIds.has(sid), `${pkg.id} missing ${sid}`);
    }
    const enPkg = gameFor('en', pkg.id);
    for (const step of enPkg.steps) {
      for (const key of ['title', 'brief', 'text', 'example']) {
        assert.equal(chinese.test(step[key]), false, `${pkg.id} step ${step.id}.${key}`);
      }
    }
    for (const src of sourcesFor([...ruleIds], 'en', pkg.id)) {
      assert.equal(chinese.test(src.title + src.text + src.page), false, `${pkg.id} rule ${src.id}`);
    }
    for (let n = pkg.minPlayers; n <= pkg.maxPlayers; n++) {
      const s = transition(createSession(n, 'mixed', Date.now(), pkg.id), 'next');
      const vEn = viewOf(s, 'en');
      if (vEn.setupDetail) assert.equal(chinese.test(vEn.setupDetail), false, `${pkg.id} ${n}P setupDetail`);
    }
  }
});

test('《第七号嫌疑人》开本导引严格保持零剧透且锁定6人局', () => {
  const raw = JSON.stringify(findGame('suspect-no-7'));
  for (const spoiler of ['红雪', '富兰克林', '安迪', '色盲', '孙强', '鬼手', '陈信']) {
    assert.equal(raw.includes(spoiler), false, `Spoiler leaked: ${spoiler}`);
  }
  assert.throws(() => createSession(5, 'new', Date.now(), 'suspect-no-7'), {code: 'invalidPlayers'});
  assert.throws(() => createSession(7, 'new', Date.now(), 'suspect-no-7'), {code: 'invalidPlayers'});
  const session = createSession(6, 'new', Date.now(), 'suspect-no-7');
  assert.equal(validSession(session), true);
  assert.throws(() => createSession(4, 'new', Date.now(), 'unknown-game'), {code: 'invalidGame'});
});

test('新增五款游戏的人数动态开局提示准确区分配置', () => {
  const uno2 = viewOf(transition(createSession(2, 'new', Date.now(), 'uno-classic'), 'next'), 'zh');
  const uno5 = viewOf(transition(createSession(5, 'new', Date.now(), 'uno-classic'), 'next'), 'zh');
  assert.match(uno2.setupDetail, /等同于跳过牌/);
  assert.match(uno5.setupDetail, /5人.*顺时针/);

  const sgs4 = viewOf(transition(createSession(4, 'new', Date.now(), 'sanguosha-standard'), 'next'), 'zh');
  const sgs8 = viewOf(transition(createSession(8, 'new', Date.now(), 'sanguosha-standard'), 'next'), 'zh');
  assert.match(sgs4.setupDetail, /不加体力上限/);
  assert.match(sgs8.setupDetail, /2忠臣、4反贼/);

  const ggd6 = viewOf(transition(createSession(6, 'new', Date.now(), 'goose-goose-duck'), 'next'), 'en');
  const ggd10 = viewOf(transition(createSession(10, 'new', Date.now(), 'goose-goose-duck'), 'next'), 'en');
  assert.match(ggd6.setupDetail, /1 Duck/);
  assert.match(ggd10.setupDetail, /2–3 Ducks/);

  const ato1 = viewOf(transition(createSession(1, 'familiar', Date.now(), 'aeon-trespass-odyssey'), 'next'), 'zh');
  const ato2 = viewOf(transition(createSession(2, 'familiar', Date.now(), 'aeon-trespass-odyssey'), 'next'), 'zh');
  assert.match(ato1.setupDetail, /1人单刷/);
  assert.match(ato2.setupDetail, /每人分工负责2名/);
});

const multiGameQueries = [
  ['uno-classic', 'zh', '+2可以叠加吗', 'R4'],
  ['uno-classic', 'zh', '变色+4什么时候能出，质疑输了罚几张', 'R5'],
  ['uno-classic', 'en', 'What happens if I forget to yell UNO on my last card?', 'R6'],
  ['sanguosha-standard', 'zh', '主公误杀忠臣有什么惩罚', 'R8'],
  ['sanguosha-standard', 'zh', '乐不思蜀和闪电哪个先判定', 'R5'],
  ['sanguosha-standard', 'en', 'How many cards can I keep in the discard phase when damaged?', 'R7'],
  ['goose-goose-duck', 'zh', '呆呆鸟被鸭子刀死算赢吗', 'R3'],
  ['goose-goose-duck', 'zh', '刀了加拿大鹅会发生什么', 'R6'],
  ['goose-goose-duck', 'en', 'Can dead Geese still do ghost tasks?', 'R8'],
  ['aeon-trespass-odyssey', 'zh', '三旋盘的怒气或危险超过9会怎么样', 'R5'],
  ['aeon-trespass-odyssey', 'en', 'How does the Primordial AI deck and Body Part wounding work?', 'R6'],
  ['suspect-no-7', 'zh', '这部剧本有灵异或变格设定吗', 'R2'],
  ['suspect-no-7', 'zh', '我不是凶手公聊可以撒谎编时间线吗', 'R5'],
  ['suspect-no-7', 'en', 'Should we paraphrase clue cards or read exact wording?', 'R6'],
];

for (const [gameId, lang, q, expectedRule] of multiGameQueries) {
  test(`多游戏规则检索 [${gameId}/${lang}] ${q}`, async () => {
    const pkg = findGame(gameId);
    const hits = retrieve(q, 0, lang, gameId);
    assert.ok(hits.some(r => r.id === expectedRule), `Expected ${expectedRule}, got ${hits.map(r => r.id)}`);
    const res = await answerQuestion({gameId, gameVersion: pkg.version, stepIndex: 0, question: q, language: lang});
    assert.equal(res.mode, 'evidence');
    assert.ok(res.sources.some(r => r.id === expectedRule));
    if (lang === 'en') assert.equal(chinese.test(res.text + res.sources.map(s => s.text).join('')), false);
  });
}

test('Vue状态支持跨游戏切换、持久化恢复与查询中途切换取消', async () => {
  const values = new Map();
  const storage = {getItem: k => values.get(k) ?? null, setItem: (k, v) => values.set(k, v), removeItem: k => values.delete(k)};
  const first = useTeaching(ref('zh'), storage);
  assert.equal(first.selectGame('bad-id'), false);
  assert.equal(first.messageKey.value, 'invalidGame');
  assert.equal(first.selectGame('sanguosha-standard'), true);
  assert.equal(first.start(5, 'new'), true);
  first.act('next');
  assert.equal(first.session.value.gameId, 'sanguosha-standard');
  assert.match(first.view.value.setupDetail, /1主公（体力上限\+1）/);

  const second = useTeaching(ref('en'), storage);
  second.restore();
  assert.equal(second.selectedGameId.value, 'sanguosha-standard');
  assert.equal(second.view.value.gameTitle, 'SanGuoSha: Role Mode');

  const originalFetch = globalThis.fetch;
  const gameId = ref('uno-classic');
  let signal, resolvePending;
  globalThis.fetch = async (_, opts) => {
    signal = opts.signal;
    return new Promise(resolve => { resolvePending = resolve; });
  };
  const scope = effectScope();
  try {
    const assistant = scope.run(() => useAssistant({language: ref('zh'), gameId, stepIndex: ref(0), t: k => translate('zh', k), onAnswered: () => {}}));
    const pending = assistant.ask('可以叠+2吗');
    assert.equal(assistant.asking.value, true);
    gameId.value = 'goose-goose-duck';
    assert.equal(signal.aborted, true);
    assert.equal(assistant.asking.value, false);
    resolvePending(new Response(JSON.stringify({text: 'stale', sources: []})));
    await pending;
    assert.equal(assistant.answer.value, null);
  } finally {
    scope.stop();
    globalThis.fetch = originalFetch;
  }
});

test('所有Vue模板严格避免内联style以符合CSP style-src self', async () => {
  const dir = new URL('../src/components/', import.meta.url);
  const files = (await readdir(dir)).filter(n => n.endsWith('.vue'));
  const sources = await Promise.all(files.map(n => readFile(new URL(n, dir), 'utf8')));
  sources.push(await readFile(new URL('../src/App.vue', import.meta.url), 'utf8'));
  for (const src of sources) {
    assert.equal(/(?:^|\s):?style\s*=/.test(src), false, 'Found inline style attribute violating CSP');
  }
});

test('低内存访客识别与轻量桌长通行证有界存储及HTTP接口正常', async () => {
  const store = createPortalStore({secret: 'unit-test-secret'});
  assert.equal(store.isNewVisitor('192.168.1.9'), true);
  store.markVisitorSeen('192.168.1.9');
  assert.equal(store.isNewVisitor('192.168.1.9'), false);
  for (let i = 0; i < 600; i++) store.markVisitorSeen('10.0.0.' + i);
  assert.ok(store.stats().visitors <= 512);

  const created = store.authenticate({username: '树蓉桌长', passcode: 'aqua2026', badge: '星海桌游吧'});
  assert.equal(created.created, true);
  assert.deepEqual(store.verifyToken(created.token), {username: '树蓉桌长', badge: '星海桌游吧'});
  const again = store.authenticate({username: '树蓉桌长', passcode: 'aqua2026'});
  assert.equal(again.created, false);
  assert.throws(() => store.authenticate({username: '树蓉桌长', passcode: 'wrong'}), {status: 401});

  const server = createApp();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  const base = 'http://127.0.0.1:' + server.address().port;
  try {
    const s1 = await (await fetch(base + '/api/status')).json();
    assert.equal(s1.isNewVisitor, true);
    assert.equal(s1.authSupported, true);
    assert.equal((await fetch(base + '/api/visitor/seen', {method: 'POST', headers: {Origin: 'https://evil.invalid'}})).status, 403);
    assert.equal((await fetch(base + '/api/visitor/seen', {method: 'POST'})).status, 200);
    const s2 = await (await fetch(base + '/api/status')).json();
    assert.equal(s2.isNewVisitor, false);

    const loginRes = await fetch(base + '/api/auth/login', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({username: 'AquaHost', passcode: 'pass1234', badge: 'AquaClub'}),
    });
    assert.equal(loginRes.status, 200);
    const loginData = await loginRes.json();
    assert.equal(loginData.created, true);
    const authedStatus = await (await fetch(base + '/api/status', {headers: {Authorization: 'Bearer ' + loginData.token}})).json();
    assert.equal(authedStatus.user.username, 'AquaHost');
    assert.equal(authedStatus.user.badge, 'AquaClub');
  } finally {
    server.closeAllConnections();
    await new Promise(r => server.close(r));
  }
});
