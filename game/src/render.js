// render.js — shared painting helpers for The Clockmaker's Atlas.
// Every scene is drawn twice from the same seeded recipe: once plain, once
// with its differences applied, so the two panels match except where the
// scene deliberately drifts. All art is procedural canvas painting: layered
// gradients, seeded starfields, soft glows, grain and vignettes.

export const PANEL_W = 560;
export const PANEL_H = 470;

/** Deterministic RNG so both panels paint identical decoration. */
export function seededRandom(seed) {
  let state = seed >>> 0 || 1;
  return function next() {
    state ^= state << 13; state >>>= 0;
    state ^= state >> 17;
    state ^= state << 5; state >>>= 0;
    return state / 4294967296;
  };
}

export function verticalGradient(ctx, x, y, w, h, stops) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  for (const [at, color] of stops) g.addColorStop(at, color);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
}

export function radialGlow(ctx, x, y, radius, color, alpha) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  ctx.restore();
}

export function paintStarfield(ctx, seed, count, height, tint) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * height;
    const r = 0.6 + rnd() * 1.7;
    const twinkle = 0.35 + rnd() * 0.65;
    ctx.save();
    ctx.globalAlpha = twinkle;
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 1.9) {
      // Four-point sparkle, not a plus: the diagonal glints are what
      // still read as "star" once the panel shrinks to contact-sheet size.
      ctx.globalAlpha = twinkle * 0.55;
      ctx.fillRect(x - r * 3, y - 0.6, r * 6, 1.2);
      ctx.fillRect(x - 0.6, y - r * 3, 1.2, r * 6);
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.PI / 4);
      ctx.fillRect(-r * 1.8, -0.45, r * 3.6, 0.9);
      ctx.fillRect(-0.45, -r * 1.8, 0.9, r * 3.6);
      ctx.restore();
    }
    ctx.restore();
  }
}

export function paintMoon(ctx, x, y, r, crescent) {
  radialGlow(ctx, x, y, r * 3.4, '#ffe9b8', 0.35);
  ctx.fillStyle = '#f7e3ae';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(214,182,116,0.55)';
  for (const [dx, dy, dr] of [[-0.35, -0.2, 0.16], [0.25, 0.3, 0.12], [0.05, -0.45, 0.09]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, dr * r, 0, Math.PI * 2); ctx.fill();
  }
  if (crescent) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath(); ctx.arc(x + r * 0.55, y - r * 0.25, r * 0.85, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

export function paintCloudBank(ctx, seed, baseY, color, alpha) {
  const rnd = seededRandom(seed);
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let i = 0; i < 26; i++) {
    const x = rnd() * (PANEL_W + 120) - 60;
    const y = baseY + rnd() * 46 - 23;
    const rx = 42 + rnd() * 86;
    const ry = 13 + rnd() * 17;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

export function paintHillSilhouette(ctx, seed, baseY, rise, color) {
  const rnd = seededRandom(seed);
  const peaks = [];
  for (let x = -40; x <= PANEL_W + 40; x += 56) peaks.push([x, baseY - rnd() * rise]);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-40, PANEL_H);
  for (const [x, y] of peaks) ctx.lineTo(x, y);
  ctx.lineTo(PANEL_W + 40, PANEL_H);
  ctx.closePath(); ctx.fill();
}

export function paintPineForest(ctx, seed, baseY, color, count) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const h = 34 + rnd() * 58;
    const w = h * 0.34;
    const y = baseY + rnd() * 26;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x + w / 2, y);
    ctx.lineTo(x - w / 2, y);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(x - 2, y - 4, 4, 8);
  }
}

export function roundedRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function paintGear(ctx, x, y, r, teeth, color, hubColor, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    ctx.save();
    ctx.rotate((i / teeth) * Math.PI * 2);
    ctx.fillRect(-r * 0.14, -r * 1.12, r * 0.28, r * 0.34);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = hubColor;
  ctx.beginPath(); ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(Math.cos(a) * r * 0.4, Math.sin(a) * r * 0.4, r * 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(0, 0, r * 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function paintClockFace(ctx, x, y, r, hourAngle, minuteAngle, palette) {
  radialGlow(ctx, x, y, r * 1.7, palette.glow, 0.28);
  ctx.fillStyle = palette.rim;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = palette.face;
  ctx.beginPath(); ctx.arc(x, y, r * 0.88, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = palette.tick;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const inner = i % 3 === 0 ? r * 0.66 : r * 0.75;
    ctx.lineWidth = i % 3 === 0 ? 3.4 : 1.8;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * inner, y + Math.sin(a) * inner);
    ctx.lineTo(x + Math.cos(a) * r * 0.84, y + Math.sin(a) * r * 0.84);
    ctx.stroke();
  }
  ctx.strokeStyle = palette.hands;
  ctx.lineCap = 'round';
  ctx.lineWidth = r * 0.09;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(hourAngle) * r * 0.5, y + Math.sin(hourAngle) * r * 0.5);
  ctx.stroke();
  ctx.lineWidth = r * 0.06;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x + Math.cos(minuteAngle) * r * 0.74, y + Math.sin(minuteAngle) * r * 0.74);
  ctx.stroke();
  ctx.fillStyle = palette.rim;
  ctx.beginPath(); ctx.arc(x, y, r * 0.09, 0, Math.PI * 2); ctx.fill();
}

