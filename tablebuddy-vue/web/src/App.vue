<script setup>
import {computed, onMounted, onUnmounted, ref, watch} from 'vue';
import {viewOf} from './core.mjs';
import {dissolveInk} from './ink-transition.mjs';
import {gameFor} from './game.mjs';
import {provideLocale} from './composables/useLocale.mjs';
import {useTeaching} from './composables/useTeaching.mjs';
import {usePortal} from './composables/usePortal.mjs';
import HeaderBar from './components/HeaderBar.vue';
import IntroPortal from './components/IntroPortal.vue';
import HeroBackdrop from './components/HeroBackdrop.vue';
import GameLobby from './components/GameLobby.vue';
import SetupPanel from './components/SetupPanel.vue';
import LessonPanel from './components/LessonPanel.vue';
import CompletePanel from './components/CompletePanel.vue';
import RuleAssistant from './components/RuleAssistant.vue';

const {language, t} = provideLocale();
const {session, saved, selectedGameId, view, messageKey, resetToken, selectGame, start, restore, act, reset, exportLog, languageChanged} = useTeaching(language);
const {stage, user, authBusy, authNotice, authError, syncFromStatus, enterLobby, openIntro, enterWorkspace, backToLobby, login, logout} = usePortal({language, t});

const activeGameId = computed(() => session.value?.gameId || selectedGameId.value);
const activeGame = computed(() => gameFor(language.value, activeGameId.value));
const assistant = ref(null);
const count = ref(0);
const resumeTitle = computed(() => {
  if (!saved.value) return '';
  const step = viewOf(saved.value, language.value);
  return [step.gameTitle, step.index + ' / ' + step.total, step.title].join(' · ');
});
const shell = ref(null);
const veil = ref(null);
let stopInk;
const stages = ['intro', 'lobby', 'workspace'];
const stageDuration = 580;
const inkDuration = 1200;
let stageAnimations = [];
watch(stage, (to, from) => {
  stopInk?.();
  stopInk = null;
  window.scrollTo(0, 0);
  for (const animation of stageAnimations) animation.cancel();
  stageAnimations = [];
  if (!shell.value?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const totalDuration = from === 'intro' ? inkDuration : stageDuration;
  function play(element, frames, delay = 0, easing = 'cubic-bezier(.22,1,.36,1)', dur = totalDuration - delay) {
    if (!element) return;
    stageAnimations.push(element.animate(frames, {
      duration: Math.max(180, dur), delay, easing, fill: 'backwards',
    }));
  }

  // Carry the intro's dark gradient over the bright lobby without blocking input.
  const fade = 'cubic-bezier(.4,0,.2,1)';
  if (from === 'intro') {
    stopInk = dissolveInk(veil.value, inkDuration);
    play(shell.value.querySelector('.top'), [{opacity: 0.2, translate: '0 10px'}, {opacity: 1, translate: '0 0'}], 60, 'cubic-bezier(.22,1,.36,1)', 680);
  } else if (to === 'intro') {
    play(shell.value.querySelector('.intro-portal'), [{opacity: 0}, {opacity: 1}], 0, fade);
  } else {
    play(shell.value.querySelector('.sky-backdrop'), [{opacity: 0}, {opacity: 1}]);
    play(shell.value.querySelector('main'), [{opacity: 0}, {opacity: 1}]);
  }

  const offset = stages.indexOf(to) > stages.indexOf(from) ? 18 : -18;
  const groups = [
    '.intro-hero-col, .mimo-hero, .tier2-bar',
    '.intro-auth-card, .restore-banner, .lobby-section-head, #setup',
    '.lobby-cards-grid, .workspace > aside',
  ];
  for (const [index, selector] of groups.entries()) {
    const delay = from === 'intro' ? 115 + index * 95 : index * 55;
    const frames = from === 'intro'
      ? [{opacity: 0.14, translate: '0 ' + offset + 'px'}, {opacity: 1, translate: '0 0'}]
      : [{translate: '0 ' + offset + 'px'}, {translate: '0 0'}];
    for (const element of shell.value.querySelectorAll(selector)) {
      play(element, frames, delay);
    }
  }
}, {flush: 'post'});
const backdropMode = computed(() => stage.value === 'lobby' ? 'dynamic' : 'static');
const modeKey = ref('connecting');
const fxCanvas = ref(null);
const heroPointerX = ref(-1);
const heroPointerY = ref(-1);
const heroPointerActive = ref(false);
const statusController = new AbortController();
let fxFrame = 0;
let fxResize = null;
const bursts = [];

watch(language, languageChanged);
watch(stage, onShellPointerLeave);

function onShellPointerMove(event) {
  if (stage.value !== 'lobby') return;
  heroPointerX.value = event.clientX;
  heroPointerY.value = event.clientY;
  heroPointerActive.value = true;
}

function onShellTouch(event) {
  if (stage.value !== 'lobby') return;
  const touch = event.touches?.[0];
  if (!touch) return;
  heroPointerX.value = touch.clientX;
  heroPointerY.value = touch.clientY;
  heroPointerActive.value = true;
}

function onShellPointerLeave() {
  heroPointerActive.value = false;
}

function triggerClickBurst(event) {
  const target = event.target?.closest?.('button, a, summary');
  if (!target || !fxCanvas.value) return;
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  bursts.push({x: event.clientX || window.innerWidth / 2, y: event.clientY || window.innerHeight / 2, r: 4, alpha: 0.75});
  if (bursts.length > 8) bursts.shift();
  if (!fxFrame) stepBursts();
}

function stepBursts() {
  const canvas = fxCanvas.value;
  const ctx = canvas?.getContext?.('2d');
  if (!canvas || !ctx) { fxFrame = 0; return; }
  const w = window.innerWidth, h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i];
    ctx.strokeStyle = `rgba(14, 165, 233, ${b.alpha})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = `rgba(34, 211, 238, ${b.alpha * 0.35})`;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r * 0.45, 0, Math.PI * 2);
    ctx.fill();
    b.r += 3.2;
    b.alpha -= 0.042;
    if (b.alpha <= 0) bursts.splice(i, 1);
  }
  fxFrame = bursts.length ? window.requestAnimationFrame(stepBursts) : 0;
}

onMounted(async () => {
  const canvas = fxCanvas.value;
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    fxResize = resize;
    window.addEventListener('resize', resize);
  }
  try {
    const headers = user.value?.token && user.value.token !== 'local' ? {Authorization: 'Bearer ' + user.value.token} : {};
    const response = await fetch('/api/status', {headers, signal: statusController.signal});
    if (!response.ok) throw new Error('Status unavailable');
    const status = await response.json();
    modeKey.value = status.modelConfigured ? 'configured' : 'evidence';
    syncFromStatus(status);
  } catch { modeKey.value = 'disconnected'; }
});

onUnmounted(() => {
  stopInk?.();
  for (const animation of stageAnimations) animation.cancel();
  statusController.abort();
  if (fxFrame) window.cancelAnimationFrame(fxFrame);
  if (fxResize) window.removeEventListener('resize', fxResize);
});

function chooseFromLobby(gameId) {
  selectGame(gameId);
  enterWorkspace();
}

function restoreIntoWorkspace() {
  restore();
  if (session.value) enterWorkspace();
}

function restart() { if (window.confirm(t('confirmReset'))) reset(); }

function downloadLog() {
  const log = exportLog();
  if (!log) return;
  const url = URL.createObjectURL(new Blob([JSON.stringify(log, null, 2)], {type: 'application/json'}));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'tablebuddy-session.json';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
</script>

<template>
  <div
    ref="shell"
    class="app-shell"
    :data-stage="stage"
    @pointermove="onShellPointerMove"
    @pointerleave="onShellPointerLeave"
    @touchstart.passive="onShellTouch"
    @touchmove.passive="onShellTouch"
    @click="triggerClickBurst"
  >
    <canvas ref="fxCanvas" class="click-fx-canvas" aria-hidden="true"></canvas>
    <canvas ref="veil" class="intro-veil" aria-hidden="true" width="1" height="1"></canvas>

    <IntroPortal
      v-if="stage === 'intro'"
      :user="user"
      :auth-busy="authBusy"
      :auth-notice="authNotice"
      :auth-error="authError"
      @enter="enterLobby"
      @login="login"
      @logout="logout"
    />

    <template v-else>
      <HeroBackdrop
        :mode="backdropMode"
        :pointer-x="heroPointerX"
        :pointer-y="heroPointerY"
        :pointer-active="heroPointerActive"
      />
      <HeaderBar :mode-key="modeKey" :user="user" @open-intro="openIntro" @go-lobby="backToLobby" />

      <main>
        <GameLobby
          v-if="stage === 'lobby'"
          :resume-title="resumeTitle"
          v-model:count="count"
          :selected-game-id="selectedGameId"
          @choose="chooseFromLobby"
          @restore="restoreIntoWorkspace"
        />

        <template v-else>
          <section id="tier2-bar" class="tier2-bar">
            <button id="back-to-lobby" type="button" class="back-pill" @click="backToLobby">
              {{ t('backToLobby') }}
            </button>

          </section>

          <div class="workspace">
            <SetupPanel v-if="!session" :resume-title="resumeTitle" :count="count" :game-id="selectedGameId" @select-game="selectGame" @start="start" @restore="restore" />
            <section v-else-if="!view" class="panel" role="alert">
              <p>{{ t('sessionInvalid') }}</p>
              <button class="primary" @click="restart">{{ t('restart') }}</button>
            </section>
            <LessonPanel v-else-if="session.status !== 'completed'" :session="session" :view="view" @action="act" @lookup="assistant.open()" />
            <CompletePanel v-else @restart="restart" />
            <RuleAssistant ref="assistant" :in-lesson="!!view && session.status !== 'completed'" :game-id="activeGameId" :step-index="session?.stepIndex ?? 0" :reset-token="resetToken" @answered="act('question')" />
          </div>

          <section class="bottom-tools">
            <button id="export" class="quiet" @click="downloadLog">{{ t('export') }}</button>
            <button id="restart" class="quiet" @click="restart">{{ t('restart') }}</button>
            <a :href="activeGame.source.url" target="_blank" rel="noopener noreferrer">{{ t('originalRules') }}</a>
          </section>
        </template>

        <p id="message" class="message" role="status" aria-live="polite">{{ messageKey ? t(messageKey) : '' }}</p>
      </main>

      <footer>
        <span>{{ t('footer') }}</span>
        <a class="footer-star" href="https://github.com/Phenomenal2025/TableBuddy" target="_blank" rel="noopener noreferrer">{{ t('introGithub') }}</a>
        <span>{{ t('footerNote') }}</span>
      </footer>
    </template>
  </div>
</template>
