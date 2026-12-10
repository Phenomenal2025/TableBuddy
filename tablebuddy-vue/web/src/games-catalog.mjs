function attachTranslations(pkg, englishRules, englishSteps) {
  for (const rule of pkg.rules) rule.en = englishRules[rule.id];
  for (let i = 0; i < pkg.steps.length; i++) pkg.steps[i].en = englishSteps[i];
  return pkg;
}

const unoGame = attachTranslations({
  id: 'uno-classic',
  version: 'mattel-108-classic-v1',
  title: 'UNO 经典版',
  subtitle: '聚会卡牌带新助手',
  icon: 'uno',
  category: '聚会卡牌 · 2至10人',
  editionText: 'Mattel 108张官方标准规则 · 不叠牌与+4质疑制',
  summary: '破冰聚会常青树：按颜色、数字或功能接牌，厘清官方“不叠+2/+4”与变色+4验牌质疑机制，剩最后一张记得喊UNO。',
  sampleQuestion: '例如：上一家出了+2，我能叠一张+2转给下家吗？',
  minPlayers: 2,
  maxPlayers: 10,
  defaultPlayers: 4,
  setupStepId: 'setup',
  scope: '依据Mattel 108张标准UNO英文规则整理；重点区分官方不叠牌规则与常见村规。',
  source: {
    title: 'Mattel Official UNO 108-Card Instructions',
    url: 'https://service.mattel.com/instruction_sheets/42003pr.pdf',
  },
  enMeta: {
    title: 'UNO Classic',
    subtitle: 'Party card game onboarding guide',
    category: 'Party Card · 2–10P',
    editionText: 'Mattel 108-card official rules · No stacking & Wild +4 challenge',
    summary: 'Classic party card race: match colors, numbers, or symbols, settle official non-stacking vs house rules, and challenge illegal Wild +4 plays.',
    sampleQuestion: 'For example: can I stack a Draw Two on another Draw Two?',
    scope: 'Based on Mattel’s official 108-card UNO instructions, distinguishing official non-stacking rules from house rules.',
  },
  setupNote(players, language) {
    if (players === 2) {
      return language === 'en'
        ? '2 players: Deal 7 cards each. Reverse acts like Skip, letting you play again immediately.'
        : '本桌2人：每人发7张手牌；两人局打出反转牌等同于跳过牌，出牌者可立即再行动一次。';
    }
    return language === 'en'
      ? `${players} players: Deal 7 cards each. Play starts to the dealer’s left and moves clockwise.`
      : `本桌${players}人：每人发7张起始手牌，由发牌者左手边第一位开始按顺时针轮流出牌。`;
  },
  rules: [
    {id: 'R1', title: '人数与牌组', page: '1', text: '支持2至10人，共108张牌：红黄绿蓝数字牌76张、功能牌24张（跳过、反转、+2各8张）、黑色万能牌8张（变色、变色+4各4张）。', terms: ['人数', '几人', '多少张', '108', '牌组', '构成', '颜色', '几种牌']},
    {id: 'R2', title: '发牌与首张翻牌', page: '1', text: '每人发7张手牌，余牌面朝下作摸牌堆，翻开顶牌作弃牌堆起点。首张翻到功能牌需立即生效；若首张为变色+4则放回牌堆重洗重翻。', terms: ['发牌', '几张', '7张', '起始', '开局', '第一张', '首张', '弃牌堆', '摸牌堆']},
    {id: 'R3', title: '出牌匹配与摸牌', page: '1', text: '轮到你时，打出一张与弃牌堆顶颜色、数字或图标相同的牌，或打出黑色万能牌。无牌可出或不想出时摸1张牌；若摸到的这张牌能出，可当场打出，但不得改出原本手里的牌。', terms: ['出牌', '怎么出', '匹配', '颜色', '数字', '没牌', '无牌', '摸牌', '不想出', '保留']},
    {id: 'R4', title: '功能牌与两人局特例', page: '1', text: '+2牌令下家摸2张并跳过回合；跳过牌令下家失去回合；反转牌改变出牌方向（2人局中反转牌等同于跳过牌）。官方标准规则不允许将+2或+4叠加转移给下一家。', terms: ['功能牌', '+2', '加二', '加2', '叠加', '叠牌', '跳过', '反转', '转向', '两人', '2人', '村规']},
    {id: 'R5', title: '变色+4限制与质疑', page: '2', text: '变色牌可随时打出并指定新颜色。变色+4仅在你手中没有与当前弃牌堆“相同颜色”的牌时才可合法打出（有同数字或功能牌仍可出）。受罚下家可质疑并验牌：若违规，出牌者改摸4张；若合法，质疑者改摸6张。', terms: ['+4', '加四', '加4', '变色', '万能', '黑牌', '质疑', '挑战', '验牌', '违规', '偷出', '6张', '六张']},
    {id: 'R6', title: '喊UNO与漏喊罚牌', page: '2', text: '打出倒数第二张牌（手牌即将只剩1张）时必须喊“UNO”。若漏喊且在下家开始行动（出牌或摸牌）前被任何人抓到，须罚摸2张牌。', terms: ['喊uno', 'uno', '最后一张', '剩一张', '倒数第二', '忘记', '漏喊', '抓到', '罚牌', '罚摸']},
    {id: 'R7', title: '单局结束与功能牌收尾', page: '2', text: '率先出完所有手牌者赢得本小局。若最后一张打出的是+2或变色+4，下家仍须照常摸满罚牌后再统计手牌分数。', terms: ['出完', '最后出', '收尾', '结束', '赢', '获胜', '最后一张+2', '最后一张+4']},
    {id: 'R8', title: '500分结算规则', page: '2', text: '小局胜者获得其余玩家剩余手牌总分：数字牌按面值（0至9分），+2/跳过/反转每张20分，变色/变色+4每张50分。多局累计率先达到500分者获总冠军；单局速玩则以先出完手牌为准。', terms: ['计分', '算分', '分数', '500', '20分', '50分', '面值', '结算', '总分']}
  ],
  steps: [
    {id: 'goal', title: '这局怎么赢', brief: '先把手里所有牌出光的人赢下本局。', text: '目标非常直接：谁先把自己的手牌全部打光，谁就赢下这一局。休闲局一局定胜负；标准积分局则搜集别人剩牌的分数，先到500分获胜。', example: '你打出了手里最后一张红色5，本小局立刻结束，大家开始亮牌或开下一把。', sources: ['R7', 'R8']},
    {id: 'setup', title: '发牌与起手翻牌', brief: '每人7张牌，翻开牌堆顶第1张作为起点。', text: '洗匀108张牌，每人发7张。剩余牌扣放作摸牌堆，翻开顶上1张放到旁边作弃牌堆。如果首张恰好是变色+4，塞回牌堆重洗重翻。', example: '首张翻出绿色跳过牌，发牌者左手边第1位直接跳过，由第2位开始出绿牌或跳过牌。', sources: ['R1', 'R2']},
    {id: 'action', title: '轮到你时怎么出牌', brief: '跟颜色、跟数字或跟图标；不出就摸1张。', text: '打出一张和桌面顶牌“同颜色、同数字或同功能图标”的牌，或者直接打黑色万能牌。无牌可出就摸1张，摸到的牌如果能接上，可以立刻打出。', example: '桌面是蓝色7，你可以出任意蓝牌、其他颜色的7，或黑色变色牌。', sources: ['R3']},
    {id: 'turn', title: '功能牌与官方不叠牌', brief: '+2/+4直接生效并跳过下家，官方规则不叠牌。', text: '跳过牌让下家停一轮，反转牌调转顺逆时针。官方规则里被打出+2或+4时，下家必须摸牌并跳过自己的出牌回合，不能再叠一张+2转嫁（若本桌约定村规叠牌，请组局者开局前统一）。', example: '上家打出黄色+2，按官方规则你必须摸2张牌并跳过本回合，由你的下家继续出黄牌。', sources: ['R4']},
    {id: 'wild', title: '变色+4质疑与喊UNO', brief: '没同色牌才能出+4；剩最后1张时必须喊UNO。', text: '变色+4只能在手里“没有当前颜色牌”时打出；下家怀疑你藏了同色牌可以质疑：抓对由你摸4张，抓错质疑者摸6张。另外打出倒数第2张牌时记得喊“UNO”，被抓漏喊要罚摸2张！', example: '桌面是红牌，你手里其实还有红3却偷出+4，下家质疑验牌后，改为你受罚摸4张。', sources: ['R5', 'R6']},
    {id: 'practice', title: '统一房规即可开打', brief: '确认是否采用不叠牌与单局胜负制，开始首轮。', text: '开打前组局者只需带大家确认两件事：一是否按官方规则禁止叠+2/+4，二本场是单局出完即赢还是算500分。确认后由发牌者左手边第一位出牌！', example: '组局者抽问新手：摸上来的那张牌能出，可以当场打出去吗？剩1张牌忘喊UNO罚几张？', sources: ['R3', 'R4', 'R6', 'R8']}
  ]
}, {
  R1: {title: 'Players and deck', text: 'Supports 2–10 players with 108 cards: 76 number cards (0–9 in four colors), 24 action cards (Skip, Reverse, Draw Two), and 8 black Wild cards (Wild, Wild Draw Four).', terms: ['players', 'player count', '108', 'deck', 'cards', 'colors', 'how many cards']},
  R2: {title: 'Dealing and first card', text: 'Deal 7 cards to each player. Flip the top card of the draw pile to start the discard pile. Action cards apply immediately; reshuffle if the first card is Wild Draw Four.', terms: ['deal', 'setup', '7 cards', 'seven cards', 'first card', 'discard', 'draw pile']},
  R3: {title: 'Matching and drawing', text: 'Match the top discard by color, number, or symbol, or play a Wild card. Otherwise draw 1 card; if that drawn card is playable, you may play it immediately, though not another card from hand.', terms: ['match', 'play', 'color', 'number', 'symbol', 'draw', 'cannot play', 'pass']},
  R4: {title: 'Action cards and 2-player rule', text: 'Draw Two makes the next player draw 2 and miss their turn; Skip skips the next player; Reverse flips direction (acts like Skip with 2 players). Official rules forbid stacking +2 or +4.', terms: ['action', 'draw two', '+2', 'stack', 'stacking', 'skip', 'reverse', 'two players', '2 players', 'house rule']},
  R5: {title: 'Wild Draw Four and challenge', text: 'Wild Draw Four is legal only when you hold no card matching the current color. The targeted player may challenge: if guilty, the user draws 4; if legal, the challenger draws 6.', terms: ['wild', '+4', 'draw four', 'challenge', 'illegal', 'bluff', '6 cards', 'six cards']},
  R6: {title: 'Calling UNO', text: 'Yell “UNO” when playing your next-to-last card. If caught before the next player acts, draw 2 penalty cards.', terms: ['uno', 'yell', 'call uno', 'last card', 'one card', 'forgot', 'penalty', 'caught']},
  R7: {title: 'Ending a round', text: 'The first player to empty their hand wins the round. If the final card is Draw Two or Wild Draw Four, the next player still draws those cards before scoring.', terms: ['empty hand', 'go out', 'end round', 'last card +2', 'last card +4', 'win round']},
  R8: {title: '500-point scoring', text: 'Round winner scores opponents’ remaining cards: numbers at face value, action cards 20 each, Wilds 50 each. First to 500 wins overall, or play single rounds.', terms: ['score', 'scoring', 'points', '500', '20 points', '50 points', 'winner']}
}, [
  {title: 'Know the goal', brief: 'Be the first player to empty your hand.', text: 'Empty your hand before everyone else to win the round. Casual tables play single rounds; standard games tally leftover hands until someone reaches 500 points.', example: 'When you play your final Red 5, the round ends right away.', sources: ['R7', 'R8']},
  {title: 'Deal and flip the starter', brief: 'Deal 7 cards each and turn over 1 starter card.', text: 'Shuffle all 108 cards and deal 7 per player. Flip the top card of the draw pile to begin. Reshuffle if the starter is a Wild Draw Four.', example: 'If the starter is a Green Skip, the player to the dealer’s left loses their first turn.', sources: ['R1', 'R2']},
  {title: 'Match or draw on your turn', brief: 'Match color, number, or symbol, or draw 1 card.', text: 'Play one card matching the discard’s color, number, or symbol, or play a black Wild. If you have no match, draw 1 card and play it immediately if legal.', example: 'On a Blue 7, you can play any Blue card, any 7, or a Wild.', sources: ['R3']},
  {title: 'Action cards and no stacking', brief: '+2 and +4 skip the victim; official rules disallow stacking.', text: 'Skip costs the next player a turn and Reverse flips turn order. Under official Mattel rules, you cannot stack a +2 onto another +2; agree ahead of time if using house rules.', example: 'If the player before you plays Yellow +2, you draw 2 cards and miss your turn.', sources: ['R4']},
  {title: 'Wild +4 challenges and UNO call', brief: 'Only play +4 with no matching color; call UNO at 1 card.', text: 'Play Wild +4 only when holding zero cards of the active color; a challenge costs 4 cards if guilty or 6 cards to a wrong challenger. Call “UNO” when dropping to 1 card or draw 2 if caught.', example: 'Hiding a Red 3 while playing Wild +4 on Red loses a challenge and forces you to draw 4.', sources: ['R5', 'R6']},
  {title: 'Confirm table rules and start', brief: 'Confirm stacking preference and single-round vs 500 points.', text: 'Before starting, let the host confirm two choices: official non-stacking vs house-rule stacking, and single-round win vs 500 points. Then play clockwise from the dealer’s left.', example: 'Check: can you play the card you just drew? What is the penalty for forgetting to call UNO?', sources: ['R3', 'R4', 'R6', 'R8']}
]);

