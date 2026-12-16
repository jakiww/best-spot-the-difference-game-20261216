// scenes-workshop.js — World II: The Clockmaker's Workshop. Warm lamplight,
// brass gears, pendulums and a hundred ticking faces; 7 to 8 differences.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintGear, paintClockFace,
  paintCandle, paintHangingLantern, paintGrainAndVignette, paintWoodPlanks,
  paintDustMotesInLight, roundedRectPath, seededRandom, paintArchedWindow,
} from './render.js';

const CLOCK_PALETTE = { rim: '#a87f36', face: '#f2e6c8', tick: '#5a4632', hands: '#33241a', glow: '#ffb84d' };

function paintGrandfatherClock(ctx, x, y, h, pendulumAngle, doorOpen) {
  ctx.fillStyle = '#4a2f1a';
  roundedRectPath(ctx, x - 38, y - h, 76, h, 10); ctx.fill();
  ctx.fillStyle = '#5d3c20';
  roundedRectPath(ctx, x - 32, y - h + 6, 64, h - 12, 8); ctx.fill();
  paintClockFace(ctx, x, y - h + 52, 30, -2.2, 0.9, CLOCK_PALETTE);
  // glass door + pendulum
  ctx.fillStyle = doorOpen ? '#191008' : 'rgba(190,220,255,0.16)';
  roundedRectPath(ctx, x - 24, y - h + 96, 48, h - 128, 8); ctx.fill();
  ctx.save();
  ctx.translate(x, y - h + 100);
  ctx.rotate(pendulumAngle);
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, h - 168); ctx.stroke();
  const g = ctx.createRadialGradient(-6, h - 160, 2, 0, h - 154, 19);
  g.addColorStop(0, '#ffe9a8'); g.addColorStop(1, '#a87f36');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(0, h - 154, 18, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  if (!doorOpen) {
    ctx.strokeStyle = '#33200f'; ctx.lineWidth = 4;
    roundedRectPath(ctx, x - 24, y - h + 96, 48, h - 128, 8); ctx.stroke();
  }
  ctx.fillStyle = '#33200f';
  ctx.fillRect(x - 42, y - 12, 84, 12);
}

function paintToolPegboard(ctx, seed, x, y, w, h, missingTool) {
  ctx.fillStyle = '#5d4630';
  roundedRectPath(ctx, x, y, w, h, 8); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  for (let px = x + 12; px < x + w - 6; px += 18) {
    for (let py = y + 12; py < y + h - 6; py += 18) {
      ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
    }
  }
  const tools = [
    { kind: 'hammer', tx: x + 30, ty: y + 26 },
    { kind: 'wrench', tx: x + 74, ty: y + 26 },
    { kind: 'pliers', tx: x + 118, ty: y + 26 },
    { kind: 'saw', tx: x + 52, ty: y + 92 },
    { kind: 'driver', tx: x + 118, ty: y + 92 },
  ];
  tools.forEach((tool, i) => {
    if (i === missingTool) return;
    ctx.save();
    ctx.translate(tool.tx, tool.ty);
    if (tool.kind === 'hammer') {
      ctx.fillStyle = '#8a5a33'; ctx.fillRect(-4, 8, 8, 44);
      ctx.fillStyle = '#9aa4ae'; roundedRectPath(ctx, -17, -8, 34, 17, 4); ctx.fill();
    } else if (tool.kind === 'wrench') {
      ctx.strokeStyle = '#b9c2cc'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, 46); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, -2, 11, 0.7, Math.PI * 1.75); ctx.stroke();
    } else if (tool.kind === 'pliers') {
      ctx.strokeStyle = '#c25b4b'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-4, 10); ctx.lineTo(-11, 46); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, 10); ctx.lineTo(11, 46); ctx.stroke();
      ctx.fillStyle = '#b9c2cc';
      ctx.beginPath(); ctx.moveTo(-7, 12); ctx.lineTo(0, -14); ctx.lineTo(7, 12); ctx.closePath(); ctx.fill();
    } else if (tool.kind === 'saw') {
      ctx.fillStyle = '#c7ced6';
      ctx.beginPath();
      ctx.moveTo(-38, 0); ctx.lineTo(30, 0); ctx.lineTo(38, 16);
      for (let sx = 34; sx > -38; sx -= 8) ctx.lineTo(sx - 4, 22), ctx.lineTo(sx - 8, 16);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#8a5a33'; roundedRectPath(ctx, 30, -6, 20, 30, 6); ctx.fill();
    } else {
      ctx.fillStyle = '#7a2e35'; roundedRectPath(ctx, -7, -12, 14, 30, 6); ctx.fill();
      ctx.fillStyle = '#b9c2cc'; ctx.fillRect(-3, 18, 6, 30);
    }
    ctx.restore();
  });
}

