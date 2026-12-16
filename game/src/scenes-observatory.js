// scenes-observatory.js — World I: The Observatory. Three starlit scenes,
// 5 to 7 differences each. draw(ctx, v) paints the plain picture when v is
// empty and the drifted picture when v holds the difference ids.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintStarfield, paintMoon,
  paintCloudBank, paintHillSilhouette, paintPineForest, paintGear,
  paintClockFace, paintCandle, paintOwl, paintGrainAndVignette,
  paintWoodPlanks, paintDustMotesInLight, roundedRectPath, seededRandom,
} from './render.js';

function paintDomeRoof(ctx, cx, baseY, radius, color, slitOpen) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(cx, baseY, radius, Math.PI, 0);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(190,220,255,0.20)';
  ctx.lineWidth = 2;
  for (let i = 1; i < 6; i++) {
    const a = Math.PI + (i / 6) * Math.PI;
    ctx.beginPath();
    ctx.moveTo(cx, baseY);
    ctx.lineTo(cx + Math.cos(a) * radius, baseY + Math.sin(a) * radius);
    ctx.stroke();
  }
  if (slitOpen) {
    ctx.fillStyle = '#0b1026';
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(-0.62);
    ctx.fillRect(-13, -radius - 4, 26, radius * 0.92);
    ctx.restore();
  }
}

function paintTelescope(ctx, x, y, angle, tubeColor, lensGlow) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = '#2c2118';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (const spread of [-0.5, 0, 0.5]) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.sin(spread) * 74, 96);
    ctx.stroke();
  }
  ctx.rotate(angle);
  const grad = ctx.createLinearGradient(0, -20, 0, 20);
  grad.addColorStop(0, '#e8c98a');
  grad.addColorStop(0.5, tubeColor);
  grad.addColorStop(1, '#6e4f22');
  ctx.fillStyle = grad;
  roundedRectPath(ctx, -118, -19, 236, 38, 12); ctx.fill();
  ctx.fillStyle = '#3a2a16';
  for (const ringX of [-96, -30, 44, 104]) ctx.fillRect(ringX, -22, 9, 44);
  ctx.fillStyle = lensGlow ? '#bfe6ff' : '#274b63';
  ctx.beginPath(); ctx.ellipse(120, 0, 7, 17, 0, 0, Math.PI * 2); ctx.fill();
  if (lensGlow) radialGlow(ctx, 128, 0, 46, '#9fd4ff', 0.65);
  ctx.fillStyle = '#241a10';
  roundedRectPath(ctx, -140, -8, 26, 16, 5); ctx.fill();
  ctx.restore();
}

function paintConstellation(ctx, points, color, missingIndex) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.save();
  ctx.globalAlpha = 0.75;
  ctx.beginPath();
  points.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  ctx.restore();
  points.forEach(([x, y], i) => {
    if (i === missingIndex) return;
    radialGlow(ctx, x, y, 15, '#cfe8ff', 0.8);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x, y, 3.1, 0, Math.PI * 2); ctx.fill();
  });
}