const sanguoshaDistributions = {
  4: {zh: '1主公（4人局不加体力上限）、1忠臣、1反贼、1内奸', en: '1 Lord (no bonus max HP at 4P), 1 Loyalist, 1 Rebel, 1 Renegade'},
  5: {zh: '1主公（体力上限+1）、1忠臣、2反贼、1内奸', en: '1 Lord (+1 max HP), 1 Loyalist, 2 Rebels, 1 Renegade'},
  6: {zh: '1主公（体力上限+1）、1忠臣、3反贼、1内奸', en: '1 Lord (+1 max HP), 1 Loyalist, 3 Rebels, 1 Renegade'},
  7: {zh: '1主公（体力上限+1）、2忠臣、3反贼、1内奸', en: '1 Lord (+1 max HP), 2 Loyalists, 3 Rebels, 1 Renegade'},
  8: {zh: '1主公（体力上限+1）、2忠臣、4反贼、1内奸', en: '1 Lord (+1 max HP), 2 Loyalists, 4 Rebels, 1 Renegade'},
  9: {zh: '1主公（体力上限+1）、3忠臣、4反贼、1内奸', en: '1 Lord (+1 max HP), 3 Loyalists, 4 Rebels, 1 Renegade'},
  10: {zh: '1主公（体力上限+1）、3忠臣、4反贼、2内奸', en: '1 Lord (+1 max HP), 3 Loyalists, 4 Rebels, 2 Renegades'},
};

