// scenes-ember.js — World VI: The Ember Forge. Beneath the mountain the
// Clockmaker keeps a second workshop, where gears are cast in magma and
// a dragon sleeps on the spare parts. Red-orange firelight, basalt black,
// gold hoard-glow: 12 to 14 differences, the hottest hunt in the Atlas.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintGear, paintClockFace,
  paintHangingLantern, paintOwl, paintGrainAndVignette, paintDustMotesInLight,
  paintEmberParticles, paintLavaFlow, paintBasaltColumns,
  paintForegroundFraming, paintSleepingDragon, roundedRectPath, seededRandom,
} from './render.js';

const CLOCK_PALETTE = {
  rim: '#7a3a1e', face: '#f7e3c0', tick: '#5e2c14', hands: '#3a1c0c', glow: '#ffb84d',
};

function paintForgeAnvil(ctx, x, y, scale, hammerPresent, bladeGlow) {
  // stump
  ctx.fillStyle = '#4a2c18';
  ctx.beginPath();
  ctx.moveTo(x - 34 * scale, y);
  ctx.lineTo(x - 28 * scale, y - 44 * scale);
  ctx.lineTo(x + 28 * scale, y - 44 * scale);
  ctx.lineTo(x + 34 * scale, y);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.4)';
  ctx.lineWidth = 2;
  for (const dx of [-16, 0, 16]) {
    ctx.beginPath(); ctx.moveTo(x + dx * scale, y - 42 * scale); ctx.lineTo(x + dx * 1.2 * scale, y - 2); ctx.stroke();
  }
  // anvil body with horn
  const steel = ctx.createLinearGradient(x, y - 86 * scale, x, y - 44 * scale);
  steel.addColorStop(0, '#8a93a8');
  steel.addColorStop(0.5, '#565e74');
  steel.addColorStop(1, '#343a4c');
  ctx.fillStyle = steel;
  ctx.beginPath();
  ctx.moveTo(x - 58 * scale, y - 78 * scale);
  ctx.lineTo(x + 30 * scale, y - 78 * scale);
  ctx.lineTo(x + 74 * scale, y - 64 * scale);
  ctx.lineTo(x + 30 * scale, y - 56 * scale);
  ctx.lineTo(x + 16 * scale, y - 56 * scale);
  ctx.lineTo(x + 22 * scale, y - 44 * scale);
  ctx.lineTo(x - 22 * scale, y - 44 * scale);
  ctx.lineTo(x - 16 * scale, y - 56 * scale);
  ctx.lineTo(x - 46 * scale, y - 56 * scale);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,235,210,0.5)';
  ctx.fillRect(x - 58 * scale, y - 78 * scale, 88 * scale, 4 * scale);
  // glowing blade blank on the face
  if (bladeGlow) radialGlow(ctx, x - 8 * scale, y - 84 * scale, 66 * scale, '#ff8a3d', 0.8);
  ctx.fillStyle = bladeGlow ? '#ffd98a' : '#9aa2b8';
  ctx.save();
  ctx.translate(x - 8 * scale, y - 82 * scale);
  ctx.rotate(-0.06);
  ctx.fillRect(-52 * scale, -4 * scale, 104 * scale, 8 * scale);
  ctx.beginPath();
  ctx.moveTo(52 * scale, -4 * scale);
  ctx.lineTo(72 * scale, 0);
  ctx.lineTo(52 * scale, 4 * scale);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  if (hammerPresent) {
    ctx.save();
    ctx.translate(x + 38 * scale, y - 96 * scale);
    ctx.rotate(0.7);
    ctx.fillStyle = '#6e4520';
    ctx.fillRect(-4 * scale, -6 * scale, 8 * scale, 74 * scale);
    ctx.fillStyle = '#454c60';
    roundedRectPath(ctx, -26 * scale, -30 * scale, 52 * scale, 26 * scale, 5 * scale); ctx.fill();
    ctx.fillStyle = 'rgba(255,235,210,0.45)';
    ctx.fillRect(-26 * scale, -30 * scale, 52 * scale, 5 * scale);
    ctx.restore();
  }
}

