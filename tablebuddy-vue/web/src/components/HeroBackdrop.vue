<script setup>
import {computed, onMounted, onUnmounted, ref, watch} from 'vue';

const props = defineProps({
  mode: {type: String, default: 'dynamic'},
  pointerX: {type: Number, default: -1},
  pointerY: {type: Number, default: -1},
  pointerActive: {type: Boolean, default: false},
});

const hostRef = ref(null);
const viewW = ref(1440);
const viewH = ref(540);
const spotX = ref(900);
const spotY = ref(215);
const spotR = ref(122);

let targetX = 900;
let targetY = 215;
let rafId = 0;
let resizeObserver = null;
let idleAngle = 0;
let tracking = false;

const calligraphyRows = computed(() => {
  const w = viewW.value;
  const h = viewH.value;
  const mobile = w <= 700;
  const colStep = mobile ? 210 : 310;
  const baseSize = mobile ? 44 : 60;
  const rows = [];
  const rowCount = 5;
  for (let r = 0; r < rowCount; r++) {
    const y = Math.round((h / (rowCount + 0.35)) * (r + 0.82));
    const offset = (r % 2 === 0 ? -18 : Math.round(colStep * 0.46));
    const items = [];
    for (let x = offset; x < w + colStep * 0.6; x += colStep) {
      items.push(x);
    }
    rows.push({y, items, size: r % 2 === 1 ? baseSize + 4 : baseSize});
  }
  return rows;
});

function measure() {
  const el = hostRef.value;
  if (!el) return;
  const rect = el.getBoundingClientRect();
  const w = Math.max(320, Math.round(rect.width || window.innerWidth || 1440));
  const h = Math.max(380, Math.round(rect.height || 540));
  viewW.value = w;
  viewH.value = h;
  const isMobile = w <= 700;
  spotR.value = isMobile ? 81 : 122;
  updatePointer();
  if (!tracking) {
    targetX = Math.round(w * (isMobile ? 0.64 : 0.62));
    targetY = Math.round(h * (isMobile ? 0.38 : 0.42));
    spotX.value = targetX;
    spotY.value = targetY;
  }
}

function updatePointer() {
  tracking = false;
  const el = hostRef.value;
  if (!el || props.mode !== 'dynamic' || !props.pointerActive) return;
  const rect = el.getBoundingClientRect();
  const x = props.pointerX - rect.left;
  const y = props.pointerY - rect.top;
  if (x < 0 || x >= rect.width || y < 0 || y >= rect.height) return;
  tracking = true;
  targetX = x;
  targetY = y;
}

watch(() => [props.pointerX, props.pointerY, props.pointerActive], updatePointer);

function animate() {
  if (props.mode !== 'dynamic') {
    rafId = 0;
    return;
  }
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (!tracking) {
    if (!reduced) idleAngle += 0.012;
    const baseX = viewW.value * (viewW.value <= 700 ? 0.62 : 0.61);
    const baseY = viewH.value * 0.41;
    targetX = baseX + Math.cos(idleAngle) * (viewW.value <= 700 ? 36 : 72);
    targetY = baseY + Math.sin(idleAngle * 1.25) * 24;
  }
  const ease = reduced ? 1 : 0.36;
  spotX.value += (targetX - spotX.value) * ease;
  spotY.value += (targetY - spotY.value) * ease;
  rafId = window.requestAnimationFrame(animate);
}

watch(() => props.mode, mode => {
  if (mode === 'dynamic') {
    measure();
    if (!rafId) rafId = window.requestAnimationFrame(animate);
  } else if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }
});

onMounted(() => {
  measure();
  window.addEventListener('scroll', updatePointer, {passive: true});
  window.addEventListener('resize', measure, {passive: true});
  if (globalThis.ResizeObserver && hostRef.value) {
    resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(hostRef.value);
  }
  if (props.mode === 'dynamic') {
    rafId = window.requestAnimationFrame(animate);
  }
});

onUnmounted(() => {
  if (rafId) window.cancelAnimationFrame(rafId);
  window.removeEventListener('scroll', updatePointer);
  window.removeEventListener('resize', measure);
  resizeObserver?.disconnect();
});
</script>