export function paintBookshelfRow(ctx, seed, x, y, w, bookH, palette, skipIndex) {
  const rnd = seededRandom(seed);
  let cursor = x;
  let index = 0;
  while (cursor < x + w - 12) {
    const bw = 13 + rnd() * 15;
    const bh = bookH * (0.78 + rnd() * 0.24);
    const color = palette[Math.floor(rnd() * palette.length)];
    const lean = rnd() < 0.08 ? 0.13 : 0;
    if (index !== skipIndex) {
      ctx.save();
      ctx.translate(cursor + bw / 2, y);
      ctx.rotate(lean);
      ctx.fillStyle = color;
      ctx.fillRect(-bw / 2, -bh, bw, bh);
      ctx.fillStyle = 'rgba(255,235,190,0.75)';
      ctx.fillRect(-bw / 2 + 2, -bh + 6, bw - 4, 2.4);
      ctx.fillRect(-bw / 2 + 2, -14, bw - 4, 2.4);
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(bw / 2 - 3, -bh, 3, bh);
      ctx.restore();
    }
    cursor += bw + 2.5;
    index++;
  }
  ctx.fillStyle = '#4a2f1d';
  ctx.fillRect(x - 6, y, w + 12, 9);
  ctx.fillStyle = 'rgba(255,210,150,0.25)';
  ctx.fillRect(x - 6, y, w + 12, 2.5);
}