function paintBellows(ctx, x, y, scale, flameColor) {
  // stone hearth mouth
  ctx.fillStyle = '#3a2620';
  ctx.beginPath();
  ctx.moveTo(x - 62 * scale, y);
  ctx.lineTo(x - 62 * scale, y - 66 * scale);
  ctx.arc(x, y - 66 * scale, 62 * scale, Math.PI, 0);
  ctx.lineTo(x + 62 * scale, y);
  ctx.closePath(); ctx.fill();
  const mouth = ctx.createRadialGradient(x, y - 30 * scale, 4, x, y - 34 * scale, 58 * scale);
  mouth.addColorStop(0, '#ffe9a8');
  mouth.addColorStop(0.45, flameColor);
  mouth.addColorStop(1, '#571c08');
  ctx.fillStyle = mouth;
  ctx.beginPath();
  ctx.moveTo(x - 44 * scale, y);
  ctx.lineTo(x - 44 * scale, y - 58 * scale);
  ctx.arc(x, y - 58 * scale, 44 * scale, Math.PI, 0);
  ctx.lineTo(x + 44 * scale, y);
  ctx.closePath(); ctx.fill();
  // flame tongues
  ctx.fillStyle = 'rgba(255,240,200,0.9)';
  const rnd = seededRandom(4242);
  for (let i = 0; i < 7; i++) {
    const fx = x + (rnd() - 0.5) * 62 * scale;
    const fh = (34 + rnd() * 40) * scale;
    ctx.beginPath();
    ctx.moveTo(fx - 8 * scale, y - 4 * scale);
    ctx.quadraticCurveTo(fx, y - fh, fx + 8 * scale, y - 4 * scale);
    ctx.closePath(); ctx.fill();
  }
  // bellows boards + handles, angled in from the left
  ctx.save();
  ctx.translate(x - 96 * scale, y - 58 * scale);
  ctx.rotate(0.32);
  ctx.fillStyle = '#8a5a30';
  ctx.beginPath(); ctx.ellipse(0, 0, 52 * scale, 26 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#a86a38';
  ctx.beginPath(); ctx.ellipse(0, -7 * scale, 48 * scale, 22 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5e3a1c';
  ctx.lineWidth = 3 * scale;
  ctx.beginPath(); ctx.ellipse(0, -3 * scale, 50 * scale, 24 * scale, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#6e4520';
  ctx.fillRect(-96 * scale, -5 * scale, 48 * scale, 9 * scale);
  ctx.restore();
  ctx.fillStyle = '#454c60';
  ctx.beginPath();
  ctx.moveTo(x - 58 * scale, y - 66 * scale);
  ctx.lineTo(x - 30 * scale, y - 52 * scale);
  ctx.lineTo(x - 30 * scale, y - 40 * scale);
  ctx.lineTo(x - 58 * scale, y - 44 * scale);
  ctx.closePath(); ctx.fill();
}

function paintSwordRack(ctx, x, y, scale, swordCount, gemColor) {
  ctx.fillStyle = '#4a2c18';
  ctx.fillRect(x - 76 * scale, y - 8 * scale, 152 * scale, 12 * scale);
  ctx.fillRect(x - 76 * scale, y - 96 * scale, 152 * scale, 10 * scale);
  ctx.fillRect(x - 76 * scale, y - 96 * scale, 10 * scale, 100 * scale);
  ctx.fillRect(x + 66 * scale, y - 96 * scale, 10 * scale, 100 * scale);
  for (let i = 0; i < swordCount; i++) {
    const sx = x + (i - (swordCount - 1) / 2) * 38 * scale;
    const blade = ctx.createLinearGradient(sx, y - 92 * scale, sx, y - 30 * scale);
    blade.addColorStop(0, '#d8deea');
    blade.addColorStop(1, '#7a8299');
    ctx.fillStyle = blade;
    ctx.beginPath();
    ctx.moveTo(sx - 5 * scale, y - 34 * scale);
    ctx.lineTo(sx, y - 98 * scale);
    ctx.lineTo(sx + 5 * scale, y - 34 * scale);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a24d';
    ctx.fillRect(sx - 14 * scale, y - 34 * scale, 28 * scale, 6 * scale);
    ctx.fillStyle = '#5e3a1c';
    ctx.fillRect(sx - 4 * scale, y - 28 * scale, 8 * scale, 20 * scale);
    ctx.fillStyle = gemColor;
    ctx.beginPath(); ctx.arc(sx, y - 4 * scale, 6 * scale, 0, Math.PI * 2); ctx.fill();
  }
}

function paintHangingChain(ctx, x, topY, length, load) {
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x, topY); ctx.lineTo(x, topY + length); ctx.stroke();
  ctx.strokeStyle = '#565e74';
  ctx.lineWidth = 2;
  for (let ly = topY + 6; ly < topY + length; ly += 13) {
    ctx.beginPath(); ctx.ellipse(x, ly, 5, 7, 0, 0, Math.PI * 2); ctx.stroke();
  }
  const hookY = topY + length;
  ctx.strokeStyle = '#454c60';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x + 8, hookY + 12, 11, Math.PI * 0.9, Math.PI * 2.15);
  ctx.stroke();
  if (load === 'ingot') {
    ctx.fillStyle = '#e8b84d';
    ctx.beginPath();
    ctx.moveTo(x - 30, hookY + 44);
    ctx.lineTo(x - 20, hookY + 20);
    ctx.lineTo(x + 20, hookY + 20);
    ctx.lineTo(x + 30, hookY + 44);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,245,210,0.75)';
    ctx.fillRect(x - 20, hookY + 20, 40, 5);
    radialGlow(ctx, x, hookY + 32, 54, '#ffd98a', 0.4);
  } else if (load === 'gear') {
    paintGear(ctx, x, hookY + 34, 30, 10, '#a87f36', '#3a1c0c', 0.4);
  }
}

function paintGemCluster(ctx, x, y, scale, mainColor, sideColor) {
  const shards = [
    [0, 0, 26, 74, mainColor], [-30, 6, 18, 48, sideColor],
    [30, 8, 16, 42, sideColor], [-14, 10, 13, 34, mainColor],
    [16, 12, 12, 30, mainColor],
  ];
  for (const [dx, dy, w, h, color] of shards) {
    radialGlow(ctx, x + dx * scale, y + (dy - h / 2) * scale, h * scale * 0.9, color, 0.4);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x + (dx - w / 2) * scale, y + dy * scale);
    ctx.lineTo(x + dx * scale, y + (dy - h) * scale);
    ctx.lineTo(x + (dx + w / 2) * scale, y + dy * scale);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.5)';
    ctx.beginPath();
    ctx.moveTo(x + dx * scale, y + (dy - h) * scale);
    ctx.lineTo(x + (dx + w / 2) * scale, y + dy * scale);
    ctx.lineTo(x + dx * scale, y + dy * scale);
    ctx.closePath(); ctx.fill();
  }
}