export const observatoryScenes = [
  {
    id: 'dome-at-midnight',
    world: 'The Observatory',
    title: 'The Dome at Midnight',
    seed: 1101,
    diffs: [
      { id: 'moon-crescent', x: 462, y: 84, r: 44, label: 'the moon thins to a crescent' },
      { id: 'comet-gone', x: 128, y: 96, r: 40, label: 'the comet has vanished' },
      { id: 'dome-slit', x: 252, y: 196, r: 46, label: 'the dome slit is shut' },
      { id: 'window-dark', x: 158, y: 352, r: 34, label: 'a tower window goes dark' },
      { id: 'owl-awake', x: 452, y: 330, r: 36, label: 'the owl opens its eyes' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#0a0f2e'], [0.45, '#1b2452'], [0.78, '#3a3a6e'], [1, '#5a4470'],
      ]);
      paintStarfield(ctx, 41, 210, 330, '#dfeaff');
      // Milky-way band: a seeded diagonal wash of faint stars so the
      // upper-left sky is not empty at thumbnail size.
      paintDustMotesInLight(ctx, 1231, 190, 120, 230, 62, 90, '#bcd4ff');
      paintMoon(ctx, 462, 84, 34, v.has('moon-crescent'));
      if (!v.has('comet-gone')) {
        const tail = ctx.createLinearGradient(70, 60, 150, 108);
        tail.addColorStop(0, 'rgba(160,220,255,0)');
        tail.addColorStop(1, 'rgba(210,240,255,0.9)');
        ctx.strokeStyle = tail;
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(74, 62); ctx.lineTo(140, 102); ctx.stroke();
        radialGlow(ctx, 146, 106, 30, '#cfeeff', 0.9);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(146, 106, 5, 0, Math.PI * 2); ctx.fill();
      }
      paintCloudBank(ctx, 7, 300, '#2a2c58', 0.55);
      paintHillSilhouette(ctx, 13, 396, 44, '#232046');
      paintPineForest(ctx, 19, 442, '#171233', 30);
      // observatory tower
      ctx.fillStyle = '#4c4266';
      ctx.fillRect(196, 268, 168, 202);
      ctx.fillStyle = '#5d5180';
      ctx.fillRect(196, 268, 26, 202);
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      for (let y = 292; y < 470; y += 30) ctx.fillRect(196, y, 168, 3);
      paintDomeRoof(ctx, 280, 272, 104, '#6a5f92', !v.has('dome-slit'));
      ctx.fillStyle = '#e8c98a';
      ctx.beginPath(); ctx.arc(280, 164, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e8c98a'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(280, 164); ctx.lineTo(280, 186); ctx.stroke();
      // tower windows
      const windows = [[228, 316], [308, 316], [228, 384], [308, 384]];
      windows.forEach(([wx, wy], i) => {
        const dark = i === 2 && v.has('window-dark');
        if (!dark) radialGlow(ctx, wx + 13, wy + 19, 42, '#ffb84d', 0.5);
        ctx.fillStyle = dark ? '#191430' : '#ffc46b';
        roundedRectPath(ctx, wx, wy, 26, 38, 12); ctx.fill();
        ctx.strokeStyle = '#2c2447'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(wx + 13, wy); ctx.lineTo(wx + 13, wy + 38); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(wx, wy + 19); ctx.lineTo(wx + 26, wy + 19); ctx.stroke();
      });
      // door + path lanterns
      ctx.fillStyle = '#2e1f14';
      roundedRectPath(ctx, 262, 404, 38, 66, 16); ctx.fill();
      ctx.fillStyle = '#e8c98a';
      ctx.beginPath(); ctx.arc(292, 440, 3.4, 0, Math.PI * 2); ctx.fill();
      for (const lx of [216, 348]) {
        radialGlow(ctx, lx, 438, 34, '#ffb84d', 0.55);
        ctx.fillStyle = '#ffd98a';
        roundedRectPath(ctx, lx - 7, 428, 14, 19, 4); ctx.fill();
        ctx.fillStyle = '#241a10';
        ctx.fillRect(lx - 9, 424, 18, 5);
      }
      // owl on branch
      ctx.strokeStyle = '#241a2e'; ctx.lineWidth = 9; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(560, 386); ctx.quadraticCurveTo(500, 362, 428, 366); ctx.stroke();
      paintOwl(ctx, 452, 330, 1.05, '#6b4a2f', v.has('owl-awake'));
      // aurora ribbons over the hills — the sky earns its keep
      for (const [offset, color, alpha] of [[0, '#5ad9a8', 0.20], [26, '#6ab8e8', 0.15], [52, '#b89ae8', 0.12]]) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(-20, 210 + offset);
        for (let x = -20; x <= 580; x += 60) {
          ctx.quadraticCurveTo(x + 30, 168 + offset + Math.sin(x * 0.02 + offset) * 22, x + 60, 204 + offset);
        }
        for (let x = 580; x >= -20; x -= 60) {
          ctx.quadraticCurveTo(x - 30, 236 + offset + Math.sin(x * 0.02 + offset) * 18, x - 60, 248 + offset);
        }
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      // a second, smaller dome on the far hill
      ctx.fillStyle = '#352c56';
      ctx.fillRect(56, 348, 74, 66);
      ctx.beginPath(); ctx.arc(93, 350, 44, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffc46b';
      roundedRectPath(ctx, 84, 372, 17, 26, 8); ctx.fill();
      // fence line + stepping stones up to the tower door
      ctx.strokeStyle = '#241a38';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 446); ctx.lineTo(196, 436); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(364, 436); ctx.lineTo(560, 448); ctx.stroke();
      for (let x = 12; x < 196; x += 34) {
        ctx.beginPath(); ctx.moveTo(x, 428); ctx.lineTo(x, 458); ctx.stroke();
      }
      for (let x = 380; x < 560; x += 34) {
        ctx.beginPath(); ctx.moveTo(x, 430); ctx.lineTo(x, 460); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(220,215,240,0.5)';
      for (const [sx, sy, sr] of [[280, 462, 20], [272, 478, 24], [284, 492, 27]]) {
        ctx.beginPath(); ctx.ellipse(sx, sy - 14, sr, 6, 0, 0, Math.PI * 2); ctx.fill();
      }
      paintDustMotesInLight(ctx, 1101, 280, 330, 180, 110, 34, '#ffd98a');
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'telescope-terrace',
    world: 'The Observatory',
    title: 'The Telescope Terrace',
    seed: 1102,
    diffs: [
      { id: 'lens-dark', x: 392, y: 128, r: 42, label: 'the great lens stops glowing' },
      { id: 'constellation-star', x: 120, y: 150, r: 38, label: 'a constellation star is missing' },
      { id: 'candle-out', x: 96, y: 368, r: 36, label: 'the candle has blown out' },
      { id: 'chart-rolled', x: 452, y: 372, r: 44, label: 'the star chart is rolled shut' },
      { id: 'gear-turned', x: 496, y: 252, r: 42, label: 'the brass gear has turned' },
      { id: 'cat-moved', x: 210, y: 420, r: 40, label: 'the cat has changed its seat' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#0d1233'], [0.55, '#232a5e'], [1, '#46386e'],
      ]);
      paintStarfield(ctx, 97, 260, 300, '#e6f0ff');
      paintMoon(ctx, 76, 70, 24, false);
      paintConstellation(ctx,
        [[58, 196], [120, 150], [176, 176], [224, 122], [286, 148]],
        'rgba(170,210,255,0.8)', v.has('constellation-star') ? 1 : -1);
      paintHillSilhouette(ctx, 23, 356, 36, '#262052');
      paintPineForest(ctx, 29, 392, '#1a1440', 24);
      paintWoodPlanks(ctx, 388, 82, '#4a3421', '#33220f');
      // balustrade
      ctx.fillStyle = '#3a2a1c';
      ctx.fillRect(0, 372, PANEL_W, 9);
      for (let x = 14; x < PANEL_W; x += 44) ctx.fillRect(x, 381, 9, 30);
      paintTelescope(ctx, 300, 268, -0.52, '#b98a44', !v.has('lens-dark'));
      paintGear(ctx, 496, 252, 40, 12, '#c9a24d', '#3a2c5e', v.has('gear-turned') ? 0.9 : 0.15);
      paintGear(ctx, 448, 300, 24, 10, '#a87f36', '#332857', 0.4);
      // side table with candle + chart
      ctx.fillStyle = '#3d2a18';
      ctx.fillRect(52, 384, 108, 10);
      ctx.fillRect(62, 394, 9, 52);
      ctx.fillRect(142, 394, 9, 52);
      paintCandle(ctx, 96, 384, 34, !v.has('candle-out'));
      ctx.fillStyle = '#7a2e35';
      roundedRectPath(ctx, 116, 366, 34, 18, 3); ctx.fill();
      ctx.fillStyle = '#e8dcc0';
      ctx.fillRect(120, 370, 26, 3);
      // star chart easel
      ctx.strokeStyle = '#2c2118'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(412, 452); ctx.lineTo(452, 330); ctx.lineTo(492, 452); ctx.stroke();
      if (v.has('chart-rolled')) {
        ctx.fillStyle = '#d9c69a';
        roundedRectPath(ctx, 404, 352, 96, 20, 10); ctx.fill();
        ctx.fillStyle = '#8a6a3b';
        ctx.fillRect(444, 350, 8, 24);
      } else {
        ctx.fillStyle = '#e9dcbc';
        roundedRectPath(ctx, 404, 322, 96, 104, 5); ctx.fill();
        ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 2.4;
        ctx.strokeRect(412, 330, 80, 88);
        paintConstellation(ctx,
          [[424, 396], [444, 362], [466, 384], [482, 348]],
          'rgba(70,60,120,0.75)', -1);
        ctx.fillStyle = '#b98a44';
        ctx.beginPath(); ctx.arc(432, 344, 7, 0, Math.PI * 2); ctx.fill();
      }
      // cat silhouette
      const catX = v.has('cat-moved') ? 258 : 210;
      ctx.fillStyle = '#14101f';
      ctx.beginPath(); ctx.ellipse(catX, 428, 26, 15, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(catX + 24, 414, 12, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(catX + 15, 406); ctx.lineTo(catX + 18, 392); ctx.lineTo(catX + 24, 404);
      ctx.moveTo(catX + 28, 404); ctx.lineTo(catX + 34, 392); ctx.lineTo(catX + 35, 407);
      ctx.fill();
      ctx.strokeStyle = '#14101f'; ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(catX - 24, 430);
      ctx.quadraticCurveTo(catX - 48, 424, catX - 44, 398);
      ctx.stroke();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(catX + 28, 413, 2.2, 0, Math.PI * 2); ctx.fill();
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'orrery-room',
    world: 'The Observatory',
    title: 'The Orrery Room',
    seed: 1103,
    diffs: [
      { id: 'planet-red', x: 392, y: 168, r: 36, label: 'the outer planet turns red' },
      { id: 'planet-gone', x: 168, y: 128, r: 34, label: 'the small planet is gone' },
      { id: 'clock-hands', x: 84, y: 110, r: 44, label: 'the wall clock shows another hour' },
      { id: 'curtain-closed', x: 472, y: 130, r: 48, label: 'the curtain is drawn' },
      { id: 'globe-tilt', x: 452, y: 356, r: 44, label: 'the globe tilts the other way' },
      { id: 'book-color', x: 120, y: 392, r: 38, label: 'the great atlas changes colour' },
      { id: 'lamp-dim', x: 280, y: 66, r: 40, label: 'the hanging lamp dims' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 380, [
        [0, '#2c2340'], [1, '#453258'],
      ]);
      paintWoodPlanks(ctx, 380, 90, '#503722', '#38240f');
      // tall window with night sky
      ctx.save();
      roundedRectPath(ctx, 420, 44, 104, 196, 46);
      ctx.clip();
      verticalGradient(ctx, 420, 44, 104, 196, [[0, '#0a0f2e'], [1, '#2c3468']]);
      paintStarfield(ctx, 55, 60, 240, '#dfeaff');
      paintMoon(ctx, 492, 92, 17, false);
      ctx.restore();
      ctx.strokeStyle = '#6e4f22'; ctx.lineWidth = 7;
      roundedRectPath(ctx, 420, 44, 104, 196, 46); ctx.stroke();
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(472, 46); ctx.lineTo(472, 240); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(420, 142); ctx.lineTo(524, 142); ctx.stroke();
      // curtain
      ctx.fillStyle = '#6e2438';
      const curtainW = v.has('curtain-closed') ? 108 : 34;
      ctx.beginPath();
      ctx.moveTo(524, 36);
      ctx.lineTo(524 - curtainW, 36);
      for (let y = 36; y <= 252; y += 18) {
        ctx.lineTo(524 - curtainW + Math.sin(y * 0.11) * 7, y);
      }
      ctx.lineTo(524, 252);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = 'rgba(255,190,170,0.18)';
      for (let i = 0; i < 4; i++) ctx.fillRect(524 - curtainW + 8 + i * (curtainW / 4), 40, 5, 208);
      ctx.fillStyle = '#c9a24d';
      ctx.fillRect(408, 30, 128, 7);
      // hanging lamp
      ctx.strokeStyle = '#1d1526'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(280, 0); ctx.lineTo(280, 44); ctx.stroke();
      if (!v.has('lamp-dim')) radialGlow(ctx, 280, 74, 120, '#ffb84d', 0.55);
      // Dust turning in the lamp light — same specks both panels.
      paintDustMotesInLight(ctx, 733, 280, 130, 130, 105, 46, '#ffe2ae');
      ctx.fillStyle = v.has('lamp-dim') ? '#6a5a48' : '#ffd98a';
      ctx.beginPath();
      ctx.moveTo(248, 78); ctx.lineTo(312, 78); ctx.lineTo(294, 44); ctx.lineTo(266, 44);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = v.has('lamp-dim') ? '#4a3f30' : '#fff0c0';
      ctx.beginPath(); ctx.ellipse(280, 82, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
      // wall clock
      paintClockFace(ctx, 84, 110, 46,
        v.has('clock-hands') ? 0.6 : -1.9,
        v.has('clock-hands') ? 2.8 : -0.5,
        { rim: '#c9a24d', face: '#f2e6c8', tick: '#5a4632', hands: '#33241a', glow: '#ffb84d' });
      // orrery table
      ctx.fillStyle = '#3d2a18';
      ctx.fillRect(118, 356, 324, 14);
      ctx.fillRect(140, 370, 12, 76);
      ctx.fillRect(408, 370, 12, 76);
      ctx.fillStyle = '#5a3d20';
      ctx.fillRect(118, 356, 324, 4);
      const cx = 280; const cy = 262;
      ctx.strokeStyle = 'rgba(220,190,130,0.55)';
      for (const orbit of [58, 96, 134]) {
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.ellipse(cx, cy, orbit, orbit * 0.42, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx, cy + 16); ctx.lineTo(cx, 356); ctx.stroke();
      radialGlow(ctx, cx, cy, 66, '#ffb84d', 0.8);
      ctx.fillStyle = '#ffcf6e';
      ctx.beginPath(); ctx.arc(cx, cy, 21, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.beginPath(); ctx.arc(cx - 6, cy - 6, 8, 0, Math.PI * 2); ctx.fill();
      const planets = [
        { x: 222, y: 286, r: 10, color: '#7fb2d9', id: null },
        { x: 168, y: 128, r: 13, color: '#c9a2d9', id: 'planet-gone' },
        { x: 392, y: 168, r: 17, color: v.has('planet-red') ? '#d95f4b' : '#5fb2a5', id: null },
        { x: 338, y: 308, r: 12, color: '#e0b45f', id: null },
      ];
      for (const p of planets) {
        if (p.id && v.has(p.id)) continue;
        ctx.strokeStyle = 'rgba(200,170,110,0.8)';
        ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
        const g = ctx.createRadialGradient(p.x - p.r * 0.4, p.y - p.r * 0.4, 2, p.x, p.y, p.r);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.35, p.color);
        g.addColorStop(1, 'rgba(10,8,24,0.85)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      // ringed planet detail
      ctx.strokeStyle = 'rgba(240,220,170,0.85)';
      ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.ellipse(392, 168, 30, 9, -0.35, 0, Math.PI * 2); ctx.stroke();
      // great atlas on lectern
      ctx.fillStyle = '#2c2118';
      ctx.fillRect(104, 408, 10, 40);
      ctx.save();
      ctx.translate(120, 392);
      ctx.rotate(-0.16);
      ctx.fillStyle = v.has('book-color') ? '#274b63' : '#7a2e35';
      roundedRectPath(ctx, -42, -16, 84, 34, 5); ctx.fill();
      ctx.fillStyle = '#e9dcbc';
      ctx.fillRect(-38, -12, 76, 5);
      ctx.fillStyle = '#e8c98a';
      ctx.beginPath(); ctx.arc(0, 1, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // globe
      ctx.save();
      ctx.translate(452, 356);
      ctx.rotate(v.has('globe-tilt') ? 0.42 : -0.42);
      const gg = ctx.createRadialGradient(-14, -16, 4, 0, 0, 44);
      gg.addColorStop(0, '#bfe0d9');
      gg.addColorStop(0.55, '#4d8a7a');
      gg.addColorStop(1, '#1d4038');
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.arc(0, 0, 42, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d9c69a';
      const rnd = seededRandom(77);
      for (let i = 0; i < 7; i++) {
        ctx.beginPath();
        ctx.ellipse((rnd() - 0.5) * 58, (rnd() - 0.5) * 58, 9 + rnd() * 13, 6 + rnd() * 9, rnd() * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(0, 0, 48, Math.PI * 0.65, Math.PI * 1.5); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#3d2a18';
      ctx.fillRect(446, 402, 12, 34);
      ctx.fillRect(420, 434, 64, 9);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
];
