<script setup>
import {computed, onMounted, onUnmounted, ref, watch} from 'vue';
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
    class="app-shell"
    :data-stage="stage"
    @pointermove="onShellPointerMove"
    @pointerleave="onShellPointerLeave"
    @touchstart.passive="onShellTouch"
    @touchmove.passive="onShellTouch"
    @click="triggerClickBurst"
  >
    <canvas ref="fxCanvas" class="click-fx-canvas" aria-hidden="true"></canvas>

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
          :can-restore="!!saved"
          :selected-game-id="selectedGameId"
          @choose="chooseFromLobby"
          @restore="restoreIntoWorkspace"
        />

        <template v-else>
          <section id="tier2-bar" class="tier2-bar">
            <button id="back-to-lobby" type="button" class="back-pill" @click="backToLobby">
              {{ t('backToLobby') }}
            </button>
            <div class="tier2-meta">
              <strong class="tier2-game-name">{{ activeGame.title }}</strong>
              <span class="static-mode-pill">{{ t('tier2StaticTag') }}</span>
            </div>
          </section>

          <div class="workspace">
            <SetupPanel v-if="!session" :can-restore="!!saved" :game-id="selectedGameId" @select-game="selectGame" @start="start" @restore="restore" />
            <section v-else-if="!view" class="panel" role="alert">
              <p>{{ t('sessionInvalid') }}</p>
              <button class="primary" @click="restart">{{ t('restart') }}</button>
            </section>
            <LessonPanel v-else-if="session.status !== 'completed'" :session="session" :view="view" @action="act" />
            <CompletePanel v-else @restart="restart" />
            <RuleAssistant :game-id="activeGameId" :step-index="session?.stepIndex ?? 0" :reset-token="resetToken" @answered="act('question')" />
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