function paintHeartCrystal(ctx, x, y, scale, coreColor, clockHands) {
  radialGlow(ctx, x, y, 190 * scale, coreColor, 0.55);
  radialGlow(ctx, x, y, 110 * scale, '#ffd98a', 0.5);
  const facets = [
    [[0, -118], [52, -52], [34, 78], [0, 118], [-34, 78], [-52, -52]],
  ];
  for (const facet of facets) {
    const g = ctx.createLinearGradient(x, y - 118 * scale, x, y + 118 * scale);
    g.addColorStop(0, '#ffe9c9');
    g.addColorStop(0.4, coreColor);
    g.addColorStop(1, '#7a1c10');
    ctx.fillStyle = g;
    ctx.beginPath();
    facet.forEach(([dx, dy], i) => {
      if (i === 0) ctx.moveTo(x + dx * scale, y + dy * scale);
      else ctx.lineTo(x + dx * scale, y + dy * scale);
    });
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = 'rgba(255,240,215,0.75)';
  ctx.lineWidth = 2.4;
  for (const [dx, dy] of [[0, -118], [52, -52], [34, 78], [-34, 78], [-52, -52]]) {
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + dx * scale, y + dy * scale); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  ctx.beginPath();
  ctx.moveTo(x, y - 118 * scale);
  ctx.lineTo(x - 52 * scale, y - 52 * scale);
  ctx.lineTo(x, y);
  ctx.closePath(); ctx.fill();
  // the first clock, beating inside the heart
  paintClockFace(ctx, x, y, 44 * scale, clockHands[0], clockHands[1], {
    rim: '#8a4a1e', face: '#fff3d8', tick: '#7a2c10', hands: '#571c08', glow: '#ffd98a',
  });
}

function paintPhoenix(ctx, x, y, scale, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  radialGlow(ctx, 0, 0, 84, '#ff8a3d', 0.6);
  for (const side of [-1, 1]) {
    for (let feather = 0; feather < 4; feather++) {
      ctx.fillStyle = ['#c23b12', '#e85a2e', '#ff7a3d', '#ffb84d'][feather];
      ctx.beginPath();
      ctx.moveTo(0, -6);
      ctx.quadraticCurveTo(
        side * (40 + feather * 12), -52 - feather * 10,
        side * (80 + feather * 10), -26 + feather * 15);
      ctx.quadraticCurveTo(side * 38, 4 + feather * 5, 0, 8);
      ctx.closePath(); ctx.fill();
    }
  }
  const body = ctx.createLinearGradient(0, -26, 0, 40);
  body.addColorStop(0, '#ffd98a');
  body.addColorStop(1, '#e85a2e');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, 2, 15, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(7, -30, 11, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.moveTo(16, -32); ctx.lineTo(30, -27); ctx.lineTo(16, -23);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#ff7a3d';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 6, 26);
    ctx.quadraticCurveTo(i * 14, 52, i * 20, 76 - Math.abs(i) * 9);
    ctx.stroke();
  }
  ctx.fillStyle = '#2a1206';
  ctx.beginPath(); ctx.arc(10, -32, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintHoardPile(ctx, seed, cx, baseY, width, height) {
  const mound = ctx.createLinearGradient(0, baseY - height, 0, baseY);
  mound.addColorStop(0, '#f2c94d');
  mound.addColorStop(1, '#9a6a1e');
  ctx.fillStyle = mound;
  ctx.beginPath();
  ctx.moveTo(cx - width / 2, baseY);
  ctx.quadraticCurveTo(cx, baseY - height * 2.1, cx + width / 2, baseY);
  ctx.closePath(); ctx.fill();
  const rnd = seededRandom(seed);
  for (let i = 0; i < 130; i++) {
    const t = rnd();
    const px = cx + (rnd() - 0.5) * width * (1 - t * 0.55);
    const py = baseY - t * height - rnd() * 8;
    ctx.fillStyle = ['#ffd98a', '#e8b84d', '#c9922e', '#fff0c0'][Math.floor(rnd() * 4)];
    ctx.beginPath(); ctx.ellipse(px, py, 7 + rnd() * 5, 3.4 + rnd() * 2, (rnd() - 0.5) * 0.7, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 14; i++) {
    const px = cx + (rnd() - 0.5) * width * 0.8;
    const py = baseY - rnd() * height * 0.8;
    ctx.fillStyle = ['#e84d6a', '#4dd9c2', '#7a9ae8', '#b86ae8'][Math.floor(rnd() * 4)];
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rnd() * Math.PI);
    ctx.fillRect(-4.4, -4.4, 8.8, 8.8);
    ctx.restore();
  }
}

function paintBanner(ctx, x, y, w, h, clothColor, emblem) {
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(x - w / 2 - 8, y - 8, w + 16, 8);
  ctx.fillStyle = clothColor;
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.lineTo(x + w / 2, y);
  ctx.lineTo(x + w / 2, y + h);
  ctx.lineTo(x, y + h - 26);
  ctx.lineTo(x - w / 2, y + h);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,160,0.7)';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  if (emblem === 'gear') {
    paintGear(ctx, x, y + h * 0.42, w * 0.3, 9, '#ffd98a', clothColor, 0.3);
  } else if (emblem === 'flame') {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.16);
    ctx.quadraticCurveTo(x + w * 0.26, y + h * 0.42, x + w * 0.13, y + h * 0.6);
    ctx.quadraticCurveTo(x, y + h * 0.72, x - w * 0.13, y + h * 0.6);
    ctx.quadraticCurveTo(x - w * 0.26, y + h * 0.42, x, y + h * 0.16);
    ctx.closePath(); ctx.fill();
  }
}

