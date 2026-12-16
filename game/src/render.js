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

export function paintGrainAndVignette(ctx, seed) {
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
  g.addColorStop(1, 'rgba(8,6,18,0.42)');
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