<template>
  <div
    ref="hostRef"
    class="sky-backdrop"
    :class="mode === 'dynamic' ? 'is-dynamic' : 'is-static'"
    :data-backdrop-mode="mode"
    aria-hidden="true"
  >
    <svg
      v-if="mode === 'dynamic'"
      id="mimo-spotlight-svg"
      class="mimo-spotlight-svg"
      :viewBox="`0 0 ${viewW} ${viewH}`"
      preserveAspectRatio="none"
    >
      <defs>
        <!-- Bottom Layer Rich Sky-Aqua Blue Fill -->
        <linearGradient id="underBlueFill" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0284c7" />
          <stop offset="52%" stop-color="#0ea5e9" />
          <stop offset="100%" stop-color="#06b6d4" />
        </linearGradient>

        <!-- Bottom Layer Vertical Opacity Gradient: 80% at top -> 20% at bottom -->
        <linearGradient id="underAlphaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.80" />
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0.50" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.20" />
        </linearGradient>
        <mask id="underVerticalOpacityMask">
          <rect x="0" y="0" :width="viewW" :height="viewH" fill="url(#underAlphaGrad)" />
        </mask>

        <!-- Circular spotlight masks -->
        <radialGradient id="spotHoleGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#000000" />
          <stop offset="78%" stop-color="#000000" />
          <stop offset="94%" stop-color="#595959" />
          <stop offset="100%" stop-color="#ffffff" />
        </radialGradient>

        <radialGradient id="spotRevealGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="1" />
          <stop offset="80%" stop-color="#ffffff" stop-opacity="0.98" />
          <stop offset="95%" stop-color="#ffffff" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0" />
        </radialGradient>

        <mask id="spotRevealMask">
          <circle id="spotlight-reveal-circle" :cx="spotX" :cy="spotY" :r="spotR" fill="url(#spotRevealGrad)" />
        </mask>

        <mask id="topFloralCutoutMask">
          <rect x="0" y="0" :width="viewW" :height="viewH" fill="#ffffff" />
          <circle :cx="spotX" :cy="spotY" :r="spotR" fill="url(#spotHoleGrad)" />
        </mask>

        <!-- Top Layer Pattern: Crisp White Base + Delicate Sky/Aqua Blue Ditsy Florals (白底蓝色碎花) -->
        <pattern id="whiteBlueDitsyPattern" width="148" height="148" patternUnits="userSpaceOnUse">
          <rect width="148" height="148" fill="#ffffff" />
          <!-- Five-petal sky blossom A -->
          <g transform="translate(30, 28)" fill="#38bdf8" fill-opacity="0.44">
            <ellipse cx="0" cy="-6.8" rx="3.3" ry="5.8" />
            <ellipse cx="6.4" cy="-2.1" rx="3.3" ry="5.8" transform="rotate(72 6.4 -2.1)" />
            <ellipse cx="3.9" cy="5.5" rx="3.3" ry="5.8" transform="rotate(144 3.9 5.5)" />
            <ellipse cx="-3.9" cy="5.5" rx="3.3" ry="5.8" transform="rotate(216 -3.9 5.5)" />
            <ellipse cx="-6.4" cy="-2.1" rx="3.3" ry="5.8" transform="rotate(288 -6.4 -2.1)" />
            <circle cx="0" cy="0" r="2.2" fill="#e0f2fe" />
          </g>
          <path d="M41,34 Q51,31 55,23 Q47,25 41,34 Z" fill="#06b6d4" fill-opacity="0.28" />
          <path d="M19,35 Q11,41 9,48 Q17,45 19,35 Z" fill="#7dd3fc" fill-opacity="0.36" />

          <!-- Four-petal aqua hydrangea floret B -->
          <g transform="translate(108, 38)" fill="#0ea5e9" fill-opacity="0.36">
            <ellipse cx="0" cy="-5.4" rx="3" ry="4.9" />
            <ellipse cx="5.4" cy="0" rx="4.9" ry="3" />
            <ellipse cx="0" cy="5.4" rx="3" ry="4.9" />
            <ellipse cx="-5.4" cy="0" rx="4.9" ry="3" />
            <circle cx="0" cy="0" r="1.9" fill="#f0f9ff" />
          </g>
          <path d="M117,43 Q126,48 130,41 Q122,39 117,43 Z" fill="#38bdf8" fill-opacity="0.3" />

          <!-- Five-petal porcelain blue blossom C -->
          <g transform="translate(72, 90) rotate(20)" fill="#0284c7" fill-opacity="0.32">
            <ellipse cx="0" cy="-6" rx="2.9" ry="5.2" />
            <ellipse cx="5.7" cy="-1.8" rx="2.9" ry="5.2" transform="rotate(72 5.7 -1.8)" />
            <ellipse cx="3.5" cy="4.8" rx="2.9" ry="5.2" transform="rotate(144 3.5 4.8)" />
            <ellipse cx="-3.5" cy="4.8" rx="2.9" ry="5.2" transform="rotate(216 -3.5 4.8)" />
            <ellipse cx="-5.7" cy="-1.8" rx="2.9" ry="5.2" transform="rotate(288 -5.7 -1.8)" />
            <circle cx="0" cy="0" r="2" fill="#f0f9ff" />
          </g>
          <path d="M60,93 Q51,88 47,95 Q54,98 60,93 Z" fill="#06b6d4" fill-opacity="0.28" />

          <!-- Petite forget-me-not buds & scattered blue petals -->
          <g transform="translate(25, 116) rotate(-22)" fill="#22d3ee" fill-opacity="0.38">
            <ellipse cx="0" cy="-4.2" rx="2.3" ry="4" />
            <ellipse cx="4.2" cy="0" rx="4" ry="2.3" />
            <ellipse cx="0" cy="4.2" rx="2.3" ry="4" />
            <ellipse cx="-4.2" cy="0" rx="4" ry="2.3" />
            <circle cx="0" cy="0" r="1.5" fill="#ffffff" />
          </g>
          <g transform="translate(124, 118) rotate(35)" fill="#38bdf8" fill-opacity="0.36">
            <ellipse cx="0" cy="-4.4" rx="2.2" ry="4.1" />
            <ellipse cx="4.1" cy="2.3" rx="2.2" ry="4.1" transform="rotate(120 4.1 2.3)" />
            <ellipse cx="-4.1" cy="2.3" rx="2.2" ry="4.1" transform="rotate(240 -4.1 2.3)" />
            <circle cx="0" cy="0" r="1.4" fill="#e0f2fe" />
          </g>
          <circle cx="68" cy="22" r="2" fill="#7dd3fc" fill-opacity="0.58" />
          <circle cx="76" cy="28" r="1.3" fill="#38bdf8" fill-opacity="0.48" />
          <circle cx="13" cy="74" r="1.8" fill="#38bdf8" fill-opacity="0.48" />
          <circle cx="135" cy="79" r="2" fill="#06b6d4" fill-opacity="0.38" />
          <circle cx="51" cy="60" r="1.5" fill="#0ea5e9" fill-opacity="0.38" />
          <circle cx="96" cy="132" r="1.7" fill="#7dd3fc" fill-opacity="0.55" />
        </pattern>
      </defs>

      <!-- Clean pure white base under the 80%->20% alpha fade -->
      <rect x="0" y="0" :width="viewW" :height="viewH" fill="#ffffff" />

      <!-- TOP LAYER: White background with Blue Ditsy Florals -->
      <g class="mimo-aurora-layer" mask="url(#topFloralCutoutMask)">
        <rect x="0" y="0" :width="viewW" :height="viewH" fill="url(#whiteBlueDitsyPattern)" />
      </g>

      <!-- BOTTOM LAYER (Revealed inside the mouse / finger radius circle):
           Blue backdrop + White English Calligraphic 'TableBuddy', opacity 80% -> 20% top-to-bottom -->
      <g class="mimo-under-blue" mask="url(#spotRevealMask)">
        <g mask="url(#underVerticalOpacityMask)">
          <rect x="0" y="0" :width="viewW" :height="viewH" fill="url(#underBlueFill)" />
          <circle :cx="spotX - spotR * 0.2" :cy="spotY - spotR * 0.22" :r="spotR * 0.82" fill="#7dd3fc" fill-opacity="0.22" />

          <g class="under-calligraphy-group" fill="#ffffff">
            <template v-for="(row, rIdx) in calligraphyRows" :key="rIdx">
              <text
                v-for="(xPos, cIdx) in row.items"
                :key="cIdx"
                :x="xPos"
                :y="row.y"
                :font-size="row.size"
                class="under-script-word"
                fill-opacity="0.96"
              >TableBuddy</text>
            </template>
            <path
              :d="`M0,${Math.round(viewH * 0.24)} Q${Math.round(viewW * 0.35)},${Math.round(viewH * 0.14)} ${Math.round(viewW * 0.7)},${Math.round(viewH * 0.26)} T${viewW},${Math.round(viewH * 0.22)}`"
              fill="none"
              stroke="#ffffff"
              stroke-opacity="0.35"
              stroke-width="1.3"
            />
            <path
              :d="`M0,${Math.round(viewH * 0.64)} Q${Math.round(viewW * 0.32)},${Math.round(viewH * 0.54)} ${Math.round(viewW * 0.68)},${Math.round(viewH * 0.66)} T${viewW},${Math.round(viewH * 0.60)}`"
              fill="none"
              stroke="#ffffff"
              stroke-opacity="0.30"
              stroke-width="1.2"
            />
          </g>
        </g>

        <circle
          :cx="spotX"
          :cy="spotY"
          :r="spotR * 0.94"
          fill="none"
          stroke="#7dd3fc"
          stroke-opacity="0.52"
          stroke-width="1.5"
        />
      </g>
    </svg>

    <!-- Tier 2 Static Backdrop -->
    <svg v-else class="static-contour-svg" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <defs>
        <linearGradient id="staticWash" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.85" />
          <stop offset="100%" stop-color="#ecfeff" stop-opacity="0.35" />
        </linearGradient>
      </defs>
      <path fill="url(#staticWash)" d="M0,190 C380,130 820,230 1440,140 L1440,0 L0,0 Z" />
      <path fill="none" stroke="#7dd3fc" stroke-opacity="0.38" stroke-width="1.2" d="M0,192 C380,132 820,232 1440,142" />
    </svg>
  </div>
</template>
