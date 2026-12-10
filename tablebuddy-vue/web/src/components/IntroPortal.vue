<script setup>
import {computed, onMounted, onUnmounted, ref} from 'vue';
import {useLocale} from '../composables/useLocale.mjs';

const props = defineProps({
  user: {type: Object, default: null},
  authBusy: Boolean,
  authNotice: {type: String, default: ''},
  authError: {type: String, default: ''},
});
const emit = defineEmits(['enter', 'login', 'logout']);
const {language, t} = useLocale();

const canvasRef = ref(null);
const nickname = ref(props.user?.username || '');
const passcode = ref('');
const badge = ref(props.user?.badge || '');
const tipIndex = ref(0);
const tipFlipping = ref(false);
const rippleCount = ref(0);

const tips = ['icebreaker1', 'icebreaker2', 'icebreaker3'];
const currentTipKey = computed(() => tips[tipIndex.value % tips.length]);

function cycleTip() {
  tipFlipping.value = true;
  tipIndex.value = (tipIndex.value + 1) % tips.length;
  setTimeout(() => { tipFlipping.value = false; }, 240);
}

function submitAuth() {
  emit('login', {username: nickname.value, passcode: passcode.value, badge: badge.value});
}

let frameId = 0;
let pointer = {x: -999, y: -999};
const ripples = [];
let resizeHandler = null;

function spawnRipple(clientX, clientY) {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  ripples.push({x: clientX - rect.left, y: clientY - rect.top, r: 6, alpha: 0.85});
  if (ripples.length > 10) ripples.shift();
  rippleCount.value++;
}

function onPointerMove(e) {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  pointer = {x: e.clientX - rect.left, y: e.clientY - rect.top};
}

let lastTouchRippleAt = 0;
function onTouchSlide(e) {
  const touch = e.touches?.[0];
  const canvas = canvasRef.value;
  if (!touch || !canvas) return;
  const rect = canvas.getBoundingClientRect();
  pointer = {x: touch.clientX - rect.left, y: touch.clientY - rect.top};
  const now = Date.now();
  if (now - lastTouchRippleAt > 180) {
    lastTouchRippleAt = now;
    spawnRipple(touch.clientX, touch.clientY);
  }
}

function onCanvasClick(e) {
  if (e.target.closest('button, a, input, select, form, label')) return;
  spawnRipple(e.clientX, e.clientY);
}

onMounted(() => {
  const canvas = canvasRef.value;
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const nodes = Array.from({length: 34}, (_, i) => ({
    x: ((i * 97) % 100) / 100,
    y: ((i * 53 + 17) % 100) / 100,
    vx: (((i % 7) - 3) || 1) * 0.00028,
    vy: (((i % 5) - 2) || -1) * 0.00024,
    size: 1.8 + (i % 4) * 0.8,
  }));

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  resizeHandler = resize;
  window.addEventListener('resize', resize);

  const draw = () => {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    if (pointer.x > 0 && pointer.y > 0) {
      const glow = ctx.createRadialGradient(pointer.x, pointer.y, 8, pointer.x, pointer.y, 210);
      glow.addColorStop(0, 'rgba(56, 224, 255, 0.22)');
      glow.addColorStop(1, 'rgba(56, 224, 255, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
    }

    for (const node of nodes) {
      if (!reduced) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0.02 || node.x > 0.98) node.vx *= -1;
        if (node.y < 0.03 || node.y > 0.97) node.vy *= -1;
      }
      const px = node.x * w;
      const py = node.y * h;
      const dx = pointer.x - px;
      const dy = pointer.y - py;
      const dist = Math.hypot(dx, dy);
      if (dist < 165) {
        ctx.strokeStyle = `rgba(103, 232, 249, ${(1 - dist / 165) * 0.48})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(165, 243, 252, 0.78)';
      ctx.beginPath();
      ctx.arc(px, py, node.size, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const ax = nodes[i].x * w, ay = nodes[i].y * h;
        const bx = nodes[j].x * w, by = nodes[j].y * h;
        const d = Math.hypot(ax - bx, ay - by);
        if (d < 130) {
          ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - d / 130) * 0.22})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
        }
      }
    }

    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      ctx.strokeStyle = `rgba(125, 249, 255, ${rp.alpha})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.stroke();
      rp.r += reduced ? 18 : 3.4;
      rp.alpha -= 0.018;
      if (rp.alpha <= 0) ripples.splice(i, 1);
    }

    if (!reduced) frameId = window.requestAnimationFrame(draw);
  };
  draw();
});

