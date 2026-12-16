// scenes-glasshouse.js — World IV: The Glasshouse. Dawn light through iron
// ribs, orchids, butterflies and a fountain; 10 to 12 differences, the
// hardest hunts in the Atlas.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintStarfield,
  paintPottedPlant, paintHangingLantern, paintGrainAndVignette,
  paintDustMotesInLight, roundedRectPath, seededRandom, paintForegroundFraming,
} from './render.js';

function paintGlassRibs(ctx, tint) {
  ctx.strokeStyle = tint;
  ctx.lineWidth = 5;
  for (let i = 0; i <= 6; i++) {
    const x = (PANEL_W / 6) * i;
    ctx.beginPath();
    ctx.moveTo(x, PANEL_H);
    ctx.quadraticCurveTo(x + (PANEL_W / 2 - x) * 0.24, PANEL_H * 0.42, PANEL_W / 2 + (x - PANEL_W / 2) * 0.36, -20);
    ctx.stroke();
  }
  ctx.lineWidth = 3.4;
  for (const y of [86, 178, 282, 392]) {
    ctx.beginPath();
    ctx.moveTo(0, y + 26);
    ctx.quadraticCurveTo(PANEL_W / 2, y - 34, PANEL_W, y + 26);
    ctx.stroke();
  }
}