function paintWallTorch(ctx, x, y, lit) {
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 44); ctx.lineTo(x, y); ctx.stroke();
  ctx.fillStyle = '#565e74';
  ctx.beginPath();
  ctx.moveTo(x - 13, y); ctx.lineTo(x + 13, y); ctx.lineTo(x + 7, y - 16); ctx.lineTo(x - 7, y - 16);
  ctx.closePath(); ctx.fill();
  if (lit) {
    radialGlow(ctx, x, y - 34, 72, '#ff9a3d', 0.7);
    for (const [w, h, color] of [[15, 42, '#e85a2e'], [10, 32, '#ffb84d'], [5.5, 20, '#ffe9a8']]) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(x, y - 14 - h);
      ctx.quadraticCurveTo(x + w, y - 24, x + w * 0.5, y - 13);
      ctx.quadraticCurveTo(x, y - 8, x - w * 0.5, y - 13);
      ctx.quadraticCurveTo(x - w, y - 24, x, y - 14 - h);
      ctx.closePath(); ctx.fill();
    }
  } else {
    ctx.strokeStyle = 'rgba(220,210,200,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, y - 16);
    ctx.quadraticCurveTo(x + 10, y - 34, x + 2, y - 50);
    ctx.stroke();
  }
}

function paintEggNest(ctx, x, y, scale, eggColor) {
  ctx.fillStyle = '#5e3a1c';
  ctx.beginPath(); ctx.ellipse(x, y, 52 * scale, 20 * scale, 0, 0, Math.PI); ctx.fill();
  ctx.strokeStyle = '#8a5a30';
  ctx.lineWidth = 4 * scale;
  const rnd = seededRandom(919);
  for (let i = 0; i < 12; i++) {
    const a = rnd() * Math.PI;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * 34 * scale, y - 4 * scale, (14 + rnd() * 16) * scale, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
  }
  for (const [dx, dy, s] of [[-24, -16, 0.82], [0, -26, 1], [25, -15, 0.78]]) {
    const g = ctx.createRadialGradient(
      x + (dx - 7) * scale, y + (dy - 12) * scale, 3, x + dx * scale, y + dy * scale, 30 * scale);
    g.addColorStop(0, '#fff3e0');
    g.addColorStop(0.5, eggColor);
    g.addColorStop(1, '#7a2c14');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x + dx * scale, y + dy * scale, 19 * s * scale, 26 * s * scale, dx * 0.008, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(90,30,10,0.5)';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(x + (dx + (rnd() - 0.5) * 24) * scale, y + (dy + (rnd() - 0.5) * 30) * scale, 2.6 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export const emberScenes = [
  {
    id: 'magma-clockworks',
    world: 'The Ember Forge',
    title: 'The Magma Clockworks',
    seed: 6601,
    diffs: [
      { id: 'forge-clock-hands', x: 280, y: 104, r: 54, label: 'the forge clock shows a different hour' },
      { id: 'great-gear-turned', x: 92, y: 120, r: 48, label: 'the great wall gear has turned' },
      { id: 'hammer-gone', x: 318, y: 322, r: 46, label: 'the hammer has left the anvil' },
      { id: 'blade-cooled', x: 272, y: 336, r: 44, label: 'the blade blank has cooled grey' },
      { id: 'hearth-flame-hue', x: 118, y: 344, r: 48, label: 'the hearth flame burns blue' },
      { id: 'ingot-gone', x: 462, y: 150, r: 44, label: 'the gold ingot has been lowered away' },
      { id: 'lantern-dark', x: 508, y: 268, r: 40, label: 'the hanging lantern goes dark' },
      { id: 'sword-count', x: 452, y: 356, r: 46, label: 'a sword is missing from the rack' },
      { id: 'forge-cat-gone', x: 168, y: 438, r: 40, label: 'the forge cat has wandered off' },
      { id: 'banner-emblem', x: 392, y: 92, r: 42, label: 'the banner trades its gear for a flame' },
      { id: 'quench-steam', x: 66, y: 268, r: 40, label: 'the quench barrel stops steaming' },
      { id: 'plaque-hue', x: 168, y: 210, r: 38, label: 'the brass plaque turns green' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#3a1408'], [0.5, '#571f0c'], [1, '#2a0e06'],
      ]);
      paintBasaltColumns(ctx, 6602, 470, 'rgba(30,16,14,0.85)', 9);
      radialGlow(ctx, 280, 430, 340, '#ff7a2e', 0.4);
      paintDustMotesInLight(ctx, 6601, 280, 220, 260, 190, 60, '#ffcf9a');
      // the great wall gear and its smaller partner
      paintGear(ctx, 92, 120, 56, 12, '#8a5a30', '#3a1c0c', v.has('great-gear-turned') ? 0.9 : 0.25);
      paintGear(ctx, 176, 66, 30, 10, '#a87f36', '#3a1c0c', -0.5);
      // forge clock above the anvil
      paintClockFace(ctx, 280, 104, 58, v.has('forge-clock-hands') ? 2.4 : -1.1,
        v.has('forge-clock-hands') ? -0.4 : 1.9, CLOCK_PALETTE);
      paintBanner(ctx, 392, 34, 64, 116, '#7a1c14', v.has('banner-emblem') ? 'flame' : 'gear');
      paintHangingChain(ctx, 462, 0, 96, v.has('ingot-gone') ? null : 'ingot');
      paintHangingChain(ctx, 520, 0, 150, 'gear');
      // brass plaque with rivets
      ctx.fillStyle = v.has('plaque-hue') ? '#3f7a5e' : '#c9a24d';
      roundedRectPath(ctx, 128, 188, 80, 44, 7); ctx.fill();
      ctx.strokeStyle = 'rgba(60,32,10,0.8)';
      ctx.lineWidth = 2.4;
      roundedRectPath(ctx, 134, 194, 68, 32, 5); ctx.stroke();
      ctx.fillStyle = 'rgba(60,32,10,0.85)';
      for (const [dx, dy] of [[138, 198], [198, 198], [138, 222], [198, 222]]) {
        ctx.beginPath(); ctx.arc(dx, dy, 3.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('EST. 1', 168, 216);
      // quench barrel steaming beside the hearth
      ctx.fillStyle = '#5e3a1c';
      ctx.beginPath();
      ctx.moveTo(34, 300); ctx.lineTo(98, 300); ctx.lineTo(90, 372); ctx.lineTo(42, 372);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3a5a7a';
      ctx.beginPath(); ctx.ellipse(66, 300, 32, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2c2c34';
      ctx.lineWidth = 4;
      for (const by of [318, 352]) {
        ctx.beginPath(); ctx.moveTo(37, by); ctx.lineTo(95, by); ctx.stroke();
      }
      if (!v.has('quench-steam')) {
        ctx.strokeStyle = 'rgba(240,235,230,0.65)';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        for (const dx of [-14, 2, 16]) {
          ctx.beginPath();
          ctx.moveTo(66 + dx, 292);
          ctx.quadraticCurveTo(66 + dx + 12, 268, 66 + dx, 244);
          ctx.quadraticCurveTo(66 + dx - 10, 226, 66 + dx + 4, 210);
          ctx.stroke();
        }
      }
      // hearth with bellows, anvil at centre, sword rack right
      paintBellows(ctx, 118, 420, 1.06, v.has('hearth-flame-hue') ? '#4d8ae8' : '#ff7a2e');
      paintForgeAnvil(ctx, 280, 428, 1.14, !v.has('hammer-gone'), !v.has('blade-cooled'));
      paintSwordRack(ctx, 452, 428, 1.02, v.has('sword-count') ? 2 : 3, '#e84d6a');
      paintHangingLantern(ctx, 508, 268, 190, '#ffb84d', !v.has('lantern-dark'));
      // forge cat asleep on the warm stones
      if (!v.has('forge-cat-gone')) {
        ctx.fillStyle = '#2c1a12';
        ctx.beginPath(); ctx.ellipse(168, 442, 34, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(196, 434, 14, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(186, 424); ctx.lineTo(188, 410); ctx.lineTo(196, 420);
        ctx.moveTo(198, 421); ctx.lineTo(206, 410); ctx.lineTo(208, 424);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#2c1a12';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(136, 446);
        ctx.quadraticCurveTo(112, 440, 118, 422);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(255,200,160,0.8)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(192, 434, 4.4, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
        ctx.beginPath(); ctx.arc(202, 434, 4.4, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
      }
      paintLavaFlow(ctx, 6603, 440, 30);
      paintEmberParticles(ctx, 6604, 110, 462);
      paintForegroundFraming(ctx, 6605, 'rgba(16,6,4,0.92)', 30);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'dragons-anvil',
    world: 'The Ember Forge',
    title: "The Dragon's Anvil",
    seed: 6701,
    diffs: [
      { id: 'dragon-eye-open', x: 368, y: 288, r: 46, label: 'the dragon opens one golden eye' },
      { id: 'hoard-crown-gone', x: 150, y: 356, r: 42, label: 'the crown has slipped off the hoard' },
      { id: 'goblet-hue', x: 452, y: 392, r: 38, label: 'the goblet turns silver' },
      { id: 'egg-hue', x: 84, y: 428, r: 42, label: 'the dragon eggs turn teal' },
      { id: 'torch-dark', x: 66, y: 150, r: 42, label: 'the left torch goes out' },
      { id: 'banner-hue', x: 280, y: 96, r: 44, label: 'the great banner turns violet' },
      { id: 'shield-emblem', x: 486, y: 210, r: 42, label: 'the shield trades its flame for a gear' },
      { id: 'chest-lid-shut', x: 452, y: 300, r: 44, label: 'the treasure chest lid falls shut' },
      { id: 'key-gone', x: 150, y: 150, r: 38, label: 'the brass key has been taken' },
      { id: 'potion-hue', x: 392, y: 428, r: 36, label: 'the potion turns green' },
      { id: 'anvil-hammer-gone', x: 196, y: 262, r: 42, label: 'the small hammer leaves the anvil' },
      { id: 'owl-awake', x: 486, y: 84, r: 38, label: 'the forge owl wakes up' },
      { id: 'gem-cluster-hue', x: 84, y: 300, r: 42, label: 'the crystal cluster turns violet' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#2e1008'], [0.55, '#4a1a0c'], [1, '#200a05'],
      ]);
      paintBasaltColumns(ctx, 6702, 470, 'rgba(24,12,10,0.9)', 8);
      radialGlow(ctx, 300, 400, 330, '#ff7a2e', 0.42);
      paintDustMotesInLight(ctx, 6701, 280, 210, 260, 190, 55, '#ffcf9a');
      paintBanner(ctx, 280, 26, 92, 140, v.has('banner-hue') ? '#5e2a7a' : '#8a1f14', 'flame');
      paintWallTorch(ctx, 66, 150, !v.has('torch-dark'));
      paintWallTorch(ctx, 494, 150, true);
      paintOwl(ctx, 486, 84, 0.95, '#6e4a2e', v.has('owl-awake'));
      // brass key on its peg
      if (!v.has('key-gone')) {
        ctx.strokeStyle = '#e8b84d';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(150, 132, 15, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, 147); ctx.lineTo(150, 196); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, 178); ctx.lineTo(168, 178); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(150, 194); ctx.lineTo(164, 194); ctx.stroke();
        radialGlow(ctx, 150, 160, 52, '#ffd98a', 0.4);
      }
      ctx.fillStyle = '#3a2412';
      ctx.beginPath(); ctx.arc(150, 118, 6, 0, Math.PI * 2); ctx.fill();
      // shield on the wall
      ctx.save();
      ctx.translate(486, 210);
      const shieldGrad = ctx.createLinearGradient(0, -52, 0, 62);
      shieldGrad.addColorStop(0, '#8a93a8');
      shieldGrad.addColorStop(1, '#454c60');
      ctx.fillStyle = shieldGrad;
      ctx.beginPath();
      ctx.moveTo(-40, -50);
      ctx.lineTo(40, -50);
      ctx.quadraticCurveTo(40, 26, 0, 62);
      ctx.quadraticCurveTo(-40, 26, -40, -50);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#c9a24d';
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
      if (v.has('shield-emblem')) {
        paintGear(ctx, 486, 206, 24, 9, '#ffd98a', '#454c60', 0.3);
      } else {
        ctx.fillStyle = '#ff8a3d';
        ctx.beginPath();
        ctx.moveTo(486, 168);
        ctx.quadraticCurveTo(510, 198, 498, 222);
        ctx.quadraticCurveTo(486, 238, 474, 222);
        ctx.quadraticCurveTo(462, 198, 486, 168);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath();
        ctx.moveTo(486, 192);
        ctx.quadraticCurveTo(498, 210, 486, 226);
        ctx.quadraticCurveTo(474, 210, 486, 192);
        ctx.closePath(); ctx.fill();
      }
      // crystal cluster left, small anvil, hoard and dragon centre
      paintGemCluster(ctx, 84, 330, 0.95, v.has('gem-cluster-hue') ? '#b86ae8' : '#ff8a4d', '#e85a6a');
      paintForgeAnvil(ctx, 196, 300, 0.72, !v.has('anvil-hammer-gone'), true);
      paintHoardPile(ctx, 6703, 300, 452, 430, 96);
      if (!v.has('hoard-crown-gone')) {
        ctx.save();
        ctx.translate(150, 356);
        ctx.rotate(-0.24);
        ctx.fillStyle = '#f2c94d';
        ctx.beginPath();
        ctx.moveTo(-30, 16);
        ctx.lineTo(-30, -14); ctx.lineTo(-15, 2); ctx.lineTo(0, -22);
        ctx.lineTo(15, 2); ctx.lineTo(30, -14); ctx.lineTo(30, 16);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e84d6a';
        ctx.beginPath(); ctx.arc(0, 6, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4dd9c2';
        ctx.beginPath(); ctx.arc(-18, 8, 4.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(18, 8, 4.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      paintSleepingDragon(ctx, 296, 318, 1.06, '#b04424', '#f2d9a0', v.has('dragon-eye-open'));
      // treasure chest right of the dragon
      ctx.fillStyle = '#5d3c20';
      roundedRectPath(ctx, 404, 300, 96, 58, 7); ctx.fill();
      ctx.fillStyle = '#4a2f1a';
      for (const dx of [404, 444, 484]) ctx.fillRect(dx, 300, 14, 58);
      if (v.has('chest-lid-shut')) {
        ctx.fillStyle = '#6e4520';
        ctx.beginPath(); ctx.ellipse(452, 300, 48, 17, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = '#c9a24d';
        ctx.fillRect(444, 288, 16, 22);
      } else {
        radialGlow(ctx, 452, 292, 76, '#ffd98a', 0.7);
        ctx.fillStyle = '#ffd98a';
        ctx.beginPath(); ctx.ellipse(452, 300, 44, 13, 0, Math.PI, 0); ctx.fill();
        ctx.save();
        ctx.translate(404, 300);
        ctx.rotate(-0.85);
        ctx.fillStyle = '#6e4520';
        ctx.beginPath(); ctx.ellipse(48, 0, 48, 16, 0, Math.PI, 0); ctx.fill();
        ctx.restore();
      }
      // goblet and potion in the hoard's front row
      ctx.fillStyle = v.has('goblet-hue') ? '#c8cede' : '#f2c94d';
      ctx.beginPath();
      ctx.moveTo(428, 368); ctx.lineTo(476, 368);
      ctx.quadraticCurveTo(472, 398, 452, 400);
      ctx.quadraticCurveTo(432, 398, 428, 368);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(448, 400, 8, 16);
      ctx.fillRect(432, 416, 40, 6);
      ctx.fillStyle = '#e84d6a';
      ctx.beginPath(); ctx.arc(452, 384, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(200,230,240,0.35)';
      roundedRectPath(ctx, 376, 404, 32, 44, 9); ctx.fill();
      ctx.fillStyle = v.has('potion-hue') ? '#4dd97a' : '#b86ae8';
      roundedRectPath(ctx, 380, 420, 24, 24, 7); ctx.fill();
      ctx.fillStyle = '#8a5a30';
      ctx.fillRect(386, 394, 12, 12);
      paintEggNest(ctx, 84, 444, 0.92, v.has('egg-hue') ? '#4dd9c2' : '#ff9a5a');
      paintEmberParticles(ctx, 6704, 120, 462);
      paintForegroundFraming(ctx, 6705, 'rgba(14,5,3,0.92)', 34);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'heart-of-the-mountain',
    world: 'The Ember Forge',
    title: 'The Heart of the Mountain',
    seed: 6801,
    diffs: [
      { id: 'heart-clock-hands', x: 280, y: 196, r: 52, label: 'the heart-clock shows a different hour' },
      { id: 'heart-core-hue', x: 280, y: 118, r: 44, label: 'the heart crystal cools to violet' },
      { id: 'phoenix-gone', x: 104, y: 108, r: 50, label: 'the phoenix has flown' },
      { id: 'lava-fall-hue', x: 478, y: 170, r: 46, label: 'the lava fall turns gold' },
      { id: 'bridge-lantern-dark', x: 128, y: 300, r: 40, label: 'a bridge lantern goes dark' },
      { id: 'chain-gear-gone', x: 84, y: 210, r: 42, label: 'the chained gear has been hauled up' },
      { id: 'gem-left-hue', x: 150, y: 420, r: 42, label: 'the left crystals turn teal' },
      { id: 'gem-right-hue', x: 414, y: 420, r: 42, label: 'the right crystals turn violet' },
      { id: 'bell-gone', x: 452, y: 306, r: 42, label: 'the brass bell is gone' },
      { id: 'owl-awake', x: 196, y: 84, r: 38, label: 'the heart owl wakes up' },
      { id: 'banner-emblem', x: 368, y: 76, r: 40, label: 'the banner trades its flame for a gear' },
      { id: 'egg-hue', x: 280, y: 428, r: 40, label: 'the heart eggs turn blue' },
      { id: 'sword-in-stone-gone', x: 478, y: 420, r: 40, label: 'the sword has been drawn from the stone' },
      { id: 'crown-gone', x: 84, y: 420, r: 38, label: 'the crown has left its pedestal' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#2a0d06'], [0.45, '#571f0c'], [1, '#1c0703'],
      ]);
      paintBasaltColumns(ctx, 6802, 470, 'rgba(22,10,8,0.92)', 10);
      radialGlow(ctx, 280, 210, 360, '#ff7a2e', 0.5);
      paintDustMotesInLight(ctx, 6801, 280, 220, 260, 200, 70, '#ffcf9a');
      if (!v.has('phoenix-gone')) paintPhoenix(ctx, 104, 108, 0.92, 1);
      paintOwl(ctx, 196, 84, 0.9, '#7a4a2e', v.has('owl-awake'));
      paintBanner(ctx, 368, 22, 66, 110, '#7a1c14', v.has('banner-emblem') ? 'gear' : 'flame');
      // lava fall pouring down the right wall
      const fall = ctx.createLinearGradient(0, 40, 0, 330);
      if (v.has('lava-fall-hue')) {
        fall.addColorStop(0, '#ffe9a8');
        fall.addColorStop(1, '#e8a82e');
      } else {
        fall.addColorStop(0, '#ffb84d');
        fall.addColorStop(0.6, '#ff6a2e');
        fall.addColorStop(1, '#c23b12');
      }
      ctx.fillStyle = fall;
      ctx.beginPath();
      ctx.moveTo(452, 30);
      ctx.quadraticCurveTo(466, 170, 458, 330);
      ctx.lineTo(500, 330);
      ctx.quadraticCurveTo(498, 170, 506, 30);
      ctx.closePath(); ctx.fill();
      radialGlow(ctx, 479, 200, 130, '#ff8a3d', 0.55);
      ctx.strokeStyle = 'rgba(255,240,200,0.85)';
      ctx.lineWidth = 3;
      for (const dx of [-12, 2, 14]) {
        ctx.beginPath();
        ctx.moveTo(479 + dx, 44);
        ctx.quadraticCurveTo(479 + dx - 6, 180, 479 + dx, 318);
        ctx.stroke();
      }
      paintHangingChain(ctx, 84, 0, 150, v.has('chain-gear-gone') ? null : 'gear');
      // the heart crystal on its basalt plinth, bridges either side
      ctx.fillStyle = '#2c1a14';
      ctx.beginPath();
      ctx.moveTo(196, 470); ctx.lineTo(224, 330); ctx.lineTo(336, 330); ctx.lineTo(364, 470);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,150,90,0.35)';
      ctx.lineWidth = 2.4;
      for (const ly of [368, 402, 436]) {
        ctx.beginPath(); ctx.moveTo(210, ly); ctx.lineTo(350, ly - 8); ctx.stroke();
      }
      paintHeartCrystal(ctx, 280, 196, 1.12,
        v.has('heart-core-hue') ? '#9a5ae8' : '#ff6a3d',
        v.has('heart-clock-hands') ? [2.2, -0.6] : [-1.3, 2.0]);
      // rope bridges with lanterns
      for (const side of [0, 1]) {
        const x0 = side === 0 ? 8 : 356;
        const x1 = side === 0 ? 204 : 552;
        ctx.strokeStyle = '#5e3a1c';
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(x0, 322);
        ctx.quadraticCurveTo((x0 + x1) / 2, 356, x1, 322);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x0, 288);
        ctx.quadraticCurveTo((x0 + x1) / 2, 316, x1, 288);
        ctx.stroke();
        ctx.fillStyle = '#6e4520';
        for (let i = 0; i <= 8; i++) {
          const t = i / 8;
          const px = x0 + (x1 - x0) * t;
          const py = 322 + Math.sin(t * Math.PI) * 17;
          ctx.save();
          ctx.translate(px, py);
          ctx.rotate((t - 0.5) * 0.5);
          ctx.fillRect(-11, -3, 22, 7);
          ctx.restore();
          ctx.strokeStyle = 'rgba(94,58,28,0.8)';
          ctx.lineWidth = 2.4;
          ctx.beginPath();
          ctx.moveTo(px, py - 2);
          ctx.lineTo(px, py - 30 + Math.sin(t * Math.PI) * 12);
          ctx.stroke();
        }
      }
      paintHangingLantern(ctx, 64, 300, 44, '#ffb84d', true);
      paintHangingLantern(ctx, 128, 308, 44, '#ffb84d', !v.has('bridge-lantern-dark'));
      paintHangingLantern(ctx, 428, 308, 44, '#ffb84d', true);
      // brass bell on its beam
      ctx.fillStyle = '#3a2412';
      ctx.fillRect(404, 252, 104, 10);
      if (!v.has('bell-gone')) {
        ctx.strokeStyle = '#2c2c34';
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(452, 262); ctx.lineTo(452, 282); ctx.stroke();
        const bellGrad = ctx.createLinearGradient(420, 282, 484, 282);
        bellGrad.addColorStop(0, '#a87f36');
        bellGrad.addColorStop(0.5, '#f2c94d');
        bellGrad.addColorStop(1, '#8a6428');
        ctx.fillStyle = bellGrad;
        ctx.beginPath();
        ctx.moveTo(452, 282);
        ctx.quadraticCurveTo(424, 292, 422, 330);
        ctx.lineTo(414, 346);
        ctx.lineTo(490, 346);
        ctx.lineTo(482, 330);
        ctx.quadraticCurveTo(480, 292, 452, 282);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#5e3a1c';
        ctx.beginPath(); ctx.arc(452, 352, 8, 0, Math.PI * 2); ctx.fill();
        radialGlow(ctx, 452, 316, 66, '#ffd98a', 0.4);
      }
      // crystal gardens, egg nest, crown pedestal, sword in stone
      paintGemCluster(ctx, 150, 448, 1.0, v.has('gem-left-hue') ? '#4dd9c2' : '#ff8a4d', '#e85a6a');
      paintGemCluster(ctx, 414, 448, 1.0, v.has('gem-right-hue') ? '#b86ae8' : '#ffb84d', '#ff7a5a');
      paintEggNest(ctx, 280, 452, 0.86, v.has('egg-hue') ? '#6ab8e8' : '#ff9a5a');
      ctx.fillStyle = '#3a2620';
      ctx.fillRect(58, 428, 52, 42);
      ctx.fillRect(50, 420, 68, 10);
      if (!v.has('crown-gone')) {
        ctx.save();
        ctx.translate(84, 404);
        ctx.fillStyle = '#f2c94d';
        ctx.beginPath();
        ctx.moveTo(-26, 14);
        ctx.lineTo(-26, -12); ctx.lineTo(-13, 2); ctx.lineTo(0, -20);
        ctx.lineTo(13, 2); ctx.lineTo(26, -12); ctx.lineTo(26, 14);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e84d6a';
        ctx.beginPath(); ctx.arc(0, 5, 5.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        radialGlow(ctx, 84, 404, 48, '#ffd98a', 0.45);
      }
      ctx.fillStyle = '#45404e';
      ctx.beginPath();
      ctx.moveTo(446, 470); ctx.lineTo(456, 424); ctx.lineTo(492, 414); ctx.lineTo(512, 470);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(255,180,120,0.4)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(462, 448); ctx.lineTo(494, 440); ctx.stroke();
      if (!v.has('sword-in-stone-gone')) {
        ctx.save();
        ctx.translate(478, 420);
        ctx.rotate(0.1);
        const blade = ctx.createLinearGradient(0, -92, 0, 0);
        blade.addColorStop(0, '#eef2fa');
        blade.addColorStop(1, '#8a93a8');
        ctx.fillStyle = blade;
        ctx.beginPath();
        ctx.moveTo(-5, 0); ctx.lineTo(0, -92); ctx.lineTo(5, 0);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#c9a24d';
        ctx.fillRect(-16, -2, 32, 7);
        ctx.fillStyle = '#5e3a1c';
        ctx.fillRect(-4, 5, 8, 18);
        ctx.fillStyle = '#e84d6a';
        ctx.beginPath(); ctx.arc(0, 27, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        radialGlow(ctx, 478, 380, 56, '#ffe9c9', 0.45);
      }
      paintLavaFlow(ctx, 6803, 444, 26);
      paintEmberParticles(ctx, 6804, 150, 462);
      paintForegroundFraming(ctx, 6805, 'rgba(12,4,2,0.94)', 38);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
];