const sanguoshaGame = attachTranslations({
  id: 'sanguosha-standard',
  version: 'yoka-standard-role-v1',
  title: '三国杀·标准身份局',
  subtitle: '经典身份博弈带新助手',
  icon: 'crown',
  category: '身份博弈 · 4至10人',
  editionText: '游卡标准版身份局 · 主忠反内四阵营与六阶段回合',
  summary: '国民级暗置身份卡牌：主公亮明、忠反内潜伏博弈，按4至10人自动算配比，拆解六阶段流程、距离加减马与击杀奖惩。',
  sampleQuestion: '例如：主公误杀了忠臣要受什么惩罚？一回合能出几张杀？',
  minPlayers: 4,
  maxPlayers: 10,
  defaultPlayers: 5,
  setupStepId: 'setup',
  scope: '依据游卡桌游《三国杀》标准版身份局规则整理，覆盖身份分配、六阶段回合、距离与奖惩。',
  source: {
    title: '游卡桌游《三国杀》标准版官方规则',
    url: 'https://www.sanguosha.com/',
  },
  enMeta: {
    title: 'SanGuoSha: Role Mode',
    subtitle: 'Standard hidden-role card battle guide',
    category: 'Hidden Roles · 4–10P',
    editionText: 'Yoka Standard Role Mode · 4 roles & 6 turn phases',
    summary: 'Iconic hidden-loyalty card battle: balance Lord, Loyalist, Rebel, and Renegade goals across 6 turn phases, weapon ranges, and Peach rescues.',
    sampleQuestion: 'For example: what happens if the Lord eliminates a Loyalist?',
    scope: 'Summarized from Yoka Games’ Standard SanGuoSha Role Mode rules covering role setup, 6 turn phases, range, and rewards.',
  },
  setupNote(players, language) {
    const info = sanguoshaDistributions[players] || sanguoshaDistributions[5];
    return language === 'en'
      ? `${players} players role setup: ${info.en}.`
      : `本桌${players}人身份配置：${info.zh}。`;
  },
  rules: [
    {id: 'R1', title: '人数与身份分配', page: '1', text: '支持4至10人。主公亮明身份，其余暗置：4人1主1忠1反1内；5人1主1忠2反1内；6人1主1忠3反1内；7人1主2忠3反1内；8人1主2忠4反1内；9人1主3忠4反1内；10人1主3忠4反2内。', terms: ['人数', '几人', '身份', '配置', '分配', '几个反贼', '几个忠臣', '内奸', '5人', '8人', '6人']},
    {id: 'R2', title: '四身份胜利条件', page: '1', text: '主公与忠臣：消灭所有反贼和内奸。反贼：只要主公阵亡即立刻获胜（不论反贼是否存活）。内奸：须先除掉除主公外的所有忠臣、反贼与其他内奸，最后单挑击杀主公并存活。', terms: ['怎么赢', '获胜', '胜利条件', '主公', '忠臣', '反贼', '单挑', '内奸怎么赢']},
    {id: 'R3', title: '选将、体力与起手牌', page: '2', text: '主公先选武将并展示，5人及以上局主公体力上限+1（4人局不加）；其余玩家选将后同时亮出。每人按武将勾玉置好体力牌，并摸4张起始手牌，由主公开始逆时针行动。', terms: ['选将', '武将', '体力', '血量', '勾玉', '主公加血', '起始手牌', '4张', '逆时针', '右手']},
    {id: 'R4', title: '六阶段回合顺序', page: '2', text: '每个回合严格按六阶段推进：1准备阶段、2判定阶段、3摸牌阶段（默认摸2张）、4出牌阶段、5弃牌阶段、6结束阶段。', terms: ['阶段', '流程', '顺序', '回合', '摸几张', '摸牌', '准备', '结束']},
    {id: 'R5', title: '判定区与后置先判', page: '3', text: '延时锦囊（乐不思蜀、闪电等）在判定阶段从牌堆顶翻1张牌看花色点数结算。若判定区有多张延时锦囊，遵循“后放置的先判定”原则；乐不思蜀非红桃则跳过出牌阶段。', terms: ['判定', '乐不思蜀', '闪电', '兵粮寸断', '延时', '先后', '顺序', '后置先判', '红桃']},
    {id: 'R6', title: '出牌限制与距离', page: '3', text: '出牌阶段默认只能使用1张【杀】（装备诸葛连弩或特定武将技除外），且目标须在攻击范围内。相邻座位距离为1；-1马使你算别人距离-1，+1马使别人算你距离+1；装备区不可放同名类别外的重复装备。', terms: ['杀', '几次杀', '一张杀', '距离', '攻击范围', '马', '+1马', '-1马', '武器', '连弩', '装备']},
    {id: 'R7', title: '弃牌与手牌上限', page: '4', text: '弃牌阶段检查手牌数量，默认手牌上限等于“当前剩余体力值”（非体力上限）。受伤掉血后，回合结束前留得住的手牌也会随之变少。', terms: ['弃牌', '手牌上限', '留几张', '上限', '掉血', '当前体力']},
    {id: 'R8', title: '濒死求桃与击杀奖惩', page: '4', text: '体力扣至0时进入濒死，仅自己可用【桃】或【酒】（标准版以桃为准），他人只能出【桃】救援；无人救则阵亡亮出身份。任何角色击杀反贼立即摸3张牌；主公若亲手误杀忠臣，须弃置自己全部手牌与装备。', terms: ['濒死', '死', '阵亡', '桃', '救人', '奖惩', '奖励', '惩罚', '杀反贼', '杀忠臣', '误杀', '摸三张', '摸3张']}
  ],
  steps: [
    {id: 'goal', title: '分清四大身份目标', brief: '主公亮明，忠臣护主，反贼杀主，内奸最后单挑主公。', text: '每人抽一张身份牌，只有主公公开亮出。忠臣帮主公清场；反贼只要打死主公就全员立刻获胜；内奸最特殊，必须先熬死所有忠臣和反贼，最后1对1击败主公才算赢。', example: '场上只剩主公、1名反贼和内奸时，内奸若先帮反贼打死主公，赢家是反贼而不是内奸！', sources: ['R1', 'R2']},
    {id: 'setup', title: '选将、排血量与发4张牌', brief: '主公先选将（5人以上+1血），全员摸4张起始手牌。', text: '按本桌人数配齐身份牌。主公先选定武将亮出（5人及以上主公多1点体力上限），其余人选好武将后一起亮开，每人发4张起始手牌，从主公起按逆时针方向轮流进行。', example: '5人局主公选了4血曹操，开局拥有5点体力上限；4人局主公则维持原武将血量。', sources: ['R1', 'R3']},
    {id: 'action', title: '记住回合六步口诀', brief: '准备→判定→摸2张牌→出牌→按当前血量弃牌→结束。', text: '轮到你时按顺序走：先看面前有没有“乐不思蜀/闪电”需要翻牌判定（后贴上的先判）；再摸2张牌；接着出牌；不想出了进入弃牌阶段，手牌不能超过“当前剩余血量”。', example: '你原本4血上限，现在只剩2点血，手里有5张牌，弃牌阶段必须扔掉3张，只留2张过回合。', sources: ['R4', 'R5', 'R7']},
    {id: 'turn', title: '出杀次数与距离怎么算', brief: '默认每回合限出1张【杀】，看清武器与加减1马。', text: '没装诸葛连弩时，一回合只能出1张【杀】，被打的人出【闪】抵消。没装武器时攻击范围为1，只能打左右相邻的人；装武器看武器射程，+1马防别人够到你，-1马帮你够到别人。', example: '你和目标中间隔了1个人（距离为2），装上攻击范围2的雌雄双股剑或一匹-1马就能杀到他。', sources: ['R6']},
    {id: 'score', title: '濒死求桃与击杀奖惩', brief: '0血时全桌可出【桃】救；杀反贼摸3张，主杀忠弃光牌。', text: '血量归零先别翻身份，按逆时针问大家救不救，任何人出一张【桃】就能救回1血。救不活才翻开身份牌：谁打死反贼谁立刻摸3张牌；要是主公亲手打死忠臣，主公要把手牌和装备全弃光！', example: '内奸补刀打死一名反贼，内奸立刻摸3张牌补充实力。', sources: ['R8']},
    {id: 'practice', title: '主公起手试跑第一轮', brief: '新手先观察谁在攻击主公，再决定牌留给谁。', text: '第一轮还没看清别人身份前，忠臣和主公尽量别盲目乱砍未知队友。把手机放桌边，从主公开始摸2张牌正式进入首轮，卡在锦囊或距离计算时随时点右侧检索。', example: '组局者确认：只剩1点血时回合结束最多留几张牌？贴了闪电又被贴乐不思蜀，先判哪张？', sources: ['R5', 'R6', 'R7', 'R8']}
  ]
}, {
  R1: {title: 'Player count and role mix', text: 'Supports 4–10 players. Only the Lord reveals their role: 4P (1L/1Lo/1Reb/1Ren), 5P (1/1/2/1), 6P (1/1/3/1), 7P (1/2/3/1), 8P (1/2/4/1), 9P (1/3/4/1), 10P (1/3/4/2).', terms: ['players', 'roles', 'distribution', 'setup', 'how many rebels', '5 players', '8 players']},
  R2: {title: 'Victory conditions', text: 'Lord & Loyalists: eliminate all Rebels and Renegades. Rebels: eliminate the Lord. Renegade: eliminate all Loyalists, Rebels, and other Renegades first, then defeat the Lord 1-on-1.', terms: ['win', 'victory', 'goal', 'lord', 'loyalist', 'rebel', 'renegade', '1v1']},
  R3: {title: 'Hero pick, HP, and starting hand', text: 'The Lord picks a hero first (+1 max HP with 5+ players). Others pick secretly and reveal together. Everyone draws 4 starting cards; play goes counter-clockwise from the Lord.', terms: ['hero', 'hp', 'health', 'bonus hp', 'starting hand', '4 cards', 'counter-clockwise']},
  R4: {title: 'Six turn phases', text: 'Each turn runs through 6 phases in order: 1 Start, 2 Judgment, 3 Draw (draw 2 cards), 4 Action/Play, 5 Discard, 6 End.', terms: ['phases', 'turn order', 'draw phase', 'draw 2', 'sequence']},
  R5: {title: 'Judgment and LIFO order', text: 'Delayed scrolls resolve in the Judgment phase by flipping the top deck card. Multiple delayed scrolls resolve last-in, first-out (most recently placed resolves first).', terms: ['judgment', 'delayed', 'indulgence', 'lightning', 'order', 'lifo', 'hearts']},
  R6: {title: 'Strike limit and distance', text: 'Normally you may play only 1 Strike per Action phase within your attack range. Adjacent seats are at distance 1; -1 mounts shorten your distance to others, +1 mounts lengthen theirs to you.', terms: ['strike', 'attack', 'limit', 'once per turn', 'distance', 'range', 'mount', 'horse', 'weapon', 'crossbow']},
  R7: {title: 'Discard and hand limit', text: 'In the Discard phase, your hand limit equals your current remaining HP (not max HP). Taking damage lowers how many cards you can keep.', terms: ['discard', 'hand limit', 'keep cards', 'current hp', 'damaged']},
  R8: {title: 'Brink of death and rewards/penalties', text: 'At 0 HP, any player may play Peach to save the dying hero (+1 HP). Eliminating a Rebel rewards the killer with 3 drawn cards; if the Lord kills a Loyalist, the Lord discards all hand and equipped cards.', terms: ['dying', '0 hp', 'peach', 'save', 'death', 'reward', 'penalty', 'kill rebel', 'kill loyalist', 'draw 3']}
}, [
  {title: 'Understand the four roles', brief: 'Lord is public; Loyalists guard, Rebels hunt Lord, Renegade duels Lord last.', text: 'Everyone gets a secret role except the Lord. Loyalists win with the Lord; Rebels win immediately if the Lord dies; the Renegade must clear everyone else before defeating the Lord one-on-one.', example: 'If a Rebel, the Renegade, and the Lord remain, killing the Lord right away hands victory to the Rebels!', sources: ['R1', 'R2']},
  {title: 'Pick heroes and deal 4 cards', brief: 'Lord picks first (+1 HP at 5+ players); deal 4 cards each.', text: 'Prepare the role cards for your headcount. The Lord reveals their hero first (gaining +1 max HP at 5–10 players), everyone else reveals heroes, draws 4 cards, and plays counter-clockwise.', example: 'In a 5-player game, a 4-HP Lord hero starts with 5 max HP.', sources: ['R1', 'R3']},
  {title: 'Follow the 6 turn phases', brief: 'Start → Judgment → Draw 2 → Play → Discard to current HP → End.', text: 'Resolve any delayed scrolls in front of you first (newest scroll first), draw 2 cards, play cards, then discard down to your current remaining HP before ending your turn.', example: 'At 2 current HP out of 4 max HP, you can keep at most 2 cards in hand at turn end.', sources: ['R4', 'R5', 'R7']},
  {title: 'One Strike limit and range', brief: 'Play at most 1 Strike per turn within weapon and mount range.', text: 'Without a Repeating Crossbow, you may use only 1 Strike per turn, countered by Dodge. Base range is 1 (neighbors); weapons extend attack range while +1/-1 mounts modify seat distance.', example: 'A seat two spots away (distance 2) becomes reachable with a range-2 weapon or a -1 mount.', sources: ['R6']},
  {title: 'Dying rescues and kill rewards', brief: 'Anyone can Peach at 0 HP; +3 cards for killing a Rebel.', text: 'At 0 HP, ask around the table for a Peach before revealing the role. Whoever kills a Rebel draws 3 cards immediately; if the Lord kills a Loyalist, the Lord loses all hand and equipment cards.', example: 'Finishing off a Rebel lets the attacker immediately draw 3 cards.', sources: ['R8']},
  {title: 'Run the Lord’s opening turn', brief: 'Observe table targets before spending key cards.', text: 'Hold off reckless attacks until roles surface through actions. Place the phone aside, let the Lord draw 2 cards to start Round 1, and search rules whenever range or scroll timing gets tricky.', example: 'Check: how many cards can a 1-HP hero keep? Which delayed scroll resolves first when two are stacked?', sources: ['R5', 'R6', 'R7', 'R8']}
]);