onUnmounted(() => {
  if (frameId) window.cancelAnimationFrame(frameId);
  if (resizeHandler) window.removeEventListener('resize', resizeHandler);
});
</script>

<template>
  <section
    id="intro-portal"
    class="intro-portal"
    @pointermove="onPointerMove"
    @touchstart.passive="onTouchSlide"
    @touchmove.passive="onTouchSlide"
    @click="onCanvasClick"
  >
    <canvas ref="canvasRef" class="intro-canvas" aria-hidden="true"></canvas>

    <div class="intro-topbar">
      <div class="intro-brand">
        <span class="intro-orb"></span>
        <strong>{{ t('brand') }}</strong>
        <span v-if="language !== 'en'" class="intro-brand-en">TableBuddy</span>
      </div>
      <div class="intro-top-controls">
        <label class="sr-only" for="language">{{ t('languageLabel') }}</label>
        <select id="language" v-model="language" class="intro-lang" :aria-label="t('languageLabel')">
          <option value="zh">中文</option>
          <option value="en">English</option>
        </select>
      </div>
    </div>

    <div class="intro-grid">
      <div class="intro-hero-col">
        <span class="intro-eyebrow">{{ t('introBadge') }}</span>
        <h1 class="intro-headline">
          <span>{{ t('introTitle1') }}</span><br>
          <span class="intro-gradient-text">{{ t('introTitle2') }}</span>
        </h1>
        <p class="intro-lead">{{ t('introLead') }}</p>

        <button
          id="intro-icebreaker"
          type="button"
          class="icebreaker-card"
          :class="{flipping: tipFlipping}"
          @click="cycleTip"
        >
          <span class="icebreaker-tag">{{ t('icebreakerLabel') }}</span>
          <strong class="icebreaker-text">{{ t(currentTipKey) }}</strong>
        </button>

        <div class="intro-cta-row">
          <button id="intro-start" type="button" class="intro-btn-start" @click="emit('enter')">
            <span>{{ t('introStart') }}</span>
          </button>
          <a
            id="intro-github"
            class="intro-btn-star"
            href="https://github.com/Phenomenal2025/TableBuddy"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ t('introGithub') }}
          </a>
        </div>
        <p class="intro-hint">{{ t('introPlayHint') }}</p>
      </div>

      <div class="intro-auth-card">
        <div class="intro-auth-head">
          <h2>{{ t('authTitle') }}</h2>
          <p>{{ t('authSub') }}</p>
        </div>

        <div v-if="user" id="auth-active" class="auth-signed-box">
          <div>
            <strong>{{ t('authSignedAs', {name: user.username}) }}</strong>
            <p v-if="user.badge" class="auth-badge-preview">{{ user.badge }}</p>
          </div>
          <button id="auth-logout" type="button" class="intro-logout-btn" @click="emit('logout')">
            {{ t('authLogout') }}
          </button>
        </div>

        <form v-else id="auth-form" class="intro-auth-form" @submit.prevent="submitAuth">
          <label>
            <span>{{ t('authNickname') }}</span>
            <input id="auth-nickname" v-model="nickname" type="text" maxlength="20" :placeholder="t('authNicknamePh')" autocomplete="username" />
          </label>
          <label>
            <span>{{ t('authPasscode') }}</span>
            <input id="auth-passcode" v-model="passcode" type="password" maxlength="32" :placeholder="t('authPasscodePh')" autocomplete="current-password" />
          </label>
          <label>
            <span>{{ t('authBadge') }}</span>
            <input id="auth-badge" v-model="badge" type="text" maxlength="24" :placeholder="t('authBadgePh')" />
          </label>
          <button id="auth-submit" type="submit" class="intro-auth-submit" :disabled="authBusy">
            {{ authBusy ? t('authBusy') : t('authSubmit') }}
          </button>
        </form>

        <p v-if="authError" id="auth-error" class="intro-auth-msg is-error" role="alert">{{ authError }}</p>
        <p v-else-if="authNotice" id="auth-notice" class="intro-auth-msg is-ok" role="status">{{ authNotice }}</p>
      </div>
    </div>
  </section>
</template>
