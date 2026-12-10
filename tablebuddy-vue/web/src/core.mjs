import {CoreError} from './core-errors.mjs';
import {game, findGame, gameFor, sourcesFor} from './game.mjs';

export function createSession(playerCount, experience, now = Date.now(), gameId = game.id) {
  const target = findGame(gameId);
  if (!target) throw new CoreError('invalidGame');
  if (!Number.isInteger(playerCount) || playerCount < target.minPlayers || playerCount > target.maxPlayers) throw new CoreError('invalidPlayers');
  if (!['new', 'mixed', 'familiar'].includes(experience)) throw new CoreError('invalidExperience');
  return {schema: 2, gameId: target.id, gameVersion: target.version, playerCount, experience, stepIndex: 0, examples: 0, paused: false, status: 'active', startedAt: now, logs: []};
}

export function validSession(s) {
  const target = s && findGame(s.gameId);
  return !!target && s.schema === 2 && s.gameId === target.id && s.gameVersion === target.version &&
    Number.isInteger(s.playerCount) && s.playerCount >= target.minPlayers && s.playerCount <= target.maxPlayers && ['new', 'mixed', 'familiar'].includes(s.experience) &&
    Number.isInteger(s.stepIndex) && s.stepIndex >= 0 && s.stepIndex < target.steps.length && Number.isInteger(s.examples) && s.examples >= 0 && s.examples <= 100 &&
    typeof s.paused === 'boolean' && ['active', 'completed'].includes(s.status) &&
    (s.status !== 'completed' || s.stepIndex === target.steps.length - 1) && Number.isFinite(s.startedAt) && Array.isArray(s.logs) && s.logs.length <= 300;
}

export function transition(session, event, now = Date.now()) {
  if (!validSession(session)) throw new CoreError('sessionInvalid');
  if (!['next', 'back', 'more', 'handover', 'resume', 'question'].includes(event)) throw new CoreError('unknownEvent');
  const target = findGame(session.gameId);
  const s = structuredClone(session);
  if (event !== 'question' && (s.status === 'completed' || (s.paused && event !== 'resume'))) return s;
  if (event === 'next') { if (s.stepIndex === target.steps.length - 1) s.status = 'completed'; else s.stepIndex++; s.examples = 0; }
  if (event === 'back' && s.stepIndex > 0) { s.stepIndex--; s.examples = 0; }
  if (event === 'more') s.examples = Math.min(s.examples + 1, 100);
  if (event === 'handover') s.paused = true;
  if (event === 'resume') s.paused = false;
  s.logs.push({event, at: now, from: session.stepIndex, to: s.stepIndex, ...(event === 'question' ? {phase: session.status === 'completed' ? 'completed' : session.paused ? 'paused' : 'teaching'} : {})});
  s.logs = s.logs.slice(-300);
  return s;
}

export function viewOf(s, language = 'zh') {
  if (!validSession(s)) throw new CoreError('sessionInvalid');
  const raw = findGame(s.gameId);
  const localized = gameFor(language, s.gameId);
  const step = localized.steps[s.stepIndex];
  const isSetup = step.id === raw.setupStepId;
  const hasChips = Boolean(raw.startingChips);
  return {
    ...step,
    gameTitle: localized.title,
    explanation: s.experience === 'familiar' ? step.brief : step.text,
    sources: sourcesFor(step.sources, language, s.gameId),
    index: s.stepIndex + 1,
    total: raw.steps.length,
    showExample: s.examples > 0,
    paused: s.paused,
    complete: s.status === 'completed',
    chips: raw.startingChips?.[s.playerCount],
    showSetupChips: isSetup && hasChips,
    setupDetail: isSetup && !hasChips && typeof raw.setupNote === 'function' ? raw.setupNote(s.playerCount, language) : '',
  };
}

export function scoreCards(cards, chips) {
  if (!Array.isArray(cards) || cards.some(n => !Number.isInteger(n) || n < game.cardRange.min || n > game.cardRange.max) || new Set(cards).size !== cards.length || !Number.isInteger(chips) || chips < 0) throw new CoreError('invalidScore');
  const sorted = [...cards].sort((a, b) => a - b);
  return sorted.reduce((sum, n, i) => sum + (i === 0 || n !== sorted[i - 1] + 1 ? n : 0), 0) - chips;
}