const gooseDuckGame = attachTranslations({
  id: 'goose-goose-duck',
  version: 'gaggle-social-v1',
  title: '鹅鸭杀',
  subtitle: '多阵营社交推理带新助手',
  icon: 'duck',
  category: '社交推理 · 5至16人',
  editionText: 'Gaggle官方核心规则 · 鹅/鸭/中立三阵营与会议投票',
  summary: '欢乐多人社交推理：好人鹅做任务修破坏、坏鸭子钻管出刀、呆呆鸟与鹈鹕各自独赢，附线下联机防场外与报警投票指南。',
  sampleQuestion: '例如：呆呆鸟被鸭子刀死算赢吗？加拿大鹅被刀会发生什么？',
  minPlayers: 5,
  maxPlayers: 16,
  defaultPlayers: 8,
  setupStepId: 'setup',
  scope: '依据Gaggle Studios《Goose Goose Duck》标准模式整理，涵盖三阵营胜负、跑图任务、破坏、报警会议与幽灵守则。',
  source: {
    title: 'Gaggle Studios Goose Goose Duck Official Guide',
    url: 'https://gaggle.fun/goose-goose-duck',
  },
  enMeta: {
    title: 'Goose Goose Duck',
    subtitle: 'Multi-faction social deduction guide',
    category: 'Social Deduction · 5–16P',
    editionText: 'Gaggle standard rules · Geese, Ducks & Neutrals',
    summary: 'Lively multi-faction deduction: Geese run tasks, Ducks sabotage in the dark, and Dodos bait votes—complete with table silence etiquette.',
    sampleQuestion: 'For example: does the Dodo win if killed by a Duck at night?',
    scope: 'Based on Gaggle Studios’ Goose Goose Duck standard mode covering faction goals, tasks, sabotage, meetings, and ghost etiquette.',
  },
  setupNote(players, language) {
    const plan = players <= 6
      ? {zh: '建议1只鸭子＋1名中立（其余为鹅）', en: '1 Duck + 1 Neutral (rest Geese)'}
      : players <= 9
        ? {zh: '建议2只鸭子＋1至2名中立（其余为鹅）', en: '2 Ducks + 1–2 Neutrals (rest Geese)'}
        : players <= 12
          ? {zh: '建议2至3只鸭子＋2名中立（其余为鹅）', en: '2–3 Ducks + 2 Neutrals (rest Geese)'}
          : {zh: '建议3只鸭子＋2至3名中立（其余为鹅）', en: '3 Ducks + 2–3 Neutrals (rest Geese)'};
    return language === 'en'
      ? `${players} players lobby balance: ${plan.en}.`
      : `本桌${players}人开房建议配比：${plan.zh}。`;
  },
  rules: [
    {id: 'R1', title: '人数与三大阵营', page: '1', text: '支持5至16人同局（8至12人体验最佳），分为好人“鹅阵营”、坏人“鸭子阵营”以及各自独立结算的“中立阵营”。', terms: ['人数', '几人', '阵营', '几种身份', '好人', '坏人', '狼人', '鹅', '鸭子', '中立']},
    {id: 'R2', title: '鹅与鸭子的获胜方式', page: '1', text: '鹅阵营获胜：做满全队任务进度条至100%，或投票淘汰全部鸭子及带刀威胁中立（如猎鹰、鹈鹕）。鸭子阵营获胜：击杀至存活人数占优/清场，或触发倒计时破坏且鹅未按时修好。', terms: ['怎么赢', '胜利', '获胜', '鹅怎么赢', '鸭子怎么赢', '任务条', '进度条', '人数相等']},
    {id: 'R3', title: '常见中立角色目标', page: '2', text: '中立角色单独赢：呆呆鸟必须“在会议中被大家投票投出局”才独赢（被刀死直接输）；鹈鹕要把场上存活者全吞进肚子；鸽子需在同一回合内贴身感染所有存活玩家；猎鹰需活到最后清场。', terms: ['呆呆鸟', '呆呆', '鹈鹕', '鸽子', '猎鹰', '秃鹫', '中立怎么赢', '被刀算赢吗', '投出局']},
    {id: 'R4', title: '跑图任务与假任务', page: '2', text: '自由行动阶段，鹅去地图黄点完成小游戏推进任务条（肉汁做任务还能攒赏金并防单刀）。鸭子和中立看到的是“伪装假任务”，做完不会增加好人任务进度。', terms: ['任务', '假任务', '伪装', '跑图', '肉汁', '怎么做任务']},
    {id: 'R5', title: '鸭子出刀、钻管与破坏', page: '3', text: '鸭子出刀有冷却时间（CD），部分角色可钻通风管道或变形。鸭子还能发动“破坏”（关灯缩视野、锁门、火灾/反应堆倒计时）；倒计时破坏必须由玩家赶去指定点修复，否则鸭子直接获胜。', terms: ['破坏', '关灯', '倒计时', '修复', '修机器', '钻管道', '通风口', '出刀', '冷却', 'cd']},
    {id: 'R6', title: '发现鹅腿报警与拉铃', page: '3', text: '看到地上的“鹅腿（尸体）”可按报警键立刻召集全员开会（若击杀“加拿大鹅”，凶手会在约1秒后自动强制报警！）。也可回大厅按紧急摇铃开会，但摇铃有开局冷却与次数限制。', terms: ['报警', '尸体', '鹅腿', '加拿大鹅', '拉铃', '摇铃', '开会', '紧急会议', '自动报警']},
    {id: 'R7', title: '会议发言与相对多数投票', page: '4', text: '开会时存活玩家按顺序报位置、聊行动线与身份，随后投票或点“跳过投票”。得票最高者出局；若最高票平票，或“跳过”票数不少于最高个人得票，则本轮无人被放逐。', terms: ['投票', '平票', '弃票', '跳过', '放逐', '出局', '发言', '多数']},
    {id: 'R8', title: '幽灵任务与线下防场外守则', page: '4', text: '出局玩家变为幽灵，鹅幽灵仍可继续做任务帮队友涨进度，但幽灵绝不可开麦、打手势或叹气暴露凶手。线下面对面联机时，约定自由阶段全员保持安静或仅局内近距语音，杜绝场外报点。', terms: ['幽灵', '死人', '死了还能做任务吗', '场外', '闭麦', '说话', '线下', '面杀', '房规', '首轮拉铃']}
  ],
  steps: [
    {id: 'goal', title: '先认清你是哪只鸟', brief: '鹅做任务抓坏人，鸭子搞破坏刀人，中立各玩各的独赢条件。', text: '开局看清自己的底牌颜色：鹅是好人，靠做满任务或投光坏人赢；鸭子是坏人，靠暗中出刀或倒计时破坏赢；中立既不帮鹅也不帮鸭，只达成自己卡面上的特殊目标就独赢。', example: '抽到中立“呆呆鸟”，你要故意装得像坏人骗大家投票投你；如果晚上被鸭子刀死就算失败！', sources: ['R1', 'R2', 'R3']},
    {id: 'setup', title: '建房配板子与定房规', brief: '按人数配鸭子与中立，约定首轮禁盲拉铃与线下防场外。', text: '房主按本桌人数勾选鸭子与中立数量，新手局建议先开加拿大鹅、警长、肉汁、呆呆鸟等技能直白的角色。线下围坐联机时请把设备外放调低或戴单边耳机，死了别惊呼报凶手！', example: '8人新手推荐板：加拿大鹅、警长、肉汁、网红、侦探、刺客鸭、变形鸭、呆呆鸟。', sources: ['R1', 'R3', 'R8']},
    {id: 'action', title: '自由跑图：任务、报团与破坏', brief: '鹅结伴做任务修破坏，鸭子趁落单或关灯时出刀。', text: '进入地图后，鹅跟着小地图任务点做小游戏，肉汁尽量和信任的人抱团。屏幕闪烁红光出现倒计时破坏时，好人必须第一时间赶去修复；鸭子则假装做任务、关灯找落单目标下手。', example: '灯突然黑了视野变小，好人赶紧往人群亮处靠拢，避免在角落落单被刀。', sources: ['R4', 'R5']},
    {id: 'turn', title: '报警鹅腿与紧急拉铃', brief: '看到地上鹅腿立刻点报警，或回中央大厅摇铃开会。', text: '路上撞见半截鹅腿（尸体），马上点报警键把所有人拉进会议室；如果你刀到了“加拿大鹅”，1秒后你自己会自动报警！没有尸体但抓到了变形破绽时，也能跑去中央大厅摇铃。', example: '某玩家刚报完警却支支吾吾说不出尸体在哪儿，大家立刻警觉他是不是误刀了加拿大鹅。', sources: ['R6']},
    {id: 'score', title: '开会盘位置与平票跳过', brief: '轮流报路线与目击信息，没把握就点跳过防止错投呆呆鸟。', text: '会议按座位号或房主指定顺序发言：我刚在哪间房、和谁在一起、最后见过谁。拿不准的时候善用“跳过投票”：平票或跳过最多时没人出局，还能防止被呆呆鸟骗票独赢！', example: '3号得2票、5号得2票、其余人跳过，结果平票无人出局，进入下一轮跑图。', sources: ['R3', 'R7']},
    {id: 'practice', title: '记住幽灵闭麦，开始首局', brief: '鹅出局后还能做幽灵任务，但全程严禁场外泄密。', text: '最后叮嘱新手两条铁律：一是被刀变成幽灵后，好人记得继续飘着把任务做完帮队友加进度；二是线下千万忍住别对着刀你的人喊出来！房主确认全员进房后即可发车。', example: '开局抽问：变成幽灵还能帮好人做任务吗？最高票平票时会有人被投出去吗？', sources: ['R7', 'R8']}
  ]
}, {
  R1: {title: 'Players and three factions', text: 'Supports 5–16 players (best at 8–12) across three factions: Geese (good team), Ducks (impostor team), and Neutrals (solo win conditions).', terms: ['players', 'factions', 'teams', 'geese', 'ducks', 'neutrals', 'roles']},
  R2: {title: 'Goose and Duck victory', text: 'Geese win by filling the team task bar to 100% or voting out all Ducks and lethal Neutrals. Ducks win by reducing non-Ducks to parity/elimination or letting a critical sabotage timer expire.', terms: ['win', 'victory', 'how to win', 'task bar', 'geese win', 'ducks win']},
  R3: {title: 'Neutral solo goals', text: 'Neutrals win alone: Dodo must be voted out in a meeting (dying to a knife loses); Pelican swallows everyone alive; Pigeon infects every living player in a single round; Falcon survives to the end.', terms: ['dodo', 'pelican', 'pigeon', 'falcon', 'neutral', 'voted out', 'solo win']},
  R4: {title: 'Tasks vs fake tasks', text: 'During roaming, Geese complete map mini-games to fill the task bar (Gravy also earns bounty and knife protection). Ducks and Neutrals receive fake task lists that add zero progress.', terms: ['tasks', 'fake tasks', 'roaming', 'gravy', 'progress']},
  R5: {title: 'Kills, vents, and sabotage', text: 'Duck kills have a cooldown, and certain roles vent or morph. Ducks trigger sabotages (lights out, locked doors, countdown crises); unfixed countdown crises hand Ducks an instant win.', terms: ['sabotage', 'lights', 'countdown', 'fix', 'vent', 'kill', 'cooldown']},
  R6: {title: 'Reporting bodies and emergency bell', text: 'Report any corpse on the ground to trigger an immediate meeting (killing the Canadian Goose forces the killer to auto-report after ~1 second!). Players can also ring the central emergency bell subject to cooldowns.', terms: ['report', 'body', 'corpse', 'canadian goose', 'bell', 'emergency', 'meeting', 'auto report']},
  R7: {title: 'Discussion and plurality voting', text: 'Living players share routes and alibis in order, then vote a suspect or Skip Vote. Highest vote total is ejected; ties or Skip matching/beating the top suspect result in no ejection.', terms: ['vote', 'voting', 'tie', 'skip', 'eject', 'meeting', 'plurality']},
  R8: {title: 'Ghost tasks and table silence', text: 'Eliminated Geese become ghosts who can still finish tasks for team progress, while remaining strictly silent with no gestures or sighs. In-person lobbies must keep silence during roaming to prevent metagaming.', terms: ['ghost', 'dead', 'ghost tasks', 'silence', 'metagame', 'in person', 'etiquette']}
}, [
  {title: 'Check your bird faction', brief: 'Geese do tasks, Ducks sabotage and hunt, Neutrals chase solo goals.', text: 'Read your role card right away: Geese win via tasks or voting out threats; Ducks win via eliminations or critical sabotage; Neutrals play for their own unique solo objective.', example: 'As the Dodo Bird, act suspicious so the lobby votes you out; getting sliced by a Duck loses!', sources: ['R1', 'R2', 'R3']},
  {title: 'Balance roles and lobby rules', brief: 'Set Duck/Neutral counts for your table and ban out-of-game reactions.', text: 'Pick Duck and Neutral counts matching your player count, starting with clear roles like Canadian Goose, Sheriff, Gravy, and Dodo. Sitting around one table? Turn volume down so eliminations stay secret!', example: 'For 8 newcomers: Canadian Goose, Sheriff, Gravy, Celebrity, Detective, Assassin Duck, Morphling, and Dodo.', sources: ['R1', 'R3', 'R8']},
  {title: 'Roam, do tasks, and fix crises', brief: 'Geese pair up on tasks and fix alarms; Ducks strike in the dark.', text: 'Follow map markers to complete tasks and watch who walks near you. When a red countdown sabotage flashes, rush to repair it before time runs out while staying alert for ambushes.', example: 'When Lights Out hits, regroup in lit hallways so Ducks have fewer isolated targets.', sources: ['R4', 'R5']},
  {title: 'Report bodies or ring the bell', brief: 'Hit Report on a corpse, or use the central lobby bell.', text: 'Spotting a corpse lets you pull everyone into a meeting immediately—and slicing the Canadian Goose forces the killer to self-report 1 second later! Use the central bell if you catch a shapeshift.', example: 'If the reporter stumbles over where the body lay, check whether they accidentally sliced the Canadian Goose.', sources: ['R6']},
  {title: 'Share routes and use Skip Vote', brief: 'Speak in seat order; Skip Vote on ties or Dodo suspicion.', text: 'State your room path and alibi clearly. Unsure between two suspects or smelling a Dodo trap? Choose Skip Vote—ties or top Skips keep everyone alive for another round.', example: 'Two votes on Seat 3, two votes on Seat 5, and four Skips means nobody is ejected.', sources: ['R3', 'R7']},
  {title: 'Ghosts stay quiet and finish tasks', brief: 'Dead Geese keep doing tasks without reacting out loud.', text: 'Two golden rules before launch: eliminated Geese should float around finishing tasks for the team bar, and nobody reacts out loud when killed at the physical table. Ready up and launch!', example: 'Check: do ghost tasks still count for Geese? What happens on a tied vote?', sources: ['R7', 'R8']}
]);