function paintWorkbench(ctx, x, y, w) {
  ctx.fillStyle = '#6b4a2c';
  ctx.fillRect(x, y, w, 16);
  ctx.fillStyle = 'rgba(255,220,170,0.28)';
  ctx.fillRect(x, y, w, 4);
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(x + 14, y + 16, 14, 88);
  ctx.fillRect(x + w - 28, y + 16, 14, 88);
  ctx.fillRect(x + 14, y + 78, w - 28, 10);
}

function paintPocketWatch(ctx, x, y, r, chainSide) {
  ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(x, y - r - 8);
  ctx.quadraticCurveTo(x + chainSide * 44, y - r - 34, x + chainSide * 78, y - r - 4);
  ctx.stroke();
  paintClockFace(ctx, x, y, r, -0.8, 2.2, CLOCK_PALETTE);
  ctx.fillStyle = '#a87f36';
  ctx.fillRect(x - 6, y - r - 12, 12, 10);
  ctx.beginPath(); ctx.arc(x, y - r - 16, 7, 0, Math.PI * 2); ctx.stroke();
}

export const workshopScenes = [
  {
    id: 'wall-of-clocks',
    world: "The Clockmaker's Workshop",
    title: 'The Wall of Clocks',
    seed: 2201,
    diffs: [
      { id: 'pendulum-swing', x: 84, y: 356, r: 44, label: 'the pendulum swings the other way' },
      { id: 'clock-missing', x: 322, y: 128, r: 44, label: 'a wall clock is missing' },
      { id: 'clock-hands', x: 452, y: 96, r: 42, label: 'the tall clock tells another time' },
      { id: 'lantern-out', x: 196, y: 84, r: 40, label: 'the hanging lantern is dark' },
      { id: 'gear-small', x: 486, y: 300, r: 40, label: 'the small gear shrank' },
      { id: 'mug-color', x: 262, y: 372, r: 34, label: 'the tea mug changes colour' },
      { id: 'key-gone', x: 392, y: 384, r: 34, label: 'the winding key is gone' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 384, [[0, '#3a2a1e'], [1, '#5a4030']]);
      paintWoodPlanks(ctx, 384, 86, '#54381f', '#3a2510');
      // wallpaper diamonds
      ctx.strokeStyle = 'rgba(255,220,170,0.10)';
      ctx.lineWidth = 1.6;
      for (let x = -40; x < PANEL_W + 40; x += 52) {
        for (let y = 0; y < 384; y += 52) {
          ctx.beginPath();
          ctx.moveTo(x + 26, y); ctx.lineTo(x + 52, y + 26);
          ctx.lineTo(x + 26, y + 52); ctx.lineTo(x, y + 26);
          ctx.closePath(); ctx.stroke();
        }
      }
      paintGrandfatherClock(ctx, 84, 448, 372, v.has('pendulum-swing') ? 0.34 : -0.34, false);
      const wallClocks = [
        { x: 226, y: 108, r: 40, h: -1.4, m: 0.4 },
        { x: 322, y: 128, r: 34, h: 0.8, m: -2.4, id: 'clock-missing' },
        { x: 452, y: 96, r: 46, h: v.has('clock-hands') ? 2.6 : -2.8, m: v.has('clock-hands') ? -0.9 : 1.7 },
        { x: 268, y: 216, r: 30, h: 1.9, m: -0.2 },
        { x: 372, y: 226, r: 36, h: -0.4, m: 2.9 },
        { x: 486, y: 206, r: 27, h: 2.2, m: 0.1 },
      ];
      for (const c of wallClocks) {
        if (c.id && v.has(c.id)) {
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.beginPath(); ctx.arc(c.x, c.y, c.r + 3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#c9a24d';
          ctx.beginPath(); ctx.arc(c.x, c.y - c.r - 8, 3.4, 0, Math.PI * 2); ctx.fill();
          continue;
        }
        paintClockFace(ctx, c.x, c.y, c.r, c.h, c.m, CLOCK_PALETTE);
      }
      paintHangingLantern(ctx, 196, 84, 84, '#ffb84d', !v.has('lantern-out'));
      paintGear(ctx, 486, 300, v.has('gear-small') ? 22 : 38, 12, '#c9a24d', '#4a3421', 0.3);
      paintGear(ctx, 424, 330, 24, 10, '#a87f36', '#4a3421', 0.9);
      paintWorkbench(ctx, 196, 392, 300);
      // Sawdust hanging in the lamplight over the bench.
      paintDustMotesInLight(ctx, 421, 330, 300, 190, 110, 52, '#ffd9a0');
      // mug, key, papers, pocket watch on bench
      ctx.fillStyle = v.has('mug-color') ? '#3f7a6e' : '#b04a3f';
      roundedRectPath(ctx, 246, 362, 32, 30, 6); ctx.fill();
      ctx.strokeStyle = v.has('mug-color') ? '#3f7a6e' : '#b04a3f';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(284, 377, 10, -1.2, 1.2); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.65)';
      ctx.lineWidth = 2.6;
      for (const sx of [254, 266]) {
        ctx.beginPath();
        ctx.moveTo(sx, 356);
        ctx.quadraticCurveTo(sx - 5, 344, sx, 332);
        ctx.stroke();
      }
      if (!v.has('key-gone')) {
        ctx.strokeStyle = '#e8c98a'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(378, 380, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(386, 386); ctx.lineTo(408, 388); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(400, 388); ctx.lineTo(400, 398); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(408, 388); ctx.lineTo(408, 396); ctx.stroke();
      }
      ctx.fillStyle = '#e9dcbc';
      ctx.save(); ctx.translate(322, 384); ctx.rotate(-0.08);
      ctx.fillRect(-34, -8, 68, 14);
      ctx.strokeStyle = 'rgba(90,70,50,0.7)'; ctx.lineWidth = 1.6;
      for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-28, -3 + i * 5); ctx.lineTo(24, -3 + i * 5); ctx.stroke(); }
      ctx.restore();
      paintPocketWatch(ctx, 458, 366, 24, -1);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'gear-loft',
    world: "The Clockmaker's Workshop",
    title: 'The Gear Loft',
    seed: 2202,
    diffs: [
      { id: 'big-gear-turn', x: 168, y: 168, r: 62, label: 'the great gear has turned' },
      { id: 'tool-missing', x: 452, y: 128, r: 40, label: 'a tool is missing from the board' },
      { id: 'window-moon', x: 84, y: 96, r: 44, label: 'the moon leaves the window' },
      { id: 'belt-slack', x: 316, y: 210, r: 48, label: 'the drive belt hangs slack' },
      { id: 'candle-count', x: 496, y: 372, r: 40, label: 'one candle of three is gone' },
      { id: 'blueprint-flip', x: 150, y: 366, r: 48, label: 'the blueprint is upside down' },
      { id: 'mouse-gone', x: 352, y: 430, r: 36, label: 'the workshop mouse has slipped away' },
      { id: 'shelf-jar', x: 268, y: 84, r: 36, label: 'the screw jar is empty' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 392, [[0, '#33241a'], [1, '#54402c']]);
      paintWoodPlanks(ctx, 392, 78, '#4e341e', '#35200d');
      // roof beams
      ctx.fillStyle = '#2c1c10';
      for (const bx of [40, 210, 380]) {
        ctx.save(); ctx.translate(bx, 0); ctx.rotate(0.24);
        ctx.fillRect(-13, -30, 26, 150); ctx.restore();
      }
      ctx.fillRect(0, 0, PANEL_W, 16);
      paintArchedWindow(ctx, 34, 40, 100, 168, [[0, '#0d1233'], [1, '#3a3a6e']], '#6e4f22', 2);
      if (!v.has('window-moon')) {
        radialGlow(ctx, 84, 96, 44, '#ffe9b8', 0.6);
        ctx.fillStyle = '#f7e3ae';
        ctx.beginPath(); ctx.arc(84, 96, 19, 0, Math.PI * 2); ctx.fill();
      }
      // shelf with jars
      ctx.fillStyle = '#4a2f1a';
      ctx.fillRect(216, 108, 150, 10);
      const jars = [238, 268, 300, 332];
      jars.forEach((jx, i) => {
        ctx.fillStyle = 'rgba(190,220,235,0.34)';
        roundedRectPath(ctx, jx - 13, 66, 26, 42, 6); ctx.fill();
        if (!(i === 1 && v.has('shelf-jar'))) {
          ctx.fillStyle = ['#c9a24d', '#9aa4ae', '#b04a3f', '#5fb2a5'][i];
          const rnd = seededRandom(300 + i);
          for (let s = 0; s < 9; s++) {
            ctx.beginPath();
            ctx.arc(jx - 8 + rnd() * 16, 84 + rnd() * 20, 3.4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.fillStyle = '#8a6a3b';
        ctx.fillRect(jx - 14, 60, 28, 8);
      });
      // gear train + belt
      paintGear(ctx, 168, 168, 74, 16, '#c9a24d', '#3a2a1c', v.has('big-gear-turn') ? 0.55 : 0.05);
      paintGear(ctx, 262, 236, 44, 12, '#a87f36', '#3a2a1c', 0.4);
      paintGear(ctx, 352, 196, 34, 11, '#b98a44', '#3a2a1c', 1.0);
      ctx.strokeStyle = '#241708';
      ctx.lineWidth = 9;
      ctx.beginPath();
      if (v.has('belt-slack')) {
        ctx.moveTo(196, 112);
        ctx.quadraticCurveTo(300, 268, 372, 168);
      } else {
        ctx.moveTo(196, 112);
        ctx.lineTo(372, 168);
      }
      ctx.stroke();
      paintToolPegboard(ctx, 5, 396, 76, 148, 148, v.has('tool-missing') ? 1 : -1);
      // bench with blueprint
      paintWorkbench(ctx, 56, 392, 330);
      ctx.save();
      ctx.translate(150, 372);
      ctx.rotate(v.has('blueprint-flip') ? Math.PI : -0.05);
      ctx.fillStyle = '#2c4a72';
      ctx.fillRect(-72, -26, 144, 52);
      ctx.strokeStyle = 'rgba(220,240,255,0.9)';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(-34, 0, 19, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(22, -4, 13, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-58, 18); ctx.lineTo(58, 18); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(44, -20); ctx.lineTo(44, 14); ctx.stroke();
      ctx.restore();
      paintGear(ctx, 292, 368, 21, 10, '#c9a24d', '#4a3421', 0.7);
      paintPocketWatch(ctx, 340, 366, 20, 1);
      // candles trio
      paintCandle(ctx, 462, 404, 44, true);
      if (!v.has('candle-count')) paintCandle(ctx, 496, 404, 62, true);
      paintCandle(ctx, 528, 404, 34, true);
      ctx.fillStyle = '#3d2a18';
      ctx.fillRect(438, 404, 110, 10);
      ctx.fillRect(452, 414, 10, 40);
      ctx.fillRect(524, 414, 10, 40);
      // mouse
      if (!v.has('mouse-gone')) {
        ctx.fillStyle = '#8d8578';
        ctx.beginPath(); ctx.ellipse(352, 436, 21, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(372, 430, 9, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(366, 420, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#d9a7a0';
        ctx.beginPath(); ctx.arc(366, 420, 3.4, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#c9a7a0'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(332, 440);
        ctx.quadraticCurveTo(306, 446, 296, 428);
        ctx.stroke();
        ctx.fillStyle = '#1d1526';
        ctx.beginPath(); ctx.arc(376, 429, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      // moonlight shaft from the arched window, dust turning inside it
      ctx.save();
      const shaft = ctx.createLinearGradient(60, 60, 330, 392);
      shaft.addColorStop(0, 'rgba(190,220,255,0.20)');
      shaft.addColorStop(1, 'rgba(190,220,255,0)');
      ctx.fillStyle = shaft;
      ctx.beginPath();
      ctx.moveTo(44, 52); ctx.lineTo(126, 52); ctx.lineTo(356, 392); ctx.lineTo(150, 392);
      ctx.closePath(); ctx.fill();
      ctx.restore();
      paintDustMotesInLight(ctx, 2202, 210, 230, 130, 130, 46, '#ffe9b8');
      // hanging chains with hooks and a spare pendulum bob
      ctx.strokeStyle = 'rgba(30,20,12,0.9)';
      ctx.lineWidth = 3;
      for (const [cx, len] of [[196, 74], [404, 58], [516, 92]]) {
        ctx.setLineDash([7, 6]);
        ctx.beginPath(); ctx.moveTo(cx, 14); ctx.lineTo(cx, 14 + len); ctx.stroke();
        ctx.setLineDash([]);
        ctx.beginPath(); ctx.arc(cx, 22 + len, 9, 0.4, Math.PI * 1.5); ctx.stroke();
      }
      const bobGrad = ctx.createRadialGradient(398, 84, 2, 404, 92, 17);
      bobGrad.addColorStop(0, '#ffe9a8'); bobGrad.addColorStop(1, '#a87f36');
      ctx.fillStyle = bobGrad;
      ctx.beginPath(); ctx.arc(404, 92, 15, 0, Math.PI * 2); ctx.fill();
      // woven rug + scattered floor gears
      ctx.fillStyle = '#6e3040';
      ctx.beginPath(); ctx.ellipse(250, 448, 190, 24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(250, 448, 168, 18, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(250, 448, 120, 12, 0, 0, Math.PI * 2); ctx.stroke();
      paintGear(ctx, 96, 442, 17, 10, '#8a6a3b', '#4e341e', 0.4);
      paintGear(ctx, 428, 450, 13, 9, '#a87f36', '#4e341e', 1.1);
      // cobweb in the high corner
      ctx.strokeStyle = 'rgba(240,235,220,0.4)';
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 5; i++) {
        const a = (i / 4) * Math.PI * 0.5;
        ctx.beginPath();
        ctx.moveTo(560, 0);
        ctx.lineTo(560 - Math.cos(a) * 86, Math.sin(a) * 86);
        ctx.stroke();
      }
      for (const r of [26, 48, 70]) {
        ctx.beginPath(); ctx.arc(560, 0, r, Math.PI * 0.5, Math.PI); ctx.stroke();
      }
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'midnight-repairs',
    world: "The Clockmaker's Workshop",
    title: 'Midnight Repairs',
    seed: 2203,
    diffs: [
      { id: 'door-open', x: 472, y: 300, r: 52, label: 'the clock door stands open' },
      { id: 'lamp-color', x: 120, y: 120, r: 48, label: 'the lamp shade changes colour' },
      { id: 'glasses-gone', x: 238, y: 382, r: 38, label: 'the spectacles are gone' },
      { id: 'cat-tail', x: 96, y: 424, r: 42, label: 'the cat curls its tail the other way' },
      { id: 'poster-clock', x: 300, y: 110, r: 46, label: 'the poster clock loses a hand' },
      { id: 'screwdriver', x: 356, y: 386, r: 38, label: 'the screwdriver turns around' },
      { id: 'plant-bloom', x: 180, y: 262, r: 42, label: 'the bench plant blooms' },
      { id: 'curtain-tie', x: 520, y: 150, r: 40, label: 'the curtain is tied back' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 392, [[0, '#2e2130'], [1, '#4a3644']]);
      paintWoodPlanks(ctx, 392, 78, '#4a2f22', '#301c10');
      // rug
      ctx.fillStyle = '#6e2438';
      ctx.beginPath(); ctx.ellipse(280, 446, 220, 26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(280, 446, 196, 20, 0, 0, Math.PI * 2); ctx.stroke();
      // poster of a clock
      ctx.fillStyle = '#e9dcbc';
      ctx.fillRect(252, 48, 96, 128);
      ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 3;
      ctx.strokeRect(252, 48, 96, 128);
      paintClockFace(ctx, 300, 110, 36, -1.1, v.has('poster-clock') ? -1.1 : 1.4, CLOCK_PALETTE);
      ctx.fillStyle = '#5a4632';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('TEMPVS FVGIT', 300, 166);
      // window + curtain right
      paintArchedWindow(ctx, 392, 36, 118, 190, [[0, '#0d1233'], [1, '#3a3a6e']], '#6e4f22', 2);
      ctx.fillStyle = '#274b63';
      if (v.has('curtain-tie')) {
        ctx.beginPath();
        ctx.moveTo(510, 30); ctx.lineTo(478, 30);
        ctx.quadraticCurveTo(492, 130, 478, 196);
        ctx.lineTo(510, 226); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#e8c98a';
        ctx.fillRect(476, 150, 26, 8);
      } else {
        ctx.beginPath();
        ctx.moveTo(510, 30); ctx.lineTo(452, 30);
        for (let y = 30; y <= 226; y += 16) ctx.lineTo(452 + Math.sin(y * 0.12) * 6, y);
        ctx.lineTo(510, 226); ctx.closePath(); ctx.fill();
      }
      // desk lamp
      radialGlow(ctx, 120, 140, 130, '#ffb84d', 0.5);
      ctx.strokeStyle = '#241a10'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(74, 392); ctx.lineTo(96, 196); ctx.lineTo(120, 140); ctx.stroke();
      ctx.fillStyle = v.has('lamp-color') ? '#3f7a6e' : '#b04a3f';
      ctx.beginPath();
      ctx.moveTo(82, 150); ctx.lineTo(158, 150); ctx.lineTo(140, 104); ctx.lineTo(100, 104);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff0c0';
      ctx.beginPath(); ctx.ellipse(120, 152, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#241a10';
      ctx.beginPath(); ctx.ellipse(74, 396, 30, 8, 0, 0, Math.PI * 2); ctx.fill();
      // bench plant
      ctx.fillStyle = '#8a4a33';
      ctx.beginPath();
      ctx.moveTo(158, 330); ctx.lineTo(202, 330); ctx.lineTo(194, 366); ctx.lineTo(166, 366);
      ctx.closePath(); ctx.fill();
      const rnd = seededRandom(88);
      for (let i = 0; i < 9; i++) {
        const a = -Math.PI / 2 + (rnd() - 0.5) * 1.8;
        const len = 42 + rnd() * 44;
        const tx = 180 + Math.cos(a) * len;
        const ty = 330 + Math.sin(a) * len;
        ctx.strokeStyle = '#3f7a4e'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(180, 330);
        ctx.quadraticCurveTo(180 + Math.cos(a) * len * 0.5, 330 + Math.sin(a) * len * 0.75, tx, ty);
        ctx.stroke();
        ctx.fillStyle = '#4d9a5e';
        ctx.beginPath(); ctx.ellipse(tx, ty, 11, 5.4, a, 0, Math.PI * 2); ctx.fill();
        if (v.has('plant-bloom') && i % 3 === 0) {
          ctx.fillStyle = '#e88bb0';
          for (let p = 0; p < 5; p++) {
            const pa = (p / 5) * Math.PI * 2;
            ctx.beginPath(); ctx.arc(tx + Math.cos(pa) * 6, ty + Math.sin(pa) * 6, 5.2, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#ffe9a8';
          ctx.beginPath(); ctx.arc(tx, ty, 3.8, 0, Math.PI * 2); ctx.fill();
        }
      }
      paintWorkbench(ctx, 130, 392, 300);
      paintDustMotesInLight(ctx, 977, 280, 280, 220, 130, 58, '#ffcf96');
      // open clock movement on bench
      paintGear(ctx, 300, 356, 30, 12, '#c9a24d', '#4a3421', 0.2);
      paintGear(ctx, 344, 372, 19, 10, '#a87f36', '#4a3421', 0.8);
      paintClockFace(ctx, 252, 360, 24, 0.4, -1.8, CLOCK_PALETTE);
      if (!v.has('glasses-gone')) {
        ctx.strokeStyle = '#2c2118'; ctx.lineWidth = 3.4;
        ctx.beginPath(); ctx.arc(224, 384, 13, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(254, 384, 13, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(237, 382); ctx.lineTo(241, 382); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(211, 380); ctx.lineTo(196, 372); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(267, 380); ctx.lineTo(282, 372); ctx.stroke();
      }
      ctx.save();
      ctx.translate(356, 386);
      ctx.rotate(v.has('screwdriver') ? Math.PI : 0.12);
      ctx.fillStyle = '#7a2e35'; roundedRectPath(ctx, -30, -7, 34, 14, 6); ctx.fill();
      ctx.fillStyle = '#b9c2cc'; ctx.fillRect(4, -3, 34, 6);
      ctx.restore();
      // grandfather clock right, door state
      paintGrandfatherClock(ctx, 472, 448, 300, -0.2, v.has('door-open'));
      // sleeping cat left
      ctx.fillStyle = '#5a4632';
      ctx.beginPath(); ctx.ellipse(96, 432, 40, 19, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(130, 424, 15, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(120, 414); ctx.lineTo(122, 400); ctx.lineTo(130, 412);
      ctx.moveTo(134, 412); ctx.lineTo(142, 400); ctx.lineTo(143, 415);
      ctx.fill();
      ctx.strokeStyle = '#5a4632'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath();
      if (v.has('cat-tail')) {
        ctx.moveTo(60, 438);
        ctx.quadraticCurveTo(24, 430, 30, 402);
      } else {
        ctx.moveTo(60, 440);
        ctx.quadraticCurveTo(96, 456, 132, 444);
      }
      ctx.stroke();
      ctx.strokeStyle = '#2c1c10'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(134, 424, 5, 0.3, Math.PI - 0.3); ctx.stroke();
      ctx.fillStyle = 'rgba(255,240,210,0.8)';
      ctx.font = 'italic 17px Georgia, serif';
      ctx.fillText('z', 152, 404);
      ctx.font = 'italic 13px Georgia, serif';
      ctx.fillText('z', 164, 390);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
];