export function paintCandle(ctx, x, y, h, lit) {
  ctx.fillStyle = '#e8dcc0';
  roundedRectPath(ctx, x - 6, y - h, 12, h, 3); ctx.fill();
  ctx.fillStyle = 'rgba(160,130,90,0.5)';
  ctx.fillRect(x + 2, y - h + 4, 3, h - 6);
  ctx.fillStyle = '#8a6a3b';
  ctx.fillRect(x - 11, y - 3, 22, 5);
  if (lit) {
    radialGlow(ctx, x, y - h - 9, 44, '#ffb84d', 0.5);
    ctx.fillStyle = '#ffcf6e';
    ctx.beginPath();
    ctx.ellipse(x, y - h - 9, 4.6, 9.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff3cf';
    ctx.beginPath();
    ctx.ellipse(x, y - h - 6, 2.2, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function paintPottedPlant(ctx, x, y, scale, leafColor, potColor, bloomColor) {
  ctx.fillStyle = potColor;
  ctx.beginPath();
  ctx.moveTo(x - 17 * scale, y - 26 * scale);
  ctx.lineTo(x + 17 * scale, y - 26 * scale);
  ctx.lineTo(x + 12 * scale, y);
  ctx.lineTo(x - 12 * scale, y);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 19 * scale, y - 32 * scale, 38 * scale, 8 * scale);
  const rnd = seededRandom(Math.floor(x * 7 + y));
  for (let i = 0; i < 11; i++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 1.9;
    const len = (38 + rnd() * 42) * scale;
    const tipX = x + Math.cos(a) * len;
    const tipY = y - 30 * scale + Math.sin(a) * len;
    ctx.strokeStyle = leafColor;
    ctx.lineWidth = 3.4 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y - 30 * scale);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y - 30 * scale + Math.sin(a) * len * 0.7, tipX, tipY);
    ctx.stroke();
    ctx.fillStyle = leafColor;
    ctx.beginPath();
    ctx.ellipse(tipX, tipY, 9 * scale, 4.4 * scale, a, 0, Math.PI * 2);
    ctx.fill();
    if (bloomColor && i % 3 === 0) {
      ctx.fillStyle = bloomColor;
      for (let p = 0; p < 5; p++) {
        const pa = (p / 5) * Math.PI * 2;
        ctx.beginPath();
        ctx.arc(tipX + Math.cos(pa) * 5 * scale, tipY + Math.sin(pa) * 5 * scale, 4.4 * scale, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath(); ctx.arc(tipX, tipY, 3.4 * scale, 0, Math.PI * 2); ctx.fill();
    }
  }
}

export function paintArchedWindow(ctx, x, y, w, h, skyStops, frameColor, mullions) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  verticalGradient(ctx, x, y, w, h, skyStops);
  ctx.restore();
  ctx.strokeStyle = frameColor;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  for (let i = 1; i < mullions; i++) {
    const mx = x + (w / mullions) * i;
    ctx.beginPath(); ctx.moveTo(mx, y + 6); ctx.lineTo(mx, y + h); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x, y + h * 0.55); ctx.lineTo(x + w, y + h * 0.55); ctx.stroke();
}

export function paintHangingLantern(ctx, x, y, drop, color, lit) {
  ctx.strokeStyle = 'rgba(30,22,16,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(x, y - drop); ctx.lineTo(x, y - 16); ctx.stroke();
  if (lit) radialGlow(ctx, x, y, 58, color, 0.55);
  ctx.fillStyle = lit ? color : '#5a5148';
  ctx.beginPath();
  ctx.ellipse(x, y, 15, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(60,36,18,0.8)';
  ctx.lineWidth = 1.8;
  for (const dx of [-9, 0, 9]) {
    ctx.beginPath();
    ctx.ellipse(x + dx * 0.55, y, Math.max(3, 15 - Math.abs(dx)), 19, 0, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = '#3a2a1a';
  ctx.fillRect(x - 7, y - 23, 14, 6);
  ctx.fillRect(x - 7, y + 17, 14, 5);
  ctx.beginPath(); ctx.moveTo(x, y + 22); ctx.lineTo(x, y + 34); ctx.stroke();
}

export function paintOwl(ctx, x, y, scale, bodyColor, awake) {
  ctx.fillStyle = bodyColor;
  ctx.beginPath(); ctx.ellipse(x, y, 17 * scale, 23 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x - 15 * scale, y - 16 * scale);
  ctx.lineTo(x - 9 * scale, y - 30 * scale);
  ctx.lineTo(x - 2 * scale, y - 18 * scale);
  ctx.moveTo(x + 15 * scale, y - 16 * scale);
  ctx.lineTo(x + 9 * scale, y - 30 * scale);
  ctx.lineTo(x + 2 * scale, y - 18 * scale);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.85)';
  ctx.beginPath(); ctx.ellipse(x, y + 8 * scale, 10 * scale, 13 * scale, 0, 0, Math.PI * 2); ctx.fill();
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#fff6e0';
    ctx.beginPath(); ctx.arc(x + side * 7 * scale, y - 9 * scale, 6 * scale, 0, Math.PI * 2); ctx.fill();
    if (awake) {
      ctx.fillStyle = '#241a10';
      ctx.beginPath(); ctx.arc(x + side * 7 * scale, y - 9 * scale, 2.9 * scale, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(x + side * 7 * scale + 1.2, y - 10.4 * scale, 1.1 * scale, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = '#241a10';
      ctx.lineWidth = 1.8 * scale;
      ctx.beginPath();
      ctx.arc(x + side * 7 * scale, y - 10 * scale, 4 * scale, 0.25, Math.PI - 0.25);
      ctx.stroke();
    }
  }
  ctx.fillStyle = '#e09a3c';
  ctx.beginPath();
  ctx.moveTo(x - 3.4 * scale, y - 2 * scale);
  ctx.lineTo(x + 3.4 * scale, y - 2 * scale);
  ctx.lineTo(x, y + 3.4 * scale);
  ctx.closePath(); ctx.fill();
}

export function paintGrainAndVignette(ctx, seed, vignetteAlpha = 0.42) {
  const rnd = seededRandom(seed * 31 + 7);
  ctx.save();
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 420; i++) ctx.fillRect(rnd() * PANEL_W, rnd() * PANEL_H, 1.4, 1.4);
  ctx.globalAlpha = 0.06;
  ctx.fillStyle = '#000000';
  for (let i = 0; i < 420; i++) ctx.fillRect(rnd() * PANEL_W, rnd() * PANEL_H, 1.4, 1.4);
  ctx.restore();
  const g = ctx.createRadialGradient(PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.42, PANEL_W / 2, PANEL_H / 2, PANEL_H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  // Bright Frostbound scenes pass a lighter alpha so the snow stays snow.
  g.addColorStop(1, `rgba(8,6,18,${vignetteAlpha})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function paintWoodPlanks(ctx, y, h, base, dark) {
  ctx.fillStyle = base;
  ctx.fillRect(0, y, PANEL_W, h);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  for (let row = 0; row < h; row += 34) {
    ctx.beginPath(); ctx.moveTo(0, y + row); ctx.lineTo(PANEL_W, y + row); ctx.stroke();
    for (let x = (row * 7) % 140; x < PANEL_W; x += 140) {
      ctx.beginPath(); ctx.moveTo(x, y + row); ctx.lineTo(x, y + row + 34); ctx.stroke();
    }
  }
  ctx.fillStyle = 'rgba(255,220,170,0.10)';
  ctx.fillRect(0, y, PANEL_W, 5);
}

/**
 * Dust motes drifting in a shaft of light: seeded specks with soft halos,
 * denser toward the shaft's bright core. Pure decoration — identical in
 * both panels, so it never reads as a difference.
 */
/** God-rays slanting through deep water, seeded so panels agree. */
export function paintLightRaysUnderWater(ctx, seed, count, alpha) {
  const rnd = seededRandom(seed);
  ctx.save();
  for (let i = 0; i < count; i++) {
    const topX = rnd() * PANEL_W;
    const width = 26 + rnd() * 58;
    const slant = 90 + rnd() * 130;
    const g = ctx.createLinearGradient(topX, 0, topX + slant, PANEL_H);
    g.addColorStop(0, `rgba(190,240,232,${alpha})`);
    g.addColorStop(1, 'rgba(190,240,232,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(topX, -10);
    ctx.lineTo(topX + width, -10);
    ctx.lineTo(topX + width + slant, PANEL_H);
    ctx.lineTo(topX + slant, PANEL_H);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/** A rising column of bubbles with bright rims, seeded per column. */
export function paintBubbleTrail(ctx, seed, x, baseY, count, rise) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    const bx = x + Math.sin(t * 9 + seed) * 13 + (rnd() - 0.5) * 8;
    const by = baseY - t * rise;
    const r = 3 + rnd() * 6.5;
    ctx.save();
    ctx.globalAlpha = 0.5 + rnd() * 0.4;
    ctx.strokeStyle = '#dff6f2';
    ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(bx, by, r, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath(); ctx.arc(bx - r * 0.35, by - r * 0.35, r * 0.28, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

/** Branching staghorn coral: recursive limbs with pale growing tips. */
export function paintCoralBranch(ctx, x, y, scale, color) {
  function limb(lx, ly, angle, length, width, depth) {
    const tipX = lx + Math.cos(angle) * length;
    const tipY = ly + Math.sin(angle) * length;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(tipX, tipY); ctx.stroke();
    if (depth === 0) {
      ctx.fillStyle = '#fff0e8';
      ctx.beginPath(); ctx.arc(tipX, tipY, width * 0.62, 0, Math.PI * 2); ctx.fill();
      return;
    }
    limb(tipX, tipY, angle - 0.42, length * 0.74, width * 0.72, depth - 1);
    limb(tipX, tipY, angle + 0.36, length * 0.8, width * 0.76, depth - 1);
    if (depth > 1) limb(tipX, tipY, angle + 0.02, length * 0.66, width * 0.66, depth - 1);
  }
  limb(x, y, -Math.PI / 2, 44 * scale, 11 * scale, 3);
  limb(x - 16 * scale, y, -Math.PI / 2 - 0.3, 32 * scale, 8 * scale, 2);
  limb(x + 16 * scale, y, -Math.PI / 2 + 0.3, 30 * scale, 8 * scale, 2);
}

/** Swaying kelp fronds rooted at the panel floor. */
export function paintSeaweedFronds(ctx, seed, x, baseY, count, height, color) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const fx = x + (rnd() - 0.5) * 54;
    const fh = height * (0.66 + rnd() * 0.5);
    const sway = (rnd() - 0.5) * 46;
    ctx.strokeStyle = color;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(fx, baseY);
    ctx.quadraticCurveTo(fx + sway, baseY - fh * 0.55, fx + sway * 1.7, baseY - fh);
    ctx.stroke();
    ctx.fillStyle = color;
    for (let leaf = 1; leaf <= 3; leaf++) {
      const t = leaf / 4;
      const lx = fx + sway * t * 1.5;
      const ly = baseY - fh * t;
      ctx.beginPath();
      ctx.ellipse(lx + (leaf % 2 ? 10 : -10), ly, 11, 4.6, leaf % 2 ? 0.7 : -0.7, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** A translucent jellyfish: domed bell, scalloped skirt, trailing arms. */
export function paintJellyfish(ctx, x, y, scale, color) {
  radialGlow(ctx, x, y, 58 * scale, color, 0.45);
  ctx.save();
  ctx.globalAlpha = 0.88;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, 30 * scale, 24 * scale, 0, Math.PI, 0);
  ctx.quadraticCurveTo(x + 18 * scale, y + 12 * scale, x + 8 * scale, y + 6 * scale);
  ctx.quadraticCurveTo(x, y + 14 * scale, x - 8 * scale, y + 6 * scale);
  ctx.quadraticCurveTo(x - 18 * scale, y + 12 * scale, x - 30 * scale, y);
  ctx.closePath(); ctx.fill();
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(x - 9 * scale, y - 12 * scale, 11 * scale, 7 * scale, -0.5, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 0.75;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const sx = x + (i - 2) * 11 * scale;
    ctx.lineWidth = (i === 2 ? 5 : 3.4) * scale;
    ctx.beginPath();
    ctx.moveTo(sx, y + 8 * scale);
    ctx.bezierCurveTo(
      sx + 9 * scale, y + 30 * scale,
      sx - 9 * scale, y + 48 * scale,
      sx + 4 * scale, y + 72 * scale);
    ctx.stroke();
  }
  ctx.restore();
}

/** A loose school of small fish, all facing one way. */
export function paintFishSchool(ctx, seed, cx, cy, count, color, direction) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const fx = cx + (rnd() - 0.5) * 150;
    const fy = cy + (rnd() - 0.5) * 64;
    const s = 0.7 + rnd() * 0.7;
    ctx.save();
    ctx.translate(fx, fy);
    ctx.scale(direction * s, s);
    ctx.beginPath(); ctx.ellipse(0, 0, 13, 6.4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-11, 0); ctx.lineTo(-20, -7); ctx.lineTo(-20, 7);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(20,40,50,0.9)';
    ctx.beginPath(); ctx.arc(7, -1.6, 1.9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color;
    ctx.restore();
  }
}

/** Rising ember sparks over the forge: seeded, brighter near the floor. */
export function paintEmberParticles(ctx, seed, count, baseY) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const rise = Math.pow(rnd(), 1.6);
    const y = baseY - rise * (baseY - 24);
    const r = 1 + rnd() * 2.6 * (1 - rise * 0.55);
    const hue = ['#ffd98a', '#ffb84d', '#ff7a3d', '#ff5a2e'][Math.floor(rnd() * 4)];
    radialGlow(ctx, x, y, r * 5, hue, 0.32 * (1 - rise * 0.6));
    ctx.save();
    ctx.globalAlpha = 0.55 + rnd() * 0.45;
    ctx.fillStyle = hue;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
}

/** A river of lava: dark crust plates drifting on a glowing melt. */
export function paintLavaFlow(ctx, seed, y, h) {
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#ffb84d');
  g.addColorStop(0.35, '#ff7a2e');
  g.addColorStop(1, '#b02e12');
  ctx.fillStyle = g;
  ctx.fillRect(0, y, PANEL_W, h);
  radialGlow(ctx, PANEL_W / 2, y + h / 2, PANEL_W * 0.62, '#ff8a3d', 0.5);
  const rnd = seededRandom(seed);
  ctx.fillStyle = 'rgba(46,18,14,0.92)';
  for (let i = 0; i < 34; i++) {
    const px = rnd() * PANEL_W;
    const py = y + 4 + rnd() * (h - 10);
    const pw = 26 + rnd() * 74;
    const ph = 5 + rnd() * 9;
    ctx.beginPath();
    ctx.moveTo(px - pw / 2, py);
    ctx.lineTo(px - pw * 0.18, py - ph / 2);
    ctx.lineTo(px + pw * 0.3, py - ph * 0.34);
    ctx.lineTo(px + pw / 2, py + ph * 0.2);
    ctx.lineTo(px + pw * 0.1, py + ph / 2);
    ctx.lineTo(px - pw * 0.34, py + ph * 0.4);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,230,170,0.8)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    const sx = rnd() * PANEL_W;
    const sy = y + 6 + rnd() * (h - 12);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + 30 + rnd() * 50, sy + (rnd() - 0.5) * 8, sx + 70 + rnd() * 80, sy + (rnd() - 0.5) * 10);
    ctx.stroke();
  }
}

/** Hexagonal basalt columns, the forge's black organ pipes. */
export function paintBasaltColumns(ctx, seed, baseY, color, count) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = (i / count) * PANEL_W + rnd() * 26;
    const w = 30 + rnd() * 30;
    const h = 70 + rnd() * 190;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, baseY);
    ctx.lineTo(x - w / 2, baseY - h + w * 0.3);
    ctx.lineTo(x, baseY - h);
    ctx.lineTo(x + w / 2, baseY - h + w * 0.3);
    ctx.lineTo(x + w / 2, baseY);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,150,90,0.16)';
    ctx.fillRect(x - w / 2, baseY - h + w * 0.3, 4, h - w * 0.3);
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 1.6;
    for (let joint = 1; joint < 4; joint++) {
      const jy = baseY - (h / 4) * joint;
      ctx.beginPath(); ctx.moveTo(x - w / 2, jy); ctx.lineTo(x + w / 2, jy - 5); ctx.stroke();
    }
  }
}

/**
 * Dark foreground framing: jagged rock silhouettes crowding the panel
 * corners, so the scene reads as a place you peer into. Seeded and
 * identical in both panels; kept clear of the panel centre.
 */
export function paintForegroundFraming(ctx, seed, color, depth) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = color;
  for (const side of [0, 1]) {
    ctx.beginPath();
    const edgeX = side === 0 ? -6 : PANEL_W + 6;
    const dir = side === 0 ? 1 : -1;
    ctx.moveTo(edgeX, -6);
    let y = -6;
    while (y < PANEL_H + 6) {
      y += 34 + rnd() * 52;
      const inset = (0.25 + rnd() * 0.75) * depth * (y > PANEL_H * 0.62 ? 1.25 : 0.8);
      ctx.lineTo(edgeX + dir * inset, Math.min(y, PANEL_H + 6));
    }
    ctx.lineTo(edgeX, PANEL_H + 6);
    ctx.closePath(); ctx.fill();
  }
  ctx.beginPath();
  ctx.moveTo(-6, PANEL_H + 6);
  for (let x = -6; x <= PANEL_W + 6; x += 44) {
    const cornerBoost = Math.pow(Math.abs(x - PANEL_W / 2) / (PANEL_W / 2), 3) * depth * 0.9;
    ctx.lineTo(x, PANEL_H + 6 - cornerBoost - rnd() * 13);
  }
  ctx.lineTo(PANEL_W + 6, PANEL_H + 6);
  ctx.closePath(); ctx.fill();
}

/** A sleeping dragon silhouette, curled around whatever it guards. */
export function paintSleepingDragon(ctx, x, y, scale, bodyColor, bellyColor, eyeOpen) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  // tail curling around the front
  ctx.strokeStyle = bodyColor;
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-72, 26);
  ctx.quadraticCurveTo(-96, -6, -58, -26);
  ctx.stroke();
  ctx.fillStyle = bodyColor;
  ctx.beginPath();
  ctx.moveTo(-58, -26); ctx.lineTo(-82, -44); ctx.lineTo(-44, -40);
  ctx.closePath(); ctx.fill();
  // haunch and back
  ctx.beginPath(); ctx.ellipse(0, 8, 76, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-34, -16, 44, 34, -0.3, 0, Math.PI * 2); ctx.fill();
  // folded wing, membrane lighter than the hide so it reads at a glance
  ctx.fillStyle = 'rgba(255,150,90,0.38)';
  ctx.beginPath();
  ctx.moveTo(-52, -34);
  ctx.quadraticCurveTo(-6, -88, 44, -66);
  ctx.quadraticCurveTo(10, -48, 26, -22);
  ctx.quadraticCurveTo(-16, -34, -52, -34);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,190,0.65)';
  ctx.lineWidth = 2.4;
  for (const t of [0.25, 0.55, 0.85]) {
    ctx.beginPath();
    ctx.moveTo(-52 + t * 30, -34);
    ctx.quadraticCurveTo(-20 + t * 40, -70, 44 - t * 14, -66 + t * 18);
    ctx.stroke();
  }
  // belly plates
  ctx.fillStyle = bellyColor;
  ctx.beginPath(); ctx.ellipse(18, 22, 48, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,50,20,0.45)';
  ctx.lineWidth = 2.2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.arc(18 + i * 17, 22, 15, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
  }
  // neck and head resting on the pile
  ctx.fillStyle = bodyColor;
  ctx.beginPath(); ctx.ellipse(66, -22, 30, 24, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(96, -8, 30, 17, 0.16, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(72, -38); ctx.lineTo(58, -62); ctx.lineTo(88, -44);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(92, -40); ctx.lineTo(86, -64); ctx.lineTo(108, -42);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f2e2c4';
  for (const tx of [104, 116]) {
    ctx.beginPath();
    ctx.moveTo(tx, 4); ctx.lineTo(tx + 6, 4); ctx.lineTo(tx + 3, 13);
    ctx.closePath(); ctx.fill();
  }
  if (eyeOpen) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.arc(88, -16, 6.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1c0f08';
    ctx.beginPath(); ctx.ellipse(88, -16, 2, 5.4, 0, 0, Math.PI * 2); ctx.fill();
  } else {
    ctx.strokeStyle = 'rgba(20,8,4,0.85)';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(88, -18, 7, Math.PI * 0.12, Math.PI * 0.88); ctx.stroke();
  }
  // nostril smoke curl
  ctx.strokeStyle = 'rgba(240,225,210,0.5)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(122, -14);
  ctx.quadraticCurveTo(140, -30, 130, -46);
  ctx.quadraticCurveTo(122, -58, 134, -68);
  ctx.stroke();
  ctx.restore();
}

export function paintDustMotesInLight(ctx, seed, cx, cy, spreadX, spreadY, count, tint) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const angle = rnd() * Math.PI * 2;
    const dist = Math.sqrt(rnd());
    const x = cx + Math.cos(angle) * dist * spreadX;
    const y = cy + Math.sin(angle) * dist * spreadY;
    const r = 0.9 + rnd() * 1.9;
    radialGlow(ctx, x, y, r * 4.2, tint, 0.16 + rnd() * 0.22);
    ctx.save();
    ctx.globalAlpha = 0.5 + rnd() * 0.5;
    ctx.fillStyle = tint;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/**
 * Aurora ribbons over the Frostbound Station: three wavy translucent
 * curtains with seeded vertical light-streaks hanging from each band.
 * The caller picks the palette, so a drift can swing the whole sky from
 * green to violet while every streak stays in place.
 */
export function paintAuroraRibbons(ctx, seed, baseY, colors, alpha) {
  const rnd = seededRandom(seed);
  ctx.save();
  colors.forEach((color, band) => {
    const phase = band * 1.7 + 0.6;
    const thickness = 46 - band * 9;
    const topAt = (x) => baseY + band * 30 + Math.sin(x * 0.011 + phase) * 17
      + Math.sin(x * 0.027 + phase * 2) * 6;
    const g = ctx.createLinearGradient(0, baseY + band * 30 - 24, 0, baseY + band * 30 + thickness + 26);
    g.addColorStop(0, color);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = alpha * (1 - band * 0.18);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-24, topAt(-24));
    for (let x = -24; x <= PANEL_W + 24; x += 36) ctx.lineTo(x, topAt(x));
    for (let x = PANEL_W + 24; x >= -24; x -= 36) {
      ctx.lineTo(x, topAt(x) + thickness + Math.sin(x * 0.02 + phase) * 9);
    }
    ctx.closePath(); ctx.fill();
    // curtain streaks: thin rays dropping from the band's lower edge
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    for (let i = 0; i < 34; i++) {
      const x = rnd() * PANEL_W;
      const len = 16 + rnd() * 44;
      ctx.globalAlpha = alpha * (0.16 + rnd() * 0.3);
      ctx.lineWidth = 2 + rnd() * 3.4;
      ctx.beginPath();
      ctx.moveTo(x, topAt(x) + thickness * 0.55);
      ctx.lineTo(x + (rnd() - 0.5) * 7, topAt(x) + thickness * 0.55 + len);
      ctx.stroke();
    }
  });
  ctx.restore();
}

/** Falling snow: seeded flakes, a few large enough to sparkle. */
export function paintSnowfall(ctx, seed, count, alpha) {
  const rnd = seededRandom(seed);
  ctx.save();
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < count; i++) {
    const x = rnd() * PANEL_W;
    const y = rnd() * PANEL_H;
    const r = 0.9 + rnd() * 2.5;
    ctx.globalAlpha = alpha * (0.35 + rnd() * 0.65);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    if (r > 2.9) {
      ctx.globalAlpha = alpha * 0.5;
      ctx.fillRect(x - r * 2.6, y - 0.7, r * 5.2, 1.4);
      ctx.fillRect(x - 0.7, y - r * 2.6, 1.4, r * 5.2);
    }
  }
  ctx.restore();
}

/** A row of icicles hanging from an eave, seeded lengths. */
export function paintIcicles(ctx, seed, x, y, w, count, maxLen) {
  const rnd = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const ix = x + (i / Math.max(1, count - 1)) * w + (rnd() - 0.5) * 7;
    const len = maxLen * (0.42 + rnd() * 0.58);
    const half = 3.4 + rnd() * 3.2;
    const g = ctx.createLinearGradient(ix, y, ix, y + len);
    g.addColorStop(0, 'rgba(226,244,255,0.95)');
    g.addColorStop(1, 'rgba(150,205,240,0.55)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ix - half, y);
    ctx.lineTo(ix + half, y);
    ctx.lineTo(ix + (rnd() - 0.5) * 3, y + len);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(ix - half * 0.4, y + 2); ctx.lineTo(ix, y + len * 0.8); ctx.stroke();
  }
}

/**
 * A snow-laden pine: dark teal tiers, each carrying a white cap along
 * its upper edge so the tree reads bright against a pale sky.
 */
export function paintPineTreeSnowy(ctx, x, baseY, h, bodyColor) {
  ctx.fillStyle = '#4a3421';
  ctx.fillRect(x - h * 0.028, baseY - h * 0.14, h * 0.056, h * 0.14);
  const tiers = 4;
  for (let t = 0; t < tiers; t++) {
    const tierBase = baseY - h * 0.08 - t * h * 0.21;
    const tierTop = tierBase - h * 0.34;
    const half = h * (0.30 - t * 0.055);
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.moveTo(x, tierTop);
    ctx.lineTo(x + half, tierBase);
    ctx.quadraticCurveTo(x, tierBase - h * 0.045, x - half, tierBase);
    ctx.closePath(); ctx.fill();
    // snow resting on the tier's shoulders
    ctx.strokeStyle = 'rgba(244,250,255,0.92)';
    ctx.lineWidth = Math.max(2.4, h * 0.028);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - half * 0.82, tierBase - h * 0.055);
    ctx.quadraticCurveTo(x - half * 0.3, tierTop + h * 0.13, x, tierTop + h * 0.045);
    ctx.quadraticCurveTo(x + half * 0.3, tierTop + h * 0.13, x + half * 0.82, tierBase - h * 0.055);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(x, baseY - h * 0.99, h * 0.035, 0, Math.PI * 2); ctx.fill();
}

/**
 * Rolling snow ground: pale mounds with blue shadow hollows and seeded
 * sparkles, so a bright floor still has texture at thumbnail size.
 */
export function paintSnowDrift(ctx, seed, baseY, color, shadowColor) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-10, PANEL_H + 10);
  ctx.lineTo(-10, baseY + 14);
  for (let x = -10; x <= PANEL_W + 10; x += 62) {
    ctx.quadraticCurveTo(x + 31, baseY - 8 - rnd() * 17, x + 62, baseY + 10 + rnd() * 9);
  }
  ctx.lineTo(PANEL_W + 10, PANEL_H + 10);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = shadowColor;
  for (let i = 0; i < 15; i++) {
    const x = rnd() * PANEL_W;
    const y = baseY + 26 + rnd() * (PANEL_H - baseY - 40);
    ctx.beginPath();
    ctx.ellipse(x, y, 26 + rnd() * 52, 5 + rnd() * 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 90; i++) {
    ctx.save();
    ctx.globalAlpha = 0.35 + rnd() * 0.6;
    ctx.beginPath();
    ctx.arc(rnd() * PANEL_W, baseY + 8 + rnd() * (PANEL_H - baseY - 14), 1 + rnd() * 1.7, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

/** Snowbanks crowding the bottom corners — bright foreground framing. */
export function paintSnowBankForeground(ctx, seed) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = 'rgba(238,247,255,0.96)';
  for (const side of [0, 1]) {
    const cx = side === 0 ? -34 : PANEL_W + 34;
    for (let i = 0; i < 5; i++) {
      const x = cx + (side === 0 ? 1 : -1) * i * 30 + (rnd() - 0.5) * 14;
      const y = PANEL_H + 16 - i * 7 - rnd() * 10;
      ctx.beginPath();
      ctx.ellipse(x, y, 74 - i * 9, 40 - i * 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.fillStyle = 'rgba(168,205,238,0.5)';
  for (let i = 0; i < 8; i++) {
    const left = i % 2 === 0;
    ctx.beginPath();
    ctx.ellipse(left ? 18 + rnd() * 90 : PANEL_W - 18 - rnd() * 90,
      PANEL_H - 8 - rnd() * 26, 22 + rnd() * 26, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
}

/** Frost ferns creeping in from a window pane's corners. */
export function paintFrostedGlassCorners(ctx, x, y, w, h, alpha) {
  ctx.save();
  ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
  for (const [cx, cy] of [[x, y], [x + w, y], [x, y + h], [x + w, y + h]]) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.52);
    g.addColorStop(0, `rgba(240,250,255,${alpha})`);
    g.addColorStop(1, 'rgba(240,250,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
  }
  ctx.strokeStyle = `rgba(255,255,255,${Math.min(1, alpha + 0.25)})`;
  ctx.lineWidth = 1.5;
  const rnd = seededRandom(Math.floor(x * 3 + y * 7));
  for (const [cx, cy, dx, dy] of [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]]) {
    for (let i = 0; i < 5; i++) {
      const len = (0.2 + rnd() * 0.3) * w;
      const spread = (rnd() - 0.5) * 0.9;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + dx * len * Math.cos(spread), cy + dy * len * Math.sin(Math.abs(spread) + 0.35));
      ctx.stroke();
    }
  }
  ctx.restore();
}

/** A strapped travelling suitcase with stickers and a snow cap. */
export function paintSuitcase(ctx, x, y, w, h, color, angle, snowy) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.fillStyle = color;
  roundedRectPath(ctx, -w / 2, -h / 2, w, h, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  ctx.fillRect(-w / 2 + 3, -h / 2 + 3, w - 6, 5);
  ctx.fillStyle = 'rgba(30,20,14,0.75)';
  for (const dx of [-w * 0.3, w * 0.3]) ctx.fillRect(dx - 3.4, -h / 2, 6.8, h);
  ctx.strokeStyle = 'rgba(30,20,14,0.85)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-13, -h / 2);
  ctx.quadraticCurveTo(0, -h / 2 - 15, 13, -h / 2);
  ctx.stroke();
  ctx.fillStyle = '#f2e2b8';
  ctx.save();
  ctx.translate(-w * 0.13, h * 0.08);
  ctx.rotate(-0.16);
  ctx.fillRect(-11, -7, 22, 14);
  ctx.fillStyle = '#b03a2e';
  ctx.fillRect(-11, -7, 22, 4);
  ctx.restore();
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath(); ctx.arc(w * 0.14, -h * 0.16, 6.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#2c4a6e';
  ctx.font = 'bold 8px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', w * 0.14, -h * 0.16 + 3);
  if (snowy) {
    ctx.fillStyle = 'rgba(246,251,255,0.95)';
    ctx.beginPath();
    ctx.ellipse(0, -h / 2 - 1, w * 0.46, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

/** A snow-capped platform lamp: iron post, warm glass, brass finial. */
export function paintPlatformLamp(ctx, x, baseY, h, lit) {
  ctx.fillStyle = '#22344a';
  ctx.beginPath();
  ctx.moveTo(x - 13, baseY); ctx.lineTo(x - 6, baseY - 16);
  ctx.lineTo(x + 6, baseY - 16); ctx.lineTo(x + 13, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 3.4, baseY - h + 34, 6.8, h - 46);
  ctx.fillRect(x - 9, baseY - h + 58, 18, 6);
  const ly = baseY - h + 16;
  if (lit) radialGlow(ctx, x, ly, 66, '#ffb84d', 0.65);
  ctx.fillStyle = lit ? '#ffd98a' : '#8aa4ba';
  ctx.beginPath();
  ctx.moveTo(x - 14, ly + 18); ctx.lineTo(x - 10, ly - 14);
  ctx.lineTo(x + 10, ly - 14); ctx.lineTo(x + 14, ly + 18);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#22344a';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, ly - 14); ctx.lineTo(x, ly + 18); ctx.stroke();
  ctx.fillStyle = '#22344a';
  ctx.beginPath();
  ctx.moveTo(x - 19, ly - 13); ctx.lineTo(x, ly - 30); ctx.lineTo(x + 19, ly - 13);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath();
  ctx.moveTo(x - 15, ly - 17); ctx.quadraticCurveTo(x, ly - 33, x + 15, ly - 17);
  ctx.quadraticCurveTo(x, ly - 22, x - 15, ly - 17);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.arc(x, ly - 33, 4, 0, Math.PI * 2); ctx.fill();
}
