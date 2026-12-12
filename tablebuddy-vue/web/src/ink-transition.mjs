const TAU = Math.PI * 2;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(a, b, x) {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
}

function hash2(ix, iy) {
  const n = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function vnoise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy);
  const b = hash2(ix + 1, iy);
  const c = hash2(ix, iy + 1);
  const d = hash2(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x, y) {
  let v = 0;
  let amp = 0.52;
  let freq = 1;
  for (let o = 0; o < 4; o++) {
    v += amp * vnoise(x * freq, y * freq);
    freq *= 2.06;
    amp *= 0.48;
  }
  return v;
}

// Single-hue feathered watercolor & bioluminescent dust sprite atlas (zero dark outer ring over white!)
let dustAtlas = null;
const ST = 32;
const DUST_PALETTE = [
  [5, 42, 74],     // 0: Deep Prussian Ink Mist (深海浓墨雾)
  [3, 105, 161],   // 1: Ultramarine Ink Powder (群青水墨粉)
  [13, 148, 136],  // 2: Peacock Jade-Turquoise (孔雀碧青)
  [14, 165, 233],  // 3: Cerulean Sky-Wash (天青水色)
  [34, 211, 238],  // 4: Bioluminescent Cyan (琉璃荧光青)
  [165, 243, 252], // 5: Luminous Ice-Aqua (冰青微光)
  [255, 255, 255], // 6: Sea-Foam Pearl (珠光浪沫白)
  [253, 224, 71],  // 7:《深海》Warm Gold Bioluminescence (深海流金星尘)
  [249, 168, 212], // 8:《深海》Sakura-Coral Glow (珊瑚绯霞微芒)
];