function paintButterfly(ctx, x, y, scale, wingColor, spotColor) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = wingColor;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(side * 13, -8, 14, 9, side * -0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(side * 11, 7, 11, 7.4, side * 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = spotColor;
    ctx.beginPath(); ctx.arc(side * 16, -10, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(side * 12, 7, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = wingColor;
  }
  ctx.fillStyle = '#2c2118';
  ctx.beginPath(); ctx.ellipse(0, 0, 3.6, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#2c2118'; ctx.lineWidth = 1.8;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(0, -11);
    ctx.quadraticCurveTo(side * 8, -20, side * 13, -21);
    ctx.stroke();
  }
  ctx.restore();
}

function paintOrchidStem(ctx, x, y, height, bloomColor, blooms, lean) {
  ctx.strokeStyle = '#3f7a4e';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + lean * 0.4, y - height * 0.6, x + lean, y - height);
  ctx.stroke();
  for (let i = 0; i < blooms; i++) {
    const t = i / Math.max(1, blooms - 1);
    const bx = x + lean * (0.55 + t * 0.45) + (i % 2 === 0 ? -13 : 13);
    const by = y - height * (0.62 + t * 0.38);
    ctx.fillStyle = bloomColor;
    for (let p = 0; p < 5; p++) {
      const pa = (p / 5) * Math.PI * 2 - Math.PI / 2;
      ctx.beginPath();
      ctx.ellipse(bx + Math.cos(pa) * 9, by + Math.sin(pa) * 9, 8.4, 5.6, pa, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath(); ctx.arc(bx, by, 4.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#a8325c';
    ctx.beginPath(); ctx.arc(bx, by, 2.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#2e6e42';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.ellipse(x + side * 22, y - 12, 26, 9, side * -0.42, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintFernCluster(ctx, seed, x, y, scale, color) {
  const rnd = seededRandom(seed);
  for (let frond = 0; frond < 13; frond++) {
    const a = -Math.PI / 2 + (rnd() - 0.5) * 2.1;
    const len = (52 + rnd() * 62) * scale;
    const tipX = x + Math.cos(a) * len;
    const tipY = y + Math.sin(a) * len + len * 0.24;
    ctx.strokeStyle = color;
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.55, y + Math.sin(a) * len * 0.8, tipX, tipY);
    ctx.stroke();
    ctx.fillStyle = color;
    for (let leaf = 1; leaf <= 6; leaf++) {
      const t = leaf / 7;
      const lx = x + (tipX - x) * t;
      const ly = y + (tipY - y) * t - Math.sin(t * Math.PI) * len * 0.16;
      const size = (13 - leaf * 1.5) * scale;
      ctx.beginPath(); ctx.ellipse(lx - size * 0.7, ly, size, size * 0.34, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(lx + size * 0.7, ly, size, size * 0.34, 0.6, 0, Math.PI * 2); ctx.fill();
    }
  }
}

function paintStonePath(ctx, seed) {
  const rnd = seededRandom(seed);
  for (let row = 0; row < 4; row++) {
    const y = 404 + row * 19;
    const w = 118 + row * 34;
    for (let i = 0; i < 3; i++) {
      const x = PANEL_W / 2 - w / 2 + (w / 3) * i + rnd() * 8;
      ctx.fillStyle = ['#9a958a', '#8a857a', '#aaa49a'][(row + i) % 3];
      ctx.beginPath();
      ctx.ellipse(x + w / 6, y, w / 6 - 5, 10.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.20)';
      ctx.beginPath();
      ctx.ellipse(x + w / 6 - 8, y - 3.4, w / 9, 4.4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export const glasshouseScenes = [
  {
    id: 'orchid-avenue',
    world: 'The Glasshouse',
    title: 'Orchid Avenue',
    seed: 4401,
    diffs: [
      { id: 'butterfly-color', x: 150, y: 140, r: 38, label: 'the butterfly changes colour' },
      { id: 'orchid-blooms', x: 96, y: 300, r: 46, label: 'the pink orchid loses a bloom' },
      { id: 'lantern-count', x: 280, y: 96, r: 42, label: 'a hanging lantern is gone' },
      { id: 'pot-color', x: 462, y: 416, r: 40, label: 'the tall pot turns blue' },
      { id: 'fern-side', x: 452, y: 300, r: 48, label: 'the fern thins on one side' },
      { id: 'sun-height', x: 280, y: 150, r: 52, label: 'the sun climbs higher' },
      { id: 'watering-can', x: 196, y: 428, r: 38, label: 'the watering can flips around' },
      { id: 'bird-gone', x: 392, y: 120, r: 36, label: 'the little bird has flown' },
      { id: 'stone-moss', x: 280, y: 440, r: 44, label: 'moss covers a path stone' },
      { id: 'vine-flower', x: 64, y: 110, r: 38, label: 'the vine loses its flower' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#7fb2c9'], [0.4, '#b8d9c9'], [0.75, '#e8e3b8'], [1, '#c9d9a8'],
      ]);
      const sunY = v.has('sun-height') ? 96 : 150;
      radialGlow(ctx, 280, sunY, 170, '#fff0b8', 0.85);
      ctx.fillStyle = '#fff6d8';
      ctx.beginPath(); ctx.arc(280, sunY, 34, 0, Math.PI * 2); ctx.fill();
      // distant tree silhouettes through glass
      ctx.fillStyle = 'rgba(70,110,90,0.4)';
      const rnd = seededRandom(12);
      for (let i = 0; i < 16; i++) {
        const tx = rnd() * PANEL_W;
        const th = 90 + rnd() * 130;
        ctx.beginPath();
        ctx.ellipse(tx, 330 - th / 2, 30 + rnd() * 26, th / 2, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      verticalGradient(ctx, 0, 360, PANEL_W, 110, [[0, '#5e8a52'], [1, '#3f6e42']]);
      paintStonePath(ctx, 21);
      if (v.has('stone-moss')) {
        ctx.fillStyle = 'rgba(70,140,70,0.85)';
        ctx.beginPath(); ctx.ellipse(280, 440, 44, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(110,190,90,0.8)';
        for (let i = 0; i < 12; i++) {
          ctx.beginPath();
          ctx.arc(248 + rnd() * 64, 434 + rnd() * 12, 3 + rnd() * 4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      paintGlassRibs(ctx, 'rgba(52,72,66,0.75)');
      // Pollen drifting down the orchid avenue in the dawn light.
      paintDustMotesInLight(ctx, 349, 280, 210, 240, 150, 64, '#ffe9b8');
      // hanging lanterns
      paintHangingLantern(ctx, 140, 110, 110, '#ffb84d', true);
      if (!v.has('lantern-count')) paintHangingLantern(ctx, 280, 96, 96, '#ffb84d', true);
      paintHangingLantern(ctx, 420, 110, 110, '#ffb84d', true);
      // vine top-left
      ctx.strokeStyle = '#3f7a4e'; ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 30);
      ctx.quadraticCurveTo(70, 60, 64, 140);
      ctx.stroke();
      for (let i = 0; i < 8; i++) {
        const t = i / 7;
        const lx = 8 + t * 56 + Math.sin(t * 9) * 8;
        const ly = 36 + t * 100;
        ctx.fillStyle = '#4d9a5e';
        ctx.beginPath(); ctx.ellipse(lx, ly, 13, 6.4, t * 2.4, 0, Math.PI * 2); ctx.fill();
      }
      if (!v.has('vine-flower')) {
        ctx.fillStyle = '#e88bb0';
        for (let p = 0; p < 5; p++) {
          const pa = (p / 5) * Math.PI * 2;
          ctx.beginPath(); ctx.arc(64 + Math.cos(pa) * 9, 110 + Math.sin(pa) * 9, 7.6, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath(); ctx.arc(64, 110, 4.6, 0, Math.PI * 2); ctx.fill();
      }
      // orchid rows
      ctx.fillStyle = '#8a4a33';
      ctx.beginPath();
      ctx.moveTo(58, 392); ctx.lineTo(134, 392); ctx.lineTo(124, 446); ctx.lineTo(68, 446);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(52, 382, 88, 13);
      paintOrchidStem(ctx, 96, 388, 150, '#e88bb0', v.has('orchid-blooms') ? 4 : 5, 26);
      ctx.fillStyle = '#7a4a63';
      ctx.beginPath();
      ctx.moveTo(150, 404); ctx.lineTo(210, 404); ctx.lineTo(202, 450); ctx.lineTo(158, 450);
      ctx.closePath(); ctx.fill();
      paintOrchidStem(ctx, 180, 400, 104, '#b48ad9', 4, -18);
      paintFernCluster(ctx, 41, 452, 404, v.has('fern-side') ? 0.72 : 1.05, '#2e7a4a');
      paintPottedPlant(ctx, 462, 452, 1.25, '#3f8a52', v.has('pot-color') ? '#3355a8' : '#a85f33', '#e8b84d');
      paintPottedPlant(ctx, 66, 462, 0.95, '#357a48', '#8a4a33', null);
      paintButterfly(ctx, 150, 140, 1.15,
        v.has('butterfly-color') ? '#5f8ad9' : '#e07f3c',
        v.has('butterfly-color') ? '#d9ecff' : '#ffe9a8');
      paintButterfly(ctx, 428, 196, 0.8, '#b48ad9', '#ffffff');
      if (!v.has('bird-gone')) {
        ctx.fillStyle = '#3f6e8a';
        ctx.beginPath(); ctx.ellipse(392, 124, 17, 12, -0.3, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(406, 114, 9, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e8b84d';
        ctx.beginPath();
        ctx.moveTo(414, 112); ctx.lineTo(426, 116); ctx.lineTo(414, 120);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#7fb2d9';
        ctx.beginPath(); ctx.ellipse(390, 122, 11, 6.4, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3f6e8a'; ctx.lineWidth = 4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(378, 130); ctx.lineTo(362, 142); ctx.stroke();
        ctx.fillStyle = '#14101f';
        ctx.beginPath(); ctx.arc(408, 112, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      // watering can
      ctx.save();
      ctx.translate(196, 428);
      ctx.scale(v.has('watering-can') ? -1 : 1, 1);
      ctx.fillStyle = '#5e8a7a';
      roundedRectPath(ctx, -24, -26, 48, 40, 8); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(-24, -12); ctx.lineTo(-52, -30); ctx.lineTo(-46, -38); ctx.lineTo(-20, -24);
      ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-50, -36, 9, 6, -0.7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#5e8a7a'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(26, -8, 15, -1.2, 1.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -28, 17, Math.PI, 0); ctx.stroke();
      ctx.restore();
      paintForegroundFraming(ctx, this.seed + 53, 'rgba(10,26,18,0.85)', 24);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'fountain-court',
    world: 'The Glasshouse',
    title: 'The Fountain Court',
    seed: 4402,
    diffs: [
      { id: 'fountain-jet', x: 280, y: 190, r: 52, label: 'the fountain jet falls short' },
      { id: 'koi-count', x: 216, y: 402, r: 42, label: 'a koi leaves the basin' },
      { id: 'statue-arm', x: 280, y: 268, r: 44, label: 'the statue raises its other arm' },
      { id: 'bench-book', x: 96, y: 396, r: 40, label: 'the bench book closes' },
      { id: 'umbrella-color', x: 462, y: 330, r: 52, label: 'the parasol changes colour' },
      { id: 'butterfly-gone', x: 120, y: 160, r: 38, label: 'the blue butterfly is gone' },
      { id: 'orchid-white', x: 452, y: 428, r: 44, label: 'the white orchid turns pink' },
      { id: 'lantern-lit', x: 84, y: 96, r: 40, label: 'the corner lantern lights up' },
      { id: 'fern-pot', x: 120, y: 300, r: 46, label: 'the fern pot cracks' },
      { id: 'lily-flower', x: 348, y: 414, r: 40, label: 'the water lily blooms' },
      { id: 'clock-tower', x: 478, y: 110, r: 44, label: 'the tower clock outside runs fast' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#8fc3d9'], [0.45, '#c4e0cf'], [0.8, '#e8e9bc'], [1, '#b8d0a0'],
      ]);
      radialGlow(ctx, 110, 90, 150, '#fff0b8', 0.8);
      ctx.fillStyle = 'rgba(90,130,110,0.35)';
      const rnd = seededRandom(17);
      for (let i = 0; i < 14; i++) {
        const tx = rnd() * PANEL_W;
        ctx.beginPath();
        ctx.ellipse(tx, 300 - rnd() * 60, 34 + rnd() * 30, 70 + rnd() * 60, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      // clock tower beyond the glass
      ctx.fillStyle = 'rgba(110,100,120,0.75)';
      ctx.fillRect(452, 96, 52, 190);
      ctx.beginPath();
      ctx.moveTo(446, 96); ctx.lineTo(478, 48); ctx.lineTo(510, 96);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#f2e6c8';
      ctx.beginPath(); ctx.arc(478, 130, 19, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#33241a'; ctx.lineWidth = 3; ctx.lineCap = 'round';
      const hourA = v.has('clock-tower') ? 2.4 : -2.0;
      ctx.beginPath(); ctx.moveTo(478, 130);
      ctx.lineTo(478 + Math.cos(hourA) * 10, 130 + Math.sin(hourA) * 10); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(478, 130);
      ctx.lineTo(478 + Math.cos(0.7) * 15, 130 + Math.sin(0.7) * 15); ctx.stroke();
      verticalGradient(ctx, 0, 366, PANEL_W, 104, [[0, '#6e9a5e'], [1, '#48704a']]);
      paintGlassRibs(ctx, 'rgba(52,72,66,0.7)');
      paintHangingLantern(ctx, 84, 96, 96, '#ffb84d', v.has('lantern-lit'));
      paintHangingLantern(ctx, 476, 84, 84, '#ffb84d', true);
      if (!v.has('butterfly-gone')) paintButterfly(ctx, 120, 160, 1.0, '#5f8ad9', '#ffffff');
      paintButterfly(ctx, 404, 176, 0.85, '#e88bb0', '#ffe9a8');
      // fountain basin
      ctx.fillStyle = '#8a958e';
      ctx.beginPath(); ctx.ellipse(280, 414, 148, 40, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#a8b5ac';
      ctx.beginPath(); ctx.ellipse(280, 406, 148, 40, 0, 0, Math.PI * 2); ctx.fill();
      const water = ctx.createRadialGradient(280, 400, 10, 280, 406, 140);
      water.addColorStop(0, '#cfeef2');
      water.addColorStop(1, '#5e9ab0');
      ctx.fillStyle = water;
      ctx.beginPath(); ctx.ellipse(280, 406, 132, 33, 0, 0, Math.PI * 2); ctx.fill();
      // koi
      const koi = [[216, 402, '#e07f3c'], [300, 420, '#f2e6c8'], [252, 392, '#c23b2e']];
      koi.forEach(([kx, ky, color], i) => {
        if (i === 0 && v.has('koi-count')) return;
        ctx.fillStyle = color;
        ctx.beginPath(); ctx.ellipse(kx, ky, 19, 7.4, i * 0.7 - 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(kx - 18, ky);
        ctx.lineTo(kx - 30, ky - 8);
        ctx.lineTo(kx - 30, ky + 8);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.55)';
        ctx.beginPath(); ctx.ellipse(kx + 4, ky - 2, 7, 3, 0, 0, Math.PI * 2); ctx.fill();
      });
      // lily pads
      for (const [lx, ly] of [[348, 414], [188, 420], [330, 392]]) {
        ctx.fillStyle = '#3f8a52';
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.arc(lx, ly, 17, 0.5, Math.PI * 2 - 0.5);
        ctx.closePath(); ctx.fill();
      }
      if (v.has('lily-flower')) {
        ctx.fillStyle = '#f2c4d9';
        for (let p = 0; p < 6; p++) {
          const pa = (p / 6) * Math.PI * 2;
          ctx.beginPath();
          ctx.ellipse(348 + Math.cos(pa) * 8, 408 + Math.sin(pa) * 5, 8, 5, pa, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#ffe9a8';
        ctx.beginPath(); ctx.arc(348, 408, 4.6, 0, Math.PI * 2); ctx.fill();
      }
      // central statue + jet
      ctx.fillStyle = '#9aa79e';
      ctx.fillRect(262, 330, 36, 66);
      ctx.fillStyle = '#b5c2b8';
      ctx.beginPath(); ctx.ellipse(280, 300, 17, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(280, 258, 13, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#b5c2b8'; ctx.lineWidth = 10; ctx.lineCap = 'round';
      const raised = v.has('statue-arm') ? -1 : 1;
      ctx.beginPath(); ctx.moveTo(280, 282);
      ctx.lineTo(280 + raised * 34, 240); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(280, 282);
      ctx.lineTo(280 - raised * 30, 316); ctx.stroke();
      ctx.fillStyle = '#8a958e';
      ctx.beginPath(); ctx.ellipse(280 + raised * 38, 234, 15, 8, 0, 0, Math.PI * 2); ctx.fill();
      const jetTop = v.has('fountain-jet') ? 196 : 138;
      ctx.strokeStyle = 'rgba(210,240,250,0.9)';
      for (let s = -3; s <= 3; s++) {
        ctx.lineWidth = s === 0 ? 5 : 3;
        ctx.beginPath();
        ctx.moveTo(280 + raised * 38, 230);
        ctx.quadraticCurveTo(280 + s * 16, jetTop, 280 + s * 34, 398);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 26; i++) {
        const dx = (rnd() - 0.5) * 190;
        ctx.beginPath();
        ctx.arc(280 + dx, 392 + rnd() * 16, 1.8 + rnd() * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      // bench + book
      ctx.fillStyle = '#5d4630';
      ctx.fillRect(38, 392, 118, 11);
      ctx.fillRect(38, 362, 118, 9);
      ctx.fillRect(46, 371, 9, 21);
      ctx.fillRect(139, 371, 9, 21);
      ctx.fillRect(48, 403, 10, 34);
      ctx.fillRect(136, 403, 10, 34);
      if (v.has('bench-book')) {
        ctx.fillStyle = '#274b63';
        roundedRectPath(ctx, 72, 378, 50, 14, 3); ctx.fill();
      } else {
        ctx.fillStyle = '#f2e6c8';
        ctx.beginPath();
        ctx.moveTo(96, 380);
        ctx.quadraticCurveTo(78, 372, 64, 378);
        ctx.lineTo(64, 392);
        ctx.quadraticCurveTo(78, 386, 96, 394);
        ctx.quadraticCurveTo(114, 386, 128, 392);
        ctx.lineTo(128, 378);
        ctx.quadraticCurveTo(114, 372, 96, 380);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#b39a6a'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.moveTo(96, 380); ctx.lineTo(96, 394); ctx.stroke();
      }
      // parasol
      ctx.strokeStyle = '#6b4a2c'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(462, 442); ctx.lineTo(462, 318); ctx.stroke();
      const parasol = v.has('umbrella-color') ? '#3f7a6e' : '#c25b4b';
      for (let seg = 0; seg < 6; seg++) {
        ctx.fillStyle = seg % 2 === 0 ? parasol : '#f2e6c8';
        ctx.beginPath();
        ctx.moveTo(462, 300);
        const a0 = Math.PI + (seg / 6) * Math.PI;
        const a1 = Math.PI + ((seg + 1) / 6) * Math.PI;
        ctx.lineTo(462 + Math.cos(a0) * 74, 330 + Math.sin(a0) * 34);
        ctx.quadraticCurveTo(462 + Math.cos((a0 + a1) / 2) * 78, 336 + Math.sin((a0 + a1) / 2) * 34,
          462 + Math.cos(a1) * 74, 330 + Math.sin(a1) * 34);
        ctx.closePath(); ctx.fill();
      }
      // fern in cracked pot
      paintFernCluster(ctx, 53, 120, 330, 0.92, '#2e7a4a');
      ctx.fillStyle = '#a85f33';
      ctx.beginPath();
      ctx.moveTo(88, 330); ctx.lineTo(152, 330); ctx.lineTo(142, 384); ctx.lineTo(98, 384);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(82, 320, 76, 13);
      if (v.has('fern-pot')) {
        ctx.strokeStyle = '#4a2a18'; ctx.lineWidth = 3.4;
        ctx.beginPath();
        ctx.moveTo(118, 334);
        ctx.lineTo(108, 352); ctx.lineTo(122, 364); ctx.lineTo(112, 382);
        ctx.stroke();
      }
      // orchid foreground right
      ctx.fillStyle = '#7a4a63';
      ctx.beginPath();
      ctx.moveTo(420, 432); ctx.lineTo(484, 432); ctx.lineTo(476, 468); ctx.lineTo(428, 468);
      ctx.closePath(); ctx.fill();
      paintOrchidStem(ctx, 452, 428, 92, v.has('orchid-white') ? '#e88bb0' : '#f6f0f4', 4, 16);
      paintForegroundFraming(ctx, this.seed + 53, 'rgba(10,26,18,0.85)', 24);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'twilight-conservatory',
    world: 'The Glasshouse',
    title: 'The Twilight Conservatory',
    seed: 4403,
    diffs: [
      { id: 'moon-phase', x: 452, y: 84, r: 42, label: 'the moon changes phase' },
      { id: 'fireflies', x: 150, y: 250, r: 52, label: 'the fireflies gather elsewhere' },
      { id: 'lantern-string', x: 280, y: 120, r: 56, label: 'a string lantern goes dark' },
      { id: 'orchid-color', x: 96, y: 340, r: 46, label: 'the orchid turns violet' },
      { id: 'cat-eyes', x: 280, y: 430, r: 42, label: 'the cat opens its eyes' },
      { id: 'teacup-count', x: 448, y: 404, r: 40, label: 'a teacup joins the table' },
      { id: 'fern-height', x: 492, y: 300, r: 50, label: 'the tall fern grows taller' },
      { id: 'butterfly-pair', x: 196, y: 150, r: 42, label: 'one butterfly of the pair leaves' },
      { id: 'candle-lantern', x: 64, y: 430, r: 38, label: 'the floor lantern is out' },
      { id: 'vine-berries', x: 520, y: 200, r: 40, label: 'the vine berries ripen red' },
      { id: 'bench-cushion', x: 150, y: 404, r: 44, label: 'the bench cushion changes colour' },
      { id: 'star-bright', x: 96, y: 84, r: 38, label: 'the evening star fades' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#1d2447'], [0.42, '#3a3a63'], [0.74, '#6e5570'], [1, '#3c4a52'],
      ]);
      paintStarfield(ctx, 71, 170, 280, '#e6f0ff');
      if (!v.has('star-bright')) {
        radialGlow(ctx, 96, 84, 52, '#ffe9b8', 0.95);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(96, 84, 5, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(255,240,200,0.85)';
        ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.moveTo(74, 84); ctx.lineTo(118, 84); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(96, 62); ctx.lineTo(96, 106); ctx.stroke();
      }
      radialGlow(ctx, 452, 84, 90, '#ffe9b8', 0.55);
      ctx.fillStyle = '#f7e3ae';
      ctx.beginPath(); ctx.arc(452, 84, 30, 0, Math.PI * 2); ctx.fill();
      if (v.has('moon-phase')) {
        ctx.fillStyle = '#232a52';
        ctx.beginPath(); ctx.arc(466, 76, 26, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = 'rgba(24,36,44,0.75)';
      const rnd = seededRandom(23);
      for (let i = 0; i < 15; i++) {
        const tx = rnd() * PANEL_W;
        ctx.beginPath();
        ctx.ellipse(tx, 320 - rnd() * 70, 36 + rnd() * 30, 80 + rnd() * 70, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      verticalGradient(ctx, 0, 384, PANEL_W, 86, [[0, '#2e4a3c'], [1, '#1e362c']]);
      paintStonePath(ctx, 37);
      paintGlassRibs(ctx, 'rgba(20,28,34,0.85)');
      // Twilight motes among the lanterns — decoration only, both panels.
      paintDustMotesInLight(ctx, 1063, 280, 200, 250, 160, 56, '#ffd9a8');
      // string lanterns
      ctx.strokeStyle = 'rgba(16,12,20,0.9)';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(30, 62);
      ctx.quadraticCurveTo(280, 150, 530, 62);
      ctx.stroke();
      for (let i = 0; i < 7; i++) {
        const t = (i + 0.5) / 7;
        const lx = 30 + t * 500;
        const ly = 62 + Math.sin(t * Math.PI) * 62;
        const dark = i === 3 && v.has('lantern-string');
        paintHangingLantern(ctx, lx, ly + 26, 26, '#ffb84d', !dark);
      }
      // fireflies
      const flySeed = v.has('fireflies') ? 999 : 555;
      const flyRnd = seededRandom(flySeed);
      for (let i = 0; i < 22; i++) {
        const fx = 60 + flyRnd() * 440;
        const fy = 190 + flyRnd() * 190;
        radialGlow(ctx, fx, fy, 15, '#ffe98a', 0.85);
        ctx.fillStyle = '#fff6c8';
        ctx.beginPath(); ctx.arc(fx, fy, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      paintButterfly(ctx, 176, 150, 0.95, '#e8b84d', '#7a2e35');
      if (!v.has('butterfly-pair')) paintButterfly(ctx, 222, 128, 0.8, '#b48ad9', '#ffffff');
      // vine with berries right edge
      ctx.strokeStyle = '#2e5a3c'; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(544, 60);
      ctx.quadraticCurveTo(508, 180, 528, 320);
      ctx.stroke();
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const lx = 540 - Math.sin(t * 4.4) * 22;
        const ly = 76 + t * 232;
        ctx.fillStyle = '#357a48';
        ctx.beginPath(); ctx.ellipse(lx, ly, 15, 7.4, t * 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = v.has('vine-berries') ? '#c23b2e' : '#7a8a4d';
        for (let b = 0; b < 3; b++) {
          ctx.beginPath();
          ctx.arc(lx - 12 + b * 9, ly + 13 + (b % 2) * 7, 4.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      // orchid left
      ctx.fillStyle = '#5d3c54';
      ctx.beginPath();
      ctx.moveTo(56, 404); ctx.lineTo(136, 404); ctx.lineTo(126, 458); ctx.lineTo(66, 458);
      ctx.closePath(); ctx.fill();
      ctx.fillRect(50, 394, 92, 13);
      paintOrchidStem(ctx, 96, 398, 138, v.has('orchid-color') ? '#9a6ad9' : '#e88bb0', 5, 22);
      paintFernCluster(ctx, 67, 492, 420, v.has('fern-height') ? 1.5 : 1.12, '#2e6e42');
      paintPottedPlant(ctx, 404, 458, 1.0, '#2e7a4a', '#6e4a3a', '#e88bb0');
      // bench with cushion
      ctx.fillStyle = '#4a3626';
      ctx.fillRect(96, 404, 128, 11);
      ctx.fillRect(96, 376, 128, 9);
      ctx.fillRect(106, 415, 10, 32);
      ctx.fillRect(204, 415, 10, 32);
      ctx.fillStyle = v.has('bench-cushion') ? '#3f7a6e' : '#93455c';
      roundedRectPath(ctx, 104, 388, 112, 17, 8); ctx.fill();
      // tea table
      ctx.fillStyle = '#3d2c1e';
      ctx.beginPath(); ctx.ellipse(448, 404, 52, 13, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(442, 404, 11, 44);
      const cups = v.has('teacup-count') ? [420, 448, 476] : [428, 466];
      for (const cupX of cups) {
        ctx.fillStyle = '#f2e6c8';
        ctx.beginPath();
        ctx.moveTo(cupX - 13, 390);
        ctx.lineTo(cupX + 13, 390);
        ctx.quadraticCurveTo(cupX + 10, 404, cupX, 404);
        ctx.quadraticCurveTo(cupX - 10, 404, cupX - 13, 390);
        ctx.fill();
        ctx.strokeStyle = '#f2e6c8'; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(cupX + 15, 396, 6.4, -1.1, 1.1); ctx.stroke();
        ctx.fillStyle = '#8a5a33';
        ctx.beginPath(); ctx.ellipse(cupX, 391, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
      }
      // floor lantern
      if (!v.has('candle-lantern')) radialGlow(ctx, 64, 428, 56, '#ffb84d', 0.6);
      ctx.fillStyle = v.has('candle-lantern') ? '#4a4238' : '#ffd98a';
      roundedRectPath(ctx, 48, 408, 32, 42, 7); ctx.fill();
      ctx.strokeStyle = '#241a10'; ctx.lineWidth = 3.4;
      roundedRectPath(ctx, 48, 408, 32, 42, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(64, 408); ctx.lineTo(64, 450); ctx.stroke();
      ctx.fillStyle = '#241a10';
      ctx.fillRect(44, 400, 40, 8);
      // cat on path
      ctx.fillStyle = '#2c2434';
      ctx.beginPath(); ctx.ellipse(280, 438, 40, 18, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(316, 430, 15, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(306, 420); ctx.lineTo(308, 404); ctx.lineTo(316, 418);
      ctx.moveTo(320, 418); ctx.lineTo(328, 404); ctx.lineTo(329, 421);
      ctx.fill();
      ctx.strokeStyle = '#2c2434'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(244, 444);
      ctx.quadraticCurveTo(278, 460, 312, 450);
      ctx.stroke();
      if (v.has('cat-eyes')) {
        ctx.fillStyle = '#ffe98a';
        ctx.beginPath(); ctx.arc(311, 429, 2.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(322, 429, 2.8, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.strokeStyle = '#8a7a9a'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.arc(311, 430, 4, 0.3, Math.PI - 0.3); ctx.stroke();
        ctx.beginPath(); ctx.arc(322, 430, 4, 0.3, Math.PI - 0.3); ctx.stroke();
      }
      // hanging vine curtains fill the conservatory's dark middle
      const vineRnd = seededRandom(3313);
      for (const vx of [168, 228, 336, 402]) {
        const len = 120 + vineRnd() * 90;
        ctx.strokeStyle = 'rgba(46,110,74,0.85)';
        ctx.lineWidth = 3.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(vx, 58);
        ctx.quadraticCurveTo(vx + 14, 58 + len * 0.55, vx - 6, 58 + len);
        ctx.stroke();
        ctx.fillStyle = '#3a8a5e';
        for (let leaf = 0; leaf < 7; leaf++) {
          const t = leaf / 7;
          const lx = vx + Math.sin(t * 5 + vx) * 12;
          const ly = 66 + len * t;
          ctx.beginPath();
          ctx.ellipse(lx + (leaf % 2 ? 11 : -11), ly, 12, 5, leaf % 2 ? 0.8 : -0.8, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = '#e8a2c9';
        ctx.beginPath(); ctx.arc(vx - 6, 62 + len, 6, 0, Math.PI * 2); ctx.fill();
      }
      // firefly clusters drifting through the middle air
      paintDustMotesInLight(ctx, 4411, 280, 262, 210, 84, 52, '#ffe9a8');
      paintDustMotesInLight(ctx, 4412, 140, 330, 90, 60, 26, '#c9f2c9');
      paintForegroundFraming(ctx, this.seed + 53, 'rgba(10,26,18,0.85)', 24);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
];