const aeonTrespassGame = attachTranslations({
  id: 'aeon-trespass-odyssey',
  version: 'itu-ato-prelude-v1',
  title: '永世侵入：奥德赛',
  subtitle: '重策神话战役带新助手',
  icon: 'triskelion',
  category: '合作战役 · 1至4人',
  editionText: 'Into the Unknown官方序章导引 · 阿尔戈循环与三旋盘逆向战斗',
  summary: '年度神话机甲合作重策：免啃百页说明书，5分钟掌握阿尔戈号探索循环、0至9刻度三旋盘越战越强红线与原始神灵斩部位。',
  sampleQuestion: '例如：三旋盘的怒气或危险超过9会怎样？越战越强怎么算？',
  minPlayers: 1,
  maxPlayers: 4,
  defaultPlayers: 4,
  setupStepId: 'setup',
  scope: '依据Into the Unknown《Aeon Trespass: Odyssey》官方Learn to Play序章与核心规则整理，聚焦循环结构与三旋盘Boss战。',
  source: {
    title: 'Into the Unknown — Aeon Trespass: Odyssey Official Rules',
    url: 'https://intotheunknownstudio.com/',
  },
  enMeta: {
    title: 'Aeon Trespass: Odyssey',
    subtitle: 'Cooperative campaign & Titan battle guide',
    category: 'Co-op Campaign · 1–4P',
    editionText: 'Into the Unknown Learn-to-Play · Argo loop & Triskelion combat',
    summary: 'Epic mythic-mech co-op boss battler: master the Argo voyage loop, 0–9 Triskelion Rage/Danger thresholds, and Primordial Body Part flanking in 5 minutes.',
    sampleQuestion: 'For example: what happens if Rage or Danger exceeds 9 on the Triskelion?',
    scope: 'Summarized from Into the Unknown’s official Aeon Trespass: Odyssey Learn-to-Play and Core Rulebook covering campaign phases and Triskelion battles.',
  },
  setupNote(players, language) {
    const roles = {
      1: {zh: '1人单刷：由你统筹阿尔戈号并在遭遇战中指挥全部4名阿戈人与泰坦席位', en: '1 player solo: command the Argo and all 4 Argonaut/Titan seats in battle'},
      2: {zh: '2人合作：建议每人分工负责2名阿戈人与对应泰坦，共同决策选择矩阵', en: '2 players co-op: each player pilots 2 Argonauts/Titans and shares matrix choices'},
      3: {zh: '3人合作：每人专职1名阿戈人，第4席泰坦由全桌轮流协管以免战力缺口', en: '3 players co-op: 1 Argonaut each, rotating command of the 4th Titan seat'},
      4: {zh: '4人满编：每人专职操控1名阿戈人与1尊泰坦，按讨论轮流担任当回合领航员', en: '4 players full crew: each player commands 1 Argonaut and 1 Titan'},
    }[players];
    return language === 'en' ? roles.en + '.' : roles.zh + '。';
  },
  rules: [
    {id: 'R1', title: '人数与四席合作机制', page: '1', text: '支持1至4人纯合作战役。无论几位真人玩家上桌，一场标准战斗固定出击4个席位（阿戈人驾驶员与其驾驭的泰坦巨兵），1至3人时由玩家分摊操控。', terms: ['人数', '几人', '单人', 'solo', '合作', '几个角色', '泰坦数量', '4席', '四席']},
    {id: 'R2', title: '每日循环三大阶段', page: '2', text: '战役按时间轴与循环推进，核心交替三大模块：1阿尔戈号基地阶段（研发科技、锻造装备、船员与政治管理）；2冒险探索阶段（移动海图、阅读故事书与选择矩阵）；3原始神灵战斗阶段。', terms: ['流程', '阶段', '循环', '怎么推进', '阿尔戈号', '基地', '探索', '战役']},
    {id: 'R3', title: '选择矩阵与末日进度', page: '3', text: '探索大地图时，剧情分支通过“选择链”与关键词记录在战役日志中，产生长线蝴蝶效应；同时须监控船体损耗、船员资源与末日轨（Doom），耗尽会导致战役崩盘。', terms: ['选择矩阵', '关键词', '剧情', '探索地图', '资源', '船员', '末日', 'doom', '失败']},
    {id: 'R4', title: '三旋盘与逆向战斗范式', page: '4', text: '每名阿戈人配有0至9刻度的三旋盘（Triskelion），管理怒气（Rage）、危险（Danger）与命运（Fate）。受击或激战会推高数值：怒气越高，可投掷的力量骰（Power Dice）与解锁的必杀越强，形成“越战越勇”的逆向战斗。', terms: ['三旋盘', 'triskelion', '怒气', '危险', '命运', 'rage', 'danger', 'fate', '逆向', '越战越强', '力量骰']},
    {id: 'R5', title: '刻度9红线与出战重置', page: '5', text: '三旋盘刻度上限为9：战斗中任一数值突破9会立刻触发泰坦阵亡或严重创伤检定；在战斗之外（剧情事件中）任一数值突破9会直接导致该阿戈人当场死亡！每次战斗结束后三旋盘归零。', terms: ['超过9', '突破9', '满格', '上限9', '死亡', '泰坦死', '阿戈人死', '重置', '归零']},
    {id: 'R6', title: '原始神灵AI卡与部位破坏', page: '6', text: 'Boss（原始神灵）由独立AI牌库与部位卡（BP）驱动：每轮由AI卡决定仇恨目标、走位、面向与攻击。玩家移动到盲区或侧翼，用武器命中并突破AT值即可削减AI牌库（即Boss生命）并斩落部位素材。', terms: ['boss', '原始神灵', 'ai', 'ai卡', '部位', '破部位', '断尾', '血量', '怎么扣血', '面向', '盲区']},
    {id: 'R7', title: '升级阶梯与创伤卡', page: '7', text: '随着战斗回合推移或特定部位被斩断，原始神灵会触发升级（Escalation），强化攻击属性与AI连招；泰坦受击攀升危险值后需抽创伤卡（Trauma），轻则击退失衡，重则留下永久伤痕或吞噬泰坦。', terms: ['升级', 'escalation', '创伤', '受伤', 'trauma', '怎么算受伤', '血条', '没有血条']},
    {id: 'R8', title: '序章首战胜利与战后锻造', page: '8', text: '将原始神灵的AI牌堆与创伤堆彻底击穿即可获胜（全员泰坦覆灭则战败）。战后结算剥取的怪物器官与神血资源，回到阿尔戈号研发新科技、铸造更高阶武器，迎接下一场遭遇。', terms: ['怎么赢', '获胜', '战利品', '素材', '锻造', '打造', '武器', '科技', '序章']}
  ],
  steps: [
    {id: 'goal', title: '看懂这场史诗合作的目标', brief: '全桌共同经营巨舰阿尔戈号，驾驭泰坦讨伐原始神灵。', text: '这是一款没有内鬼的纯合作重策战役。你们共同扮演古希腊异世的阿戈人，一边驾驶巨舰阿尔戈号在海图上求生探索，一边驾驭巨型泰坦生物迎战巨兽般的原始神灵（Primordial）。', example: '首场序章教学战的目标很明确：四人协力走位输出，在泰坦全灭前打穿第一只原始神灵的AI牌堆。', sources: ['R1', 'R2', 'R8']},
    {id: 'setup', title: '分配四席阿戈人与三旋盘', brief: '摆好战术网格版图、Boss的AI牌堆与4套角色三旋盘。', text: '首局强烈建议直接翻开官方《Learn to Play》序章预设桌面，先别一口气拆完所有后期牌盒！按本桌人数认领4名阿戈人面板、泰坦模型与0至9刻度的三旋盘，三项刻度全部拨到0。', example: '2人上桌时，甲操控1号与2号泰坦，乙操控3号与4号泰坦，所有物资与线索全队共享。', sources: ['R1', 'R4', 'R5']},
    {id: 'action', title: '核心爽点：越打越狠的三旋盘', brief: '怒气与危险在0至9波动，涨怒气能加骰子，但严禁破9！', text: '泰坦没有传统RPG血条，全靠三旋盘上的怒气（Rage）、危险（Danger）和命运（Fate）：战斗中挨打或进攻会让刻度飙升，怒气越高你挥刀投出的力量骰就越多；但千万盯紧刻度9——破9就会触发创伤崩盘甚至泰坦暴毙！', example: '你的泰坦怒气升到6，攻击时得以额外抓起高级力量骰打出暴击，但危险也到了8，必须立刻撤出正面危险区。', sources: ['R4', 'R5', 'R7']},
    {id: 'turn', title: '回合攻防：读Boss面向与斩部位', brief: '每轮Boss翻AI卡行动，泰坦绕盲区攻击并削减AI牌库。', text: '战斗在网格棋盘交替进行：原始神灵翻开AI卡锁定目标、冲锋并横扫正面扇区；轮到阿戈人行动时，先移动抢占Boss侧后方盲区，再消耗攻击指令命中并击穿对应部位（BP），每造成有效重创就能削掉Boss的AI牌（即真实生命）并掉落素材。', example: '看清Boss正面巨角横扫范围后，你操控泰坦绕到它身侧盲区挥砍前肢，成功破甲并拿到一份锻造素材。', sources: ['R6', 'R7']},
    {id: 'score', title: '战后回舰：科技研发与选择矩阵', brief: '打赢剥素材回阿尔戈号造神装，探索选择永久改写剧情。', text: 'Boss倒下后三旋盘全部归零，带战利品进入阿尔戈号阶段：在科技树点亮新工艺、用怪物素材锻造新武器与护甲；随后移动海图推进故事书，你们在“选择矩阵”勾下的每个关键词都会决定后续盟友生死与隐藏Boss。', example: '剧情事件中若某选项会让一名阿戈人的危险值在战外超过9，千万别硬选，战外破9会令角色直接永久死亡！', sources: ['R2', 'R3', 'R5', 'R8']},
    {id: 'practice', title: '先打序章第一轮，边打边查', brief: '重策无需背完百页规则，先走一次Boss翻卡与泰坦反击。', text: '《永世侵入：奥德赛》规则体量大，最好的带新方式就是“只讲三旋盘和走位攻击，直接开翻第一张AI卡”。流程中的冷门关键词与创伤结算交给右侧检索或组局者翻阅索引。', example: '开战前抽问：怒气涨高了有什么好处？刻度突破9在战内和战外分别会发生什么？', sources: ['R4', 'R5', 'R6']}
  ]
}, {
  R1: {title: 'Players and 4-seat co-op', text: 'Supports 1–4 players in full co-op. Standard battles always field 4 Argonauts and their Titans; 1–3 players divide command of the 4 seats.', terms: ['players', 'solo', 'co-op', 'cooperative', '4 seats', 'argonauts', 'titans']},
  R2: {title: 'Three campaign cycle phases', text: 'Campaign days alternate three core phases: 1 Argo Phase (research tech, craft gear, manage crew); 2 Adventure Phase (voyage map, storybook & Choice Matrix); 3 Battle Phase against Primordials.', terms: ['phases', 'cycle', 'campaign', 'argo', 'adventure', 'structure', 'loop']},
  R3: {title: 'Choice Matrix and Doom', text: 'Exploration uses Choice Chains and keywords logged on your campaign sheet with lasting consequences, while managing hull, crew, and Doom tracks.', terms: ['choice matrix', 'keywords', 'exploration', 'story', 'doom', 'hull', 'crew']},
  R4: {title: 'Triskelion and inverted combat', text: 'Each Argonaut uses a 0–9 Triskelion triple dial tracking Rage, Danger, and Fate. Rising Rage unlocks stronger Power Dice and abilities—an Inverted Combat Paradigm where fighting makes you deadlier.', terms: ['triskelion', 'rage', 'danger', 'fate', 'dials', 'inverted combat', 'power dice']},
  R5: {title: 'Threshold of 9 and post-battle reset', text: 'Triskelion dials cap at 9: exceeding 9 during battle risks Titan death or severe trauma; exceeding 9 outside battle immediately kills the Argonaut! All three dials reset to 0 after battle.', terms: ['over 9', 'exceed 9', 'threshold', '9', 'death', 'argonaut death', 'reset']},
  R6: {title: 'Primordial AI deck and Body Parts', text: 'Primordials act via an AI deck and Body Part (BP) cards. Move into blind spots or flanks and beat AT thresholds to wound Body Parts, harvest resources, and deplete the AI deck (the boss’s lifeblood).', terms: ['primordial', 'boss', 'ai deck', 'body part', 'bp', 'wound', 'facing', 'blind spot']},
  R7: {title: 'Escalation and Trauma cards', text: 'As rounds pass or parts break, the Primordial triggers Escalation, upgrading attacks. Taking hits raises Danger and draws Trauma cards that can stagger, scar, or devour a Titan.', terms: ['escalation', 'trauma', 'damage', 'hp', 'health', 'wounds']},
  R8: {title: 'Victory and Argo crafting', text: 'Deplete the Primordial’s AI and wound pool to win (losing all Titans loses the fight), then bring harvested organs back to the Argo to research tech and craft stronger gear.', terms: ['win', 'victory', 'loot', 'resources', 'craft', 'crafting', 'gear', 'tech']}
}, [
  {title: 'Share one epic co-op mission', brief: 'Manage the ship Argo together and pilot Titans against Primordials.', text: 'There is no traitor here—everyone cooperates as Argonauts sailing an alternate ancient world on the Argo, exploring narrative islands and piloting giant Titans in tactical boss battles.', example: 'In the Prelude battle, your crew of four Titans works together to deplete the first Primordial’s AI deck.', sources: ['R1', 'R2', 'R8']},
  {title: 'Assign 4 seats and zero the dials', brief: 'Use the Learn-to-Play preset board and set all Triskelions to 0.', text: 'For your first session, follow the official Learn-to-Play prelude setup instead of unpacking later trays. Split the 4 Argonaut boards, Titan miniatures, and Triskelion dials among players, all starting at 0.', example: 'With 2 players, each person pilots 2 Argonauts and their Titans while sharing all ship resources.', sources: ['R1', 'R4', 'R5']},
  {title: 'Master the 0–9 Triskelion dials', brief: 'Higher Rage unlocks stronger dice, while breaking 9 invites disaster.', text: 'Titans skip traditional HP bars for Rage, Danger, and Fate dials (0–9): combat pushes your Rage up so you roll fiercer Power Dice, yet letting any dial exceed 9 triggers lethal Trauma or Titan death!', example: 'At Rage 6 your Titan swings with upgraded Power Dice, while Danger 8 warns you to reposition fast.', sources: ['R4', 'R5', 'R7']},
  {title: 'Flank AI attacks and break parts', brief: 'Read Primordial facing, dodge sweeps, and wound Body Parts.', text: 'Each round the Primordial flips an AI card to target and sweep zones; Argonauts maneuver into flank or blind-spot squares and strike Body Parts (BP) to strip AI cards and harvest crafting materials.', example: 'Slipping behind the boss’s front arc lets your Titan wound a forelimb and claim a resource card.', sources: ['R6', 'R7']},
  {title: 'Craft on the Argo and log choices', brief: 'Reset dials after battle, forge gear, and watch out-of-combat 9s.', text: 'After victory, reset Triskelions to 0, spend monster parts on Argo tech and weapons, then sail onward. Record Choice Matrix keywords carefully—pushing any dial past 9 outside combat kills that Argonaut instantly!', example: 'If a story event threatens +2 Danger to an Argonaut already at 8 outside battle, pick a safer crewmate or option.', sources: ['R2', 'R3', 'R5', 'R8']},
  {title: 'Play Round 1 of the Prelude', brief: 'Learn heavy rules by resolving one AI card and four Titan turns.', text: 'No need to memorize the full rulebook upfront: knowing Triskelion limits and flanking is enough to flip the first Primordial AI card. Look up trauma or keyword details as they appear.', example: 'Check: why is high Rage useful? What happens if a dial exceeds 9 outside of battle?', sources: ['R4', 'R5', 'R6']}
]);