function getDustAtlas() {
  if (dustAtlas) return dustAtlas;
  const c = document.createElement('canvas');
  c.width = ST * DUST_PALETTE.length;
  c.height = ST;
  const gctx = c.getContext('2d');
  const half = ST * 0.5;
  DUST_PALETTE.forEach(([r, g, b], idx) => {
    const cx = idx * ST + half;
    const grad = gctx.createRadialGradient(cx, half, 0, cx, half, half);
    // Uniform pure RGB from center to edge -> zero muddy gray/black halo on light or dark backgrounds!
    grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
    grad.addColorStop(0.35, `rgba(${r},${g},${b},0.68)`);
    grad.addColorStop(0.72, `rgba(${r},${g},${b},0.20)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(idx * ST, 0, ST, ST);
  });
  dustAtlas = c;
  return c;
}

// Divergence-free 2D curl-noise +《深海》ocean eddies Ψ(u, v, t)
function streamPotential(u, v, t) {
  let psi =
    0.16 * Math.sin(u * 4.2 + v * 2.6 - t * 2.4) * Math.cos(v * 3.6 - u * 2.1 + t * 1.9) +
    0.07 * Math.sin(u * 8.6 - v * 6.4 + t * 3.5);

  const eddies = [
    {cu: 0.28 + t * 0.16, cv: 0.34 + t * 0.12, s: 0.23, r2: 0.048},
    {cu: 0.68 + t * 0.12, cv: 0.42 + t * 0.15, s: -0.25, r2: 0.054},
    {cu: 0.45 + t * 0.15, cv: 0.72 + t * 0.11, s: 0.21, r2: 0.050},
  ];
  for (let i = 0; i < eddies.length; i++) {
    const e = eddies[i];
    const du = u - e.cu;
    const dv = v - e.cv;
    psi += e.s * Math.exp(-(du * du + dv * dv) / e.r2);
  }
  return psi;
}

function sampleCurlFlow(u, v, t) {
  const eps = 0.008;
  const dPsiDv = (streamPotential(u, v + eps, t) - streamPotential(u, v - eps, t)) / (2 * eps);
  const dPsiDu = (streamPotential(u + eps, v, t) - streamPotential(u - eps, v, t)) / (2 * eps);
  return {
    vx: dPsiDv * 1.05 + 0.28 + 0.16 * Math.sin(v * Math.PI),
    vy: -dPsiDu * 1.05 + 0.42 + 0.20 * u,
  };
}

// Domain-warped watercolor ink field with rich《深海》iridescent bleeding margin
function createFluidWash(w, h) {
  const gw = 240;
  const gh = Math.max(135, Math.round((gw * h) / Math.max(w, 1)));
  const off = document.createElement('canvas');
  off.width = gw;
  off.height = gh;
  const octx = off.getContext('2d');
  const img = octx.createImageData(gw, gh);
  const release = new Float32Array(gw * gh);
  const baseR = new Uint8Array(gw * gh);
  const baseG = new Uint8Array(gw * gh);
  const baseB = new Uint8Array(gw * gh);
  const hueNoise = new Float32Array(gw * gh);

  for (let y = 0; y < gh; y++) {
    const v = y / gh;
    for (let x = 0; x < gw; x++) {
      const u = x / gw;
      const idx = y * gw + x;

      const qx = fbm(u * 3.3 + 0.7, v * 3.3 + 1.3);
      const qy = fbm(u * 3.3 + 4.1, v * 3.3 + 2.8);
      const warp = fbm(u * 4.0 + 2.2 * qx, v * 4.0 + 2.2 * qy);

      // Balanced diagonal-swirl ebb spanning t = 0.02 .. 0.82 so motion breathes across the full 1.2s
      const sweep = u * 0.30 + v * 0.58;
      const rel = clamp01(0.02 + sweep * 0.74 + (warp - 0.42) * 0.34);
      release[idx] = rel * 0.80;
      hueNoise[idx] = fbm(u * 5.5 + qy * 2.0, v * 5.5 - qx * 2.0);

      // Exact match to .intro-portal on Frame 0
      const dA = Math.hypot(u - 0.18, v - 0.18);
      const dB = Math.hypot(u - 0.82, v - 0.24);
      const auraA = Math.max(0, 1 - dA / 0.44) * 0.26;
      const auraB = Math.max(0, 1 - dB / 0.48) * 0.28;
      const diag = clamp01(u * 0.38 + v * 0.62);

      baseR[idx] = Math.min(255, Math.round(4 + diag * 6 + auraA * 6 + auraB * 14));
      baseG[idx] = Math.min(255, Math.round(21 + diag * 40 + auraA * 140 + auraB * 115));
      baseB[idx] = Math.min(255, Math.round(36 + diag * 59 + auraA * 165 + auraB * 175));
    }
  }

  return {off, octx, img, gw, gh, release, baseR, baseG, baseB, hueNoise};
}

function sampleReleaseAt(wash, u, v) {
  const gx = Math.min(wash.gw - 1, Math.max(0, Math.floor(clamp01(u) * wash.gw)));
  const gy = Math.min(wash.gh - 1, Math.max(0, Math.floor(clamp01(v) * wash.gh)));
  return wash.release[gy * wash.gw + gx];
}

function wrap01(v) {
  return ((v % 1) + 1) % 1;
}

// 5,800 Soft Feathered《深海》Pigment Mist & Bioluminescent Star-Sand Particles forming pure granular vortex streams
function createDeepSeaField(w, h, wash) {
  const diag = Math.hypot(w, h);
  const unit = Math.min(w, h);
  const scale = Math.max(0.76, Math.min(1.26, unit / 860));

  const count = 5800;
  const px = new Float32Array(count);
  const py = new Float32Array(count);
  const pStart = new Float32Array(count);
  const pLife = new Float32Array(count);
  const pRad = new Float32Array(count);
  const pSpeed = new Float32Array(count);
  const pTile = new Uint8Array(count);

  // Pre-trace 110 curl-field streamlines so particles naturally weave painterly swirling currents without vector lines!
  const streamCount = 110;
  const perStream = 36; // 3,960 stream-aligned granular particles
  let idx = 0;

  for (let s = 0; s < streamCount; s++) {
    let su = wrap01(s * 0.6180339887 + 0.07);
    let sv = wrap01(s * 0.7548776662 + 0.19);
    const streamHueBias = s % 5;

    for (let k = 0; k < perStream && idx < count; k++, idx++) {
      const frac = k / perStream;
      const fl = sampleCurlFlow(su, sv, 0.18 + frac * 0.25);
      // Fine organic dispersion perpendicular to streamline so currents look like painterly ink-sand ribbons
      const jitter = (hash2(idx, s) - 0.5) * 0.022;
      const u = wrap01(su - fl.vy * jitter);
      const v = wrap01(sv + fl.vx * jitter);

      const rel = sampleReleaseAt(wash, u, v);
      px[idx] = u * w;
      py[idx] = v * h;

      const cPick = hash2(idx, 137);
      let tile;
      if (cPick > 0.945) tile = 7;      // Warm bioluminescent gold star-dust
      else if (cPick > 0.915) tile = 8; // Sakura-coral bioluminescence
      else if (frac > 0.72) tile = cPick > 0.45 ? 6 : 5; // Sea-foam pearl & ice-aqua crest tips
      else if (streamHueBias === 0) tile = 2; // Peacock jade-turquoise
      else if (streamHueBias === 1) tile = 3; // Cerulean watercolor
      else if (streamHueBias === 2) tile = 4; // Bioluminescent sea-cyan
      else if (streamHueBias === 3) tile = 1; // Rich ultramarine ink
      else tile = 0;                          // Deep Prussian ink mist

      pTile[idx] = tile;

      if (tile >= 7) {
        pStart[idx] = Math.max(0, rel - 0.22 + (hash2(idx, 59) - 0.5) * 0.06);
        pLife[idx] = 0.25;
      } else {
        pStart[idx] = Math.max(0, rel - 0.14 + (hash2(idx, 59) - 0.5) * 0.08);
        pLife[idx] = 0.25 + hash2(idx, 73) * 0.11;
      }

      // 80% fine crisp sand-dust (1.8–5.0px), 20% soft watercolor mist clouds (8–19px) for rich depth
      const rRand = hash2(idx, 97);
      const bell = 0.55 + 0.45 * Math.sin(frac * Math.PI);
      pRad[idx] = (rRand > 0.80 ? (8.5 + (rRand - 0.80) * 54) * bell : 1.8 + rRand * 4.0) * scale;
      pSpeed[idx] = (0.44 + frac * 0.34 + hash2(idx, 109) * 0.24) * diag * 0.00096;

      // March forward along curl streamline
      su = wrap01(su + fl.vx * 0.0095);
      sv = wrap01(sv + fl.vy * 0.0095);
    }
  }

  // Remaining ~1,840 particles: Spiral galaxy vortex arms around the three《深海》ocean eddies
  for (; idx < count; idx++) {
    const arm = idx % 3;
    const cu = arm === 0 ? 0.29 : arm === 1 ? 0.67 : 0.48;
    const cv = arm === 0 ? 0.34 : arm === 1 ? 0.44 : 0.72;
    const rad = Math.sqrt(hash2(idx, 19)) * 0.42;
    const ang = rad * 9.2 * (arm === 1 ? -1 : 1) + (idx % 6) * (TAU / 6) + (hash2(idx, 37) - 0.5) * 0.52;
    const u = wrap01(cu + Math.cos(ang) * rad);
    const v = wrap01(cv + Math.sin(ang) * rad);

    const rel = sampleReleaseAt(wash, u, v);
    px[idx] = u * w;
    py[idx] = v * h;

    const cPick = hash2(idx, 151);
    const tile =
      cPick < 0.14 ? 1 :
      cPick < 0.30 ? 2 :
      cPick < 0.48 ? 3 :
      cPick < 0.66 ? 4 :
      cPick < 0.80 ? 5 :
      cPick < 0.90 ? 6 :
      cPick < 0.965 ? 7 : 8;
    pTile[idx] = tile;

    pStart[idx] = Math.max(0, rel - (tile >= 7 ? 0.21 : 0.13) + (hash2(idx, 61) - 0.5) * 0.07);
    pLife[idx] = tile >= 7 ? 0.24 : 0.24 + hash2(idx, 79) * 0.10;
    const rRand = hash2(idx, 101);
    pRad[idx] = (rRand > 0.84 ? 8.0 + (rRand - 0.84) * 48 : 1.7 + rRand * 3.8) * scale;
    pSpeed[idx] = (0.42 + hash2(idx, 113) * 0.46) * diag * 0.00095;
  }

  return {count, px, py, pStart, pLife, pRad, pSpeed, pTile};
}

export function dissolveInk(canvas, duration = 1200) {
  const ctx = canvas?.getContext?.('2d');
  if (!canvas || !ctx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  const atlas = getDustAtlas();
  const wash = createFluidWash(w, h);
  const field = createDeepSeaField(w, h, wash);

  const start = performance.now();
  let lastNow = start;
  let frame = 0;

  function stop() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    canvas.width = 1;
    canvas.height = 1;
  }

  function paint(now) {
    const t = (now - start) / duration;
    if (t >= 1) {
      stop();
      return;
    }

    const dtNorm = Math.min(0.08, Math.max(0.004, (now - lastNow) / duration));
    lastNow = now;
    const stepScale = dtNorm * 60;
    const tailFade = 1 - smoothstep(0.78, 0.99, t);

    ctx.clearRect(0, 0, w, h);

    // 1. Domain-warped Xuan-Ink Cloud Wash with rich《深海》peacock-turquoise & luminous aqua bleeding rim
    if (t < 0.94) {
      const {off, octx, img, gw, gh, release, baseR, baseG, baseB, hueNoise} = wash;
      const data = img.data;
      const total = gw * gh;
      for (let idx = 0; idx < total; idx++) {
        const rel = release[idx];
        const p4 = idx * 4;
        const band = (t - rel) / 0.23;
        if (band >= 1) {
          data[p4 + 3] = 0;
          continue;
        }
        if (band <= -0.24) {
          data[p4] = baseR[idx];
          data[p4 + 1] = baseG[idx];
          data[p4 + 2] = baseB[idx];
          data[p4 + 3] = Math.round(255 * tailFade);
          continue;
        }

        const rimT = smoothstep(-0.24, 0.78, band);
        const fade = 1 - smoothstep(-0.02, 1.0, band);
        const hn = hueNoise[idx];
        // Rich painterly color stratification along the receding wet ink edge:
        // Prussian abyss -> Peacock teal / Ultramarine -> Glowing turquoise-aqua mist
        let tr, tg, tb;
        if (hn < 0.38) {
          tr = 8; tg = 148; tb = 182;  // Peacock turquoise
        } else if (hn < 0.74) {
          tr = 22; tg = 178; tb = 238; // Luminous cerulean-aqua
        } else {
          tr = 110; tg = 228; tb = 250; // Iridescent sea-foam cyan
        }

        data[p4] = Math.round(baseR[idx] + (tr - baseR[idx]) * rimT);
        data[p4 + 1] = Math.round(baseG[idx] + (tg - baseG[idx]) * rimT);
        data[p4 + 2] = Math.round(baseB[idx] + (tb - baseB[idx]) * rimT);
        data[p4 + 3] = Math.round(255 * fade * tailFade);
      }
      octx.putImageData(img, 0, 0);
      ctx.drawImage(off, 0, 0, w, h);
    }

    // 2. 5,800 Soft Feathered《深海》Pigment Mist & Bioluminescent Star-Sand Particles weaving pure granular currents
    const {count, px, py, pStart, pLife, pRad, pSpeed, pTile} = field;
    for (let i = 0; i < count; i++) {
      const age = (t - pStart[i]) / pLife[i];
      if (age <= 0 || age >= 1) continue;

      const flow = sampleCurlFlow(px[i] / w, py[i] / h, t);
      px[i] += flow.vx * pSpeed[i] * stepScale;
      py[i] += flow.vy * pSpeed[i] * stepScale;

      const x = px[i], y = py[i];
      if (x < -30 || x > w + 30 || y < -30 || y > h + 30) continue;

      const env = Math.sin(age * Math.PI);
      const tile = pTile[i];
      const rad = pRad[i] * (0.52 + 0.58 * env);
      const baseAlpha = pRad[i] > 7.2 ? 0.34 : tile >= 6 ? 0.94 : 0.84;
      ctx.globalAlpha = baseAlpha * env * tailFade;
      ctx.drawImage(atlas, tile * ST, 0, ST, ST, x - rad, y - rad, rad * 2, rad * 2);
    }

    ctx.globalAlpha = 1;
    frame = requestAnimationFrame(paint);
  }

  paint(start);
  return stop;
}