const suspectNo7Game = attachTranslations({
  id: 'suspect-no-7',
  version: 'honkaku-6p-onboarding-v1',
  title: '第七号嫌疑人',
  subtitle: '硬核本格剧本杀开本助手',
  icon: 'mystery',
  category: '本格剧本杀 · 固定6人',
  editionText: '现代封闭山庄本格推理 · 零剧透DM开本导引与搜证规范',
  summary: '暴雨封山伴山别墅硬核推理：100%零剧透DM桌边导引，开本前立好纯本格无灵异铁律、非真凶禁编假时间线与线索原文传阅规范。',
  sampleQuestion: '例如：这部本有灵异变格设定吗？好人公聊可以撒谎隐瞒吗？',
  minPlayers: 6,
  maxPlayers: 6,
  defaultPlayers: 6,
  setupStepId: 'setup',
  scope: '专为门店DM与推理社团设计的《第七号嫌疑人》开本前零剧透导引，绝对不含真凶、手法及反转剧透。',
  source: {
    title: '《第七号嫌疑人》开本基础规范与豆瓣词条参考',
    url: 'https://www.douban.com/search?q=%E7%AC%AC%E4%B8%83%E5%8F%B7%E5%AB%8C%E7%96%91%E4%BA%BA',
  },
  enMeta: {
    title: 'Suspect No. 7',
    subtitle: 'Spoiler-free Honkaku murder-mystery briefing',
    category: 'Honkaku Mystery · 6P',
    editionText: 'Closed-circle pure deduction · Zero-spoiler DM table briefing',
    summary: 'Storm-locked Banshan Villa hardcore deduction: 100% spoiler-free DM pre-game briefing establishing pure Honkaku physics, clean timelines, and verbatim clue sharing.',
    sampleQuestion: 'For example: are there supernatural elements, and can innocents lie?',
    scope: 'Spoiler-free pre-game briefing for venues and mystery clubs running Suspect No. 7; contains zero killer or twist spoilers.',
  },
  setupNote(_players, language) {
    return language === 'en'
      ? 'Fixed 6 players (4 male & 2 female roles; zero forced romance, cross-playing works smoothly). Distribute Act 1 scripts only.'
      : '本桌固定6人（4男2女角色，全员无尴尬CP或情感线，反串完全不影响体验）；开场请DM仅发放第一幕剧本。';
  },
  rules: [
    {id: 'R1', title: '人数、角色与时长', page: '1', text: '标准6人局（4男2女角色），无强行CP与煽情环节，男女反串不影响逻辑推演；单场建议预留4至5小时，适合喜爱盘逻辑与身份还原的玩家。', terms: ['人数', '几人', '男女', '性别', '反串', '情感', 'cp', '时长', '多久', '几小时']},
    {id: 'R2', title: '纯本格世界观铁律', page: '1', text: '本作为100%现代纯本格推理（无鬼神、无超能力、无外星科技、无多重人格玄学）。所有案件手法、不在场证明与诡计均符合现实物理、生理特征与时间线常识。', terms: ['本格', '变格', '灵异', '恐怖', '鬼', '超自然', '世界观', '吓人', '多重人格']},
    {id: 'R3', title: '伴山别墅前情与核心悬念', page: '2', text: '富豪洪青邀五位宾客赴私宅“伴山别墅”赴宴，暴雨封山形成暴风雪山庄；神秘绑匪绑走洪青并将众人囚于别墅。警方赶到时屋内有六名自称受害者的人与倒地伤亡者——若六人都没说谎，难道真有逃脱的“第七号嫌疑人”？', terms: ['背景', '故事', '剧情', '别墅', '洪青', '为什么叫第七号', '第七人', '暴风雪山庄']},
    {id: 'R4', title: '分幕阅读与文本细节捕捉', page: '2', text: '剧本按幕次分段发放，未获DM允许严禁提前翻看后续幕次或他人剧本。阅读时请拿笔记录精确时间点、房间方位、人物称呼、伤势部位及颜色/视觉等感官描写细节。', terms: ['分幕', '阅读', '看本', '偷看', '记笔记', '细节', '注意什么', '时间线']},
    {id: 'R5', title: '公聊发言与隐瞒边界', page: '3', text: '剧本未明确标注为真凶前，建议玩家以“保护个人隐私但绝不凭空编造假时间线”为原则发言；当他人甩出实锤线索点破你的秘密时，应如实认领并解释隐情，否则会卡死全桌的身份还原链。', terms: ['撒谎', '说谎', '骗人', '隐瞒', '好人能撒谎吗', '公聊', '自爆', '抗推', '任务']},
    {id: 'R6', title: '分轮搜证与线索卡公开', page: '3', text: '搜证阶段每位玩家按DM给出的行动点抽取仓库、健身房、阁楼等地点线索卡。除卡面特别注明外，建议将线索卡原文完整念出并传阅核对字面措辞，切勿用主观概括代替原文。', terms: ['搜证', '线索', '行动点', '公开', '藏线索', '深入线索', '仓库', '阁楼', '健身房']},
    {id: 'R7', title: '锁凶与全员还原双重目标', page: '4', text: '本局并非“随便投个人就结束”，既要推演袭击者的真实作案手法，更要还原在场众人背后的真实身份对应关系、动机以及“第七号嫌疑人”的真相，小心前期表面证据下的多重反转！', terms: ['目标', '怎么赢', '投票', '锁凶', '还原', '身份还原', '反转', '只抓凶手吗']},
    {id: 'R8', title: '防剧透红线与DM扶车礼仪', page: '4', text: '开本全程严禁用手机搜索角色名或剧透帖（一旦搜到一句话全车4小时体验报废！）；二刷玩家请勿上车装神探。若全桌在某一物理诡计卡壳超25分钟，可由DM用提问方式引导复查已有线索。', terms: ['剧透', '查手机', '攻略', '二刷', '天眼', '卡壳', '推不动', 'dm', '主持人', '扶车']}
  ],
  steps: [
    {id: 'goal', title: '明确本场目标：纯本格盘凶＋全员还原', brief: '6人现代暴风雪山庄，100%纯本格无灵异，既抓真凶也盘全员身份。', text: '欢迎来到伴山别墅！先给大家吃颗定心丸：本局没有任何恐怖惊吓或超自然变格设定，一切谜题都讲现实物理与逻辑。你们的目标有两个：一是拆穿袭击案的作案手法与真凶，二是还原桌上每个人真正的底细与“第七号嫌疑人”之谜。', example: '遇到看似不可能的密室或不在场证明，请从时间差、空间结构、人体生理或视觉盲区去推，别往鬼魂穿墙上猜！', sources: ['R1', 'R2', 'R3', 'R7']},
    {id: 'setup', title: '发第一幕本与拿好纸笔', brief: '4男2女无CP可反串，只看当前幕，动笔记下时间、方位与感官词。', text: '6个角色全员专注搞推理，没有尴尬感情戏，男女反串毫无障碍。DM发下第一幕剧本和白纸后，请大家边读边画时间轴，尤其留意人物姓名、衣着颜色、伤势位置和感官异常等小细节，千万别翻看后面的封条幕次！', example: '剧本里写“看到走廊尽头有个模糊颜色的影子”，把原词记下来，后面和别人的视角一拼往往就是破案钥匙。', sources: ['R1', 'R4']},
    {id: 'action', title: '首轮公聊：讲真时间线，别乱编假话', brief: '隐瞒私密可以，但非凶手别编造假时间线，被证据点破就坦白。', text: '读完第一幕先轮流自我介绍：我叫什么、受洪青邀请来别墅做什么、几点几分在哪儿听到了什么。很多新手怕背锅会胡乱编造假时间，这在硬核本里会让全桌白盘一小时！没拿到凶手牌前，尽量诚实分享客观见闻；私密往事被线索锤到时大方认领即可。', example: '有人搜出你包里的可疑物品时，如实说明你带它上山的真实用途，能帮大家排除一条错误干扰线。', sources: ['R3', 'R5']},
    {id: 'turn', title: '搜证阶段：原文传阅胜过口头转述', brief: '按行动点搜查别墅各房间，线索卡尽量一字不差公开互看。', text: '进入搜证环节后，大家分工消耗行动点去仓库、健身房、阁楼等区域拿线索，避免六个人扎堆搜同一间房。拿到线索卡后建议直接传阅看原文——硬核本格的诡计常常藏在“贯穿伤”“颜色”“左右手”这几个字眼上，口头概括最容易漏掉关键破绽！', example: '把“看到深色液体”口头说成“看到一滩红血”，就可能把全桌带进死胡同；直接把卡放到桌心最稳妥。', sources: ['R6']},
    {id: 'score', title: '警惕多重反转：别在半场急着下定论', brief: '前期锁定的嫌疑很可能是第一层伪装，务必核对身份与动机闭环。', text: '《第七号嫌疑人》最精彩的地方在于层层递进的反转：当你觉得凶手已经铁证如山时，新线索往往会推翻刚才的前提。盘案时多问一句“他是怎么看清的”“他的真实身份真是请柬上写的那个人吗”，把人物关系网彻底盘通再锁定最终答案。', example: '如果六个客人的口供拼起来指向一个“凭空消失的第七人”，先重新核验每个人的身份与证词前提是否真的成立！', sources: ['R3', 'R7']},
    {id: 'practice', title: '收起攻略搜索，请DM发第一幕！', brief: '全程禁搜剧透词条，卡壳随时呼叫DM梳理，现在正式入戏。', text: '最后一条高压线：接下来4小时请把搜索引擎收好，哪怕搜一个角色名字弹出的联想词都会毁掉整桌体验！如果盘到某处卡住，随时请DM进场帮忙理一下桌面已知线索。确认大家纸笔就绪后，请DM发放第一幕剧本！', example: '开本前确认：本局有没有超自然设定？拿到线索卡应该口头概括还是传阅原文？', sources: ['R2', 'R6', 'R8']}
  ]
}, {
  R1: {title: 'Headcount, roles, and duration', text: 'Fixed 6 players (4 male, 2 female roles) with zero forced romance—cross-playing works seamlessly. Expect 4–5 hours of pure deduction.', terms: ['players', '6 players', 'gender', 'crossplay', 'romance', 'duration', 'hours', 'how long']},
  R2: {title: '100% pure Honkaku rules', text: 'Strictly modern Honkaku (orthodox) mystery: zero ghosts, superpowers, sci-fi magic, or supernatural twists. Every trick obeys real-world physics, physiology, and timelines.', terms: ['honkaku', 'supernatural', 'ghost', 'magic', 'horror', 'scary', 'physics', 'orthodox']},
  R3: {title: 'Banshan Villa premise', text: 'Tycoon Hong Qing invited five guests to Banshan Villa before a storm sealed the mountain and a kidnapper struck. Police arrive to find six self-proclaimed victims—if everyone speaks truth, did a “Seventh Suspect” escape?', terms: ['story', 'premise', 'background', 'villa', 'hong qing', 'seventh suspect', 'why seventh']},
  R4: {title: 'Staged acts and note-taking', text: 'Scripts are handed out act by act; never peek ahead. Take written notes on exact timestamps, room layouts, names, wound details, and sensory or color descriptions.', terms: ['acts', 'peek', 'reading', 'notes', 'timeline', 'details', 'sensory', 'color']},
  R5: {title: 'Honesty vs concealment in discussion', text: 'Unless explicitly instructed as the culprit, avoid inventing fake timelines. You may guard personal secrets initially, yet confess truthfully once hard evidence exposes them so identity chains stay solvable.', terms: ['lie', 'lying', 'hide', 'secrets', 'innocent', 'alibi', 'discussion', 'confess']},
  R6: {title: 'Action-point search and exact clues', text: 'Spend action points across villa locations (warehouse, gym, attic, etc.) to draw clue cards. Pass cards around and read exact wording aloud rather than paraphrasing key physical details.', terms: ['search', 'clues', 'action points', 'share', 'paraphrase', 'exact wording', 'warehouse', 'attic']},
  R7: {title: 'Dual goal: culprit and identity web', text: 'Winning requires more than a lucky vote: reconstruct both the physical attack method and every guest’s true identity, motive, and connection to the “Seventh Suspect” across multiple reversals.', terms: ['goal', 'win', 'vote', 'culprit', 'identity', 'reversals', 'twists']},
  R8: {title: 'Anti-spoiler rule and DM hints', text: 'Never search character names or walkthroughs online during play—a single autocomplete spoiler ruins a 4-hour table! Ask the DM for a structured recap if stuck on a physical contradiction for over 25 minutes.', terms: ['spoiler', 'search online', 'phone', 'replay', 'stuck', 'dm', 'host', 'hint']}
}, [
  {title: 'Aim for pure logic and full truth', brief: '6-player closed-villa mystery: 100% realistic physics, culprit + full identity web.', text: 'Welcome to Banshan Villa! Every puzzle here follows real-world physics and human perception—zero ghosts or magic. Your table has two goals: crack the physical attack trick and uncover everyone’s true identity behind the “Seventh Suspect” mystery.', example: 'When an alibi looks impossible, check timestamps, sightlines, and sensory blind spots rather than supernatural guesses.', sources: ['R1', 'R2', 'R3', 'R7']},
  {title: 'Grab pen, paper, and Act 1 only', brief: '4M2F roles with zero romance; read only the current act and log details.', text: 'All six roles focus purely on deduction, so cross-playing works smoothly. Read only Act 1 handed out by your DM, sketching timelines, room positions, wounds, names, and subtle color or visual cues.', example: 'Jot down exact phrasing like “a dark stain” instead of assuming what the liquid was.', sources: ['R1', 'R4']},
  {title: 'Keep public timelines clean', brief: 'Guard private secrets if needed, without fabricating fake alibis.', text: 'Share who you are, why you visited the villa, and your objective timeline. Fabricating fake timestamps as an innocent derails hardcore mysteries—when a clue card exposes your secret, own up to the context cleanly.', example: 'Explaining why you carried a suspicious tool clears a false lead so the table focuses on the real trick.', sources: ['R3', 'R5']},
  {title: 'Coordinate searches and share exact text', brief: 'Split action points across rooms and pass clue cards around verbatim.', text: 'Divide action points across the warehouse, gym, attic, and bedrooms so you don’t waste draws. Read clue cards word-for-word at the table—paraphrasing physical wounds or colors hides vital contradictions!', example: 'Passing the printed card around prevents turning “dark liquid” into “bright red blood” by mistake.', sources: ['R6']},
  {title: 'Expect reversals before locking in', brief: 'Early obvious suspects often hide deeper identity twists.', text: 'Suspect No. 7 builds layered reversals: just when a suspect looks obvious, new facts reframe earlier testimonies. Question how witnesses perceived events and whether everyone is truly who their invitation claims.', example: 'If six alibis point toward a phantom seventh outsider, re-verify every witness’s identity and sensory assumptions!', sources: ['R3', 'R7']},
  {title: 'Phones away and hand out Act 1', brief: 'Zero web searching; call the DM for recaps if stuck.', text: 'One strict rule for the next four hours: never search character names online, as even search suggestions spoil the twist. Call your DM anytime you need help organizing known clues—now hand out Act 1!', example: 'Check: are there any supernatural elements? Should clue cards be paraphrased or shared verbatim?', sources: ['R2', 'R6', 'R8']}
]);

export const extraGames = [
  unoGame,
  sanguoshaGame,
  gooseDuckGame,
  aeonTrespassGame,
  suspectNo7Game,
];
