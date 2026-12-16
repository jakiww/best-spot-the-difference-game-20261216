// scenes-library.js — World III: The Map Library. Atlas shelves, rolled
// charts, a reading lamp and one very opinionated owl; 8 to 10 differences.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintBookshelfRow,
  paintCandle, paintHangingLantern, paintOwl, paintGrainAndVignette,
  paintWoodPlanks, paintDustMotesInLight, roundedRectPath, seededRandom,
  paintArchedWindow, paintClockFace,
} from './render.js';

const BOOK_COLORS = ['#7a2e35', '#274b63', '#3f6e4e', '#8a6a3b', '#5a3d6e', '#a85f33', '#33555e', '#93455c'];

function paintLadder(ctx, x, topY, bottomY, lean) {
  ctx.save();
  ctx.translate(x, bottomY);
  ctx.rotate(lean);
  ctx.strokeStyle = '#6b4a2c';
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  const h = bottomY - topY;
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(-24, -h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(24, 0); ctx.lineTo(24, -h); ctx.stroke();
  ctx.lineWidth = 6;
  for (let y = -34; y > -h + 10; y -= 42) {
    ctx.beginPath(); ctx.moveTo(-24, y); ctx.lineTo(24, y); ctx.stroke();
  }
  ctx.restore();
}

function paintRolledScrolls(ctx, x, y, count, ribbonColor) {
  for (let i = 0; i < count; i++) {
    const sx = x + i * 30;
    const sh = 74 + (i % 3) * 16;
    ctx.fillStyle = '#e3d3ac';
    roundedRectPath(ctx, sx - 11, y - sh, 22, sh, 9); ctx.fill();
    ctx.fillStyle = 'rgba(150,120,80,0.45)';
    ctx.fillRect(sx + 4, y - sh + 6, 4, sh - 12);
    ctx.fillStyle = ribbonColor;
    ctx.fillRect(sx - 11, y - sh * 0.55, 22, 8);
    ctx.fillStyle = '#f4ead0';
    ctx.beginPath(); ctx.ellipse(sx, y - sh, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#b39a6a'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(sx, y - sh, 6, 2.8, 0, 0, Math.PI * 2); ctx.stroke();
  }
}

function paintWorldMap(ctx, x, y, w, h, pinAt, missingIsland) {
  ctx.fillStyle = '#e6d7b4';
  roundedRectPath(ctx, x, y, w, h, 6); ctx.fill();
  ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 3;
  roundedRectPath(ctx, x, y, w, h, 6); ctx.stroke();
  ctx.save();
  roundedRectPath(ctx, x + 4, y + 4, w - 8, h - 8, 5);
  ctx.clip();
  ctx.fillStyle = '#b8d0d4';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(90,130,150,0.4)';
  ctx.lineWidth = 1.4;
  for (let gx = x + 24; gx < x + w; gx += 34) {
    ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke();
  }
  for (let gy = y + 22; gy < y + h; gy += 30) {
    ctx.beginPath(); ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); ctx.stroke();
  }
  const rnd = seededRandom(4242);
  ctx.fillStyle = '#c9b183';
  ctx.strokeStyle = '#8a6a3b';
  for (let land = 0; land < 5; land++) {
    if (land === missingIsland) continue;
    const lx = x + 30 + rnd() * (w - 90);
    const ly = y + 26 + rnd() * (h - 60);
    ctx.beginPath();
    for (let p = 0; p < 8; p++) {
      const a = (p / 8) * Math.PI * 2;
      const rr = 16 + rnd() * 26;
      const px = lx + Math.cos(a) * rr * 1.35;
      const py = ly + Math.sin(a) * rr * 0.72;
      if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  // compass rose
  const ccx = x + w - 34; const ccy = y + 34;
  ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.arc(ccx, ccy, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#8a6a3b';
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(ccx + Math.cos(a) * 15, ccy + Math.sin(a) * 15);
    ctx.lineTo(ccx + Math.cos(a + 0.32) * 5, ccy + Math.sin(a + 0.32) * 5);
    ctx.lineTo(ccx + Math.cos(a - 0.32) * 5, ccy + Math.sin(a - 0.32) * 5);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  if (pinAt) {
    ctx.fillStyle = '#c23b2e';
    ctx.beginPath(); ctx.arc(pinAt[0], pinAt[1], 8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(pinAt[0] - 6, pinAt[1] + 5);
    ctx.lineTo(pinAt[0] + 6, pinAt[1] + 5);
    ctx.lineTo(pinAt[0], pinAt[1] + 20);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(pinAt[0] - 2.4, pinAt[1] - 2.4, 2.6, 0, Math.PI * 2); ctx.fill();
  }
}

function paintReadingChair(ctx, x, y, color, cushionColor) {
  ctx.fillStyle = color;
  roundedRectPath(ctx, x - 46, y - 118, 92, 118, 26); ctx.fill();
  ctx.fillStyle = cushionColor;
  roundedRectPath(ctx, x - 34, y - 104, 68, 76, 18); ctx.fill();
  ctx.fillStyle = color;
  roundedRectPath(ctx, x - 58, y - 52, 26, 58, 12); ctx.fill();
  roundedRectPath(ctx, x + 32, y - 52, 26, 58, 12); ctx.fill();
  roundedRectPath(ctx, x - 50, y - 34, 100, 34, 12); ctx.fill();
  ctx.fillStyle = '#33200f';
  ctx.fillRect(x - 44, y, 10, 22);
  ctx.fillRect(x + 34, y, 10, 22);
  ctx.fillStyle = 'rgba(255,230,190,0.5)';
  for (const [bx, by] of [[-18, -84], [18, -84], [0, -58]]) {
    ctx.beginPath(); ctx.arc(x + bx, y + by, 3.4, 0, Math.PI * 2); ctx.fill();
  }
}

export const libraryScenes = [
  {
    id: 'atlas-shelves',
    world: 'The Map Library',
    title: 'The Atlas Shelves',
    seed: 3301,
    diffs: [
      { id: 'book-missing', x: 150, y: 128, r: 40, label: 'a book is missing from the top shelf' },
      { id: 'ladder-lean', x: 412, y: 300, r: 52, label: 'the ladder leans the other way' },
      { id: 'owl-awake', x: 96, y: 250, r: 38, label: 'the owl wakes up' },
      { id: 'scroll-ribbon', x: 492, y: 404, r: 40, label: 'the scroll ribbons turn blue' },
      { id: 'lantern-out', x: 300, y: 66, r: 38, label: 'the middle lantern is dark' },
      { id: 'globe-book', x: 236, y: 392, r: 40, label: 'the open atlas closes' },
      { id: 'plant-pot', x: 512, y: 150, r: 38, label: 'the shelf plant loses its pot' },
      { id: 'candle-out', x: 64, y: 392, r: 34, label: 'the reading candle is out' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 400, [[0, '#2c2a3e'], [1, '#453a52']]);
      paintWoodPlanks(ctx, 400, 70, '#4e3620', '#35220e');
      // full-height shelving
      ctx.fillStyle = '#3a2817';
      ctx.fillRect(24, 44, 512, 356);
      ctx.fillStyle = '#2c1d0f';
      ctx.fillRect(36, 56, 488, 332);
      paintBookshelfRow(ctx, 101, 48, 152, 464, 88, BOOK_COLORS, v.has('book-missing') ? 6 : -1);
      paintBookshelfRow(ctx, 202, 48, 268, 300, 88, BOOK_COLORS, -1);
      paintBookshelfRow(ctx, 303, 48, 384, 464, 88, BOOK_COLORS, -1);
      // shelf plant top right
      if (!v.has('plant-pot')) {
        ctx.fillStyle = '#a85f33';
        ctx.beginPath();
        ctx.moveTo(492, 150); ctx.lineTo(532, 150); ctx.lineTo(524, 182); ctx.lineTo(500, 182);
        ctx.closePath(); ctx.fill();
      }
      const rnd = seededRandom(64);
      for (let i = 0; i < 10; i++) {
        const a = Math.PI * (0.15 + rnd() * 0.7);
        const len = 34 + rnd() * 40;
        const tx = 512 + Math.cos(a) * len * (rnd() < 0.5 ? -1 : 1) * 0.7;
        const ty = 150 + Math.sin(a) * len;
        ctx.strokeStyle = '#3f7a4e'; ctx.lineWidth = 3.6;
        ctx.beginPath(); ctx.moveTo(512, 150);
        ctx.quadraticCurveTo(512 + (tx - 512) * 0.4, 150 + (ty - 150) * 0.6, tx, ty);
        ctx.stroke();
        ctx.fillStyle = '#4d9a5e';
        ctx.beginPath(); ctx.ellipse(tx, ty, 10, 4.8, a, 0, Math.PI * 2); ctx.fill();
      }
      paintLadder(ctx, 412, 92, 452, v.has('ladder-lean') ? 0.16 : -0.16);
      paintHangingLantern(ctx, 150, 66, 66, '#ffb84d', true);
      paintHangingLantern(ctx, 300, 66, 66, '#ffb84d', !v.has('lantern-out'));
      paintHangingLantern(ctx, 450, 66, 66, '#ffb84d', true);
      // owl on a stack of atlases
      const stackColors = ['#7a2e35', '#274b63', '#3f6e4e'];
      stackColors.forEach((c, i) => {
        ctx.fillStyle = c;
        roundedRectPath(ctx, 52 + i * 4, 330 - i * 26, 92 - i * 8, 24, 4); ctx.fill();
        ctx.fillStyle = '#e9dcbc';
        ctx.fillRect(56 + i * 4, 336 - i * 26, 84 - i * 8, 4);
      });
      paintOwl(ctx, 96, 250, 1.15, '#7a5a3b', v.has('owl-awake'));
      // open atlas on stand
      ctx.fillStyle = '#2c1d0f';
      ctx.fillRect(228, 420, 12, 34);
      if (v.has('globe-book')) {
        ctx.fillStyle = '#5a3d6e';
        roundedRectPath(ctx, 192, 386, 92, 30, 6); ctx.fill();
        ctx.fillStyle = '#e8c98a';
        ctx.fillRect(232, 386, 8, 30);
      } else {
        ctx.fillStyle = '#e9dcbc';
        ctx.beginPath();
        ctx.moveTo(238, 392);
        ctx.quadraticCurveTo(206, 378, 182, 388);
        ctx.lineTo(182, 420);
        ctx.quadraticCurveTo(206, 410, 238, 422);
        ctx.quadraticCurveTo(270, 410, 294, 420);
        ctx.lineTo(294, 388);
        ctx.quadraticCurveTo(270, 378, 238, 392);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#b39a6a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(238, 392); ctx.lineTo(238, 422); ctx.stroke();
        ctx.strokeStyle = 'rgba(90,70,50,0.65)';
        for (let i = 0; i < 4; i++) {
          ctx.beginPath(); ctx.moveTo(192, 396 + i * 6); ctx.lineTo(228, 402 + i * 6); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(248, 402 + i * 6); ctx.lineTo(284, 396 + i * 6); ctx.stroke();
        }
        ctx.fillStyle = '#c9b183';
        ctx.beginPath(); ctx.ellipse(262, 398, 13, 8, 0.4, 0, Math.PI * 2); ctx.fill();
      }
      paintRolledScrolls(ctx, 446, 452, 3, v.has('scroll-ribbon') ? '#3355a8' : '#a83232');
      paintCandle(ctx, 64, 440, 40, !v.has('candle-out'));
      ctx.fillStyle = '#33200f';
      ctx.fillRect(36, 440, 56, 8);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'cartographers-desk',
    world: 'The Map Library',
    title: "The Cartographer's Desk",
    seed: 3302,
    diffs: [
      { id: 'map-pin', x: 210, y: 150, r: 44, label: 'the map pin moves to another coast' },
      { id: 'island-gone', x: 330, y: 196, r: 48, label: 'an island sinks from the map' },
      { id: 'compass-spin', x: 452, y: 362, r: 38, label: 'the compass needle spins' },
      { id: 'ink-spill', x: 120, y: 386, r: 38, label: 'the ink bottle tips over' },
      { id: 'chair-cushion', x: 96, y: 300, r: 48, label: 'the chair cushion changes colour' },
      { id: 'window-rain', x: 478, y: 118, r: 50, label: 'rain streaks the window' },
      { id: 'books-stack', x: 330, y: 396, r: 40, label: 'a book joins the desk stack' },
      { id: 'quill-gone', x: 210, y: 392, r: 36, label: 'the quill is gone' },
      { id: 'clock-hands', x: 84, y: 84, r: 42, label: 'the library clock runs fast' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 404, [[0, '#33304a'], [1, '#4d4058']]);
      paintWoodPlanks(ctx, 404, 66, '#503722', '#38240f');
      paintClockFace(ctx, 84, 84, 42,
        v.has('clock-hands') ? 1.8 : -2.4,
        v.has('clock-hands') ? -2.9 : 0.6,
        { rim: '#8a6a3b', face: '#f2e6c8', tick: '#5a4632', hands: '#33241a', glow: '#ffb84d' });
      // the great wall map
      paintWorldMap(ctx, 140, 44, 268, 196,
        v.has('map-pin') ? [356, 96] : [210, 150],
        v.has('island-gone') ? 2 : -1);
      ctx.fillStyle = '#8a6a3b';
      ctx.fillRect(132, 36, 284, 9);
      ctx.fillRect(132, 240, 284, 9);
      // window with weather
      paintArchedWindow(ctx, 428, 40, 100, 176, [[0, '#2c3a5e'], [1, '#5a6a8e']], '#6e4f22', 2);
      if (v.has('window-rain')) {
        ctx.strokeStyle = 'rgba(210,235,255,0.75)';
        ctx.lineWidth = 2.2;
        const rnd = seededRandom(19);
        for (let i = 0; i < 42; i++) {
          const rx = 436 + rnd() * 84;
          const ry = 52 + rnd() * 150;
          ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 5, ry + 17); ctx.stroke();
        }
      } else {
        radialGlow(ctx, 478, 96, 40, '#ffe9b8', 0.55);
        ctx.fillStyle = '#f7e3ae';
        ctx.beginPath(); ctx.arc(478, 96, 17, 0, Math.PI * 2); ctx.fill();
      }
      paintReadingChair(ctx, 96, 420, '#5a3d6e', v.has('chair-cushion') ? '#3f7a6e' : '#93455c');
      // desk
      ctx.fillStyle = '#6b4a2c';
      ctx.fillRect(176, 404, 330, 15);
      ctx.fillStyle = 'rgba(255,220,170,0.28)';
      ctx.fillRect(176, 404, 330, 4);
      ctx.fillStyle = '#4a2f1a';
      ctx.fillRect(192, 419, 14, 40);
      ctx.fillRect(476, 419, 14, 40);
      // parchment on desk
      ctx.save();
      ctx.translate(258, 392);
      ctx.rotate(-0.04);
      ctx.fillStyle = '#e9dcbc';
      ctx.fillRect(-66, -14, 132, 28);
      ctx.strokeStyle = 'rgba(90,70,50,0.7)'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-52, 6); ctx.quadraticCurveTo(-16, -12, 22, 2); ctx.quadraticCurveTo(42, 10, 56, -4); ctx.stroke();
      ctx.strokeStyle = '#c23b2e';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(48, -10); ctx.lineTo(60, 2);
      ctx.moveTo(60, -10); ctx.lineTo(48, 2);
      ctx.stroke();
      ctx.restore();
      // ink bottle
      if (v.has('ink-spill')) {
        ctx.fillStyle = '#1d2a4a';
        ctx.beginPath(); ctx.ellipse(128, 402, 30, 7, 0, 0, Math.PI * 2); ctx.fill();
        ctx.save();
        ctx.translate(104, 394); ctx.rotate(1.9);
        ctx.fillStyle = '#274b63';
        roundedRectPath(ctx, -11, -16, 22, 30, 5); ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = '#274b63';
        roundedRectPath(ctx, 108, 372, 24, 32, 5); ctx.fill();
        ctx.fillStyle = '#141f33';
        ctx.beginPath(); ctx.ellipse(120, 374, 9, 4, 0, 0, Math.PI * 2); ctx.fill();
      }
      if (!v.has('quill-gone')) {
        ctx.save();
        ctx.translate(210, 392);
        ctx.rotate(-0.7);
        ctx.fillStyle = '#f4ead0';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(26, -34, 12, -62);
        ctx.quadraticCurveTo(-8, -36, 0, 0);
        ctx.fill();
        ctx.strokeStyle = '#b39a6a'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, -58); ctx.stroke();
        ctx.restore();
      }
      // book stack
      const stack = v.has('books-stack') ? 4 : 3;
      for (let i = 0; i < stack; i++) {
        ctx.fillStyle = BOOK_COLORS[i * 2 % BOOK_COLORS.length];
        roundedRectPath(ctx, 306 + (i % 2) * 5, 404 - (i + 1) * 17, 76, 16, 3); ctx.fill();
        ctx.fillStyle = '#e9dcbc';
        ctx.fillRect(310 + (i % 2) * 5, 404 - (i + 1) * 17 + 4, 68, 3.4);
      }
      // brass compass
      radialGlow(ctx, 452, 362, 52, '#ffb84d', 0.35);
      paintDustMotesInLight(ctx, 859, 440, 320, 95, 80, 34, '#ffe0ae');
      ctx.fillStyle = '#a87f36';
      ctx.beginPath(); ctx.arc(452, 366, 34, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2e6c8';
      ctx.beginPath(); ctx.arc(452, 366, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#5a4632';
      ctx.font = 'bold 13px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('N', 452, 348);
      ctx.fillText('S', 452, 392);
      ctx.fillText('E', 474, 370);
      ctx.fillText('W', 430, 370);
      const needle = v.has('compass-spin') ? 2.4 : -0.5;
      ctx.save();
      ctx.translate(452, 366);
      ctx.rotate(needle);
      ctx.fillStyle = '#c23b2e';
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#33555e';
      ctx.beginPath(); ctx.moveTo(0, 24); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#8a6a3b';
      ctx.beginPath(); ctx.arc(452, 366, 4.4, 0, Math.PI * 2); ctx.fill();
      paintCandle(ctx, 404, 404, 36, true);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'reading-nook',
    world: 'The Map Library',
    title: 'The Reading Nook',
    seed: 3303,
    diffs: [
      { id: 'fire-height', x: 280, y: 330, r: 52, label: 'the fire burns lower' },
      { id: 'stocking-count', x: 196, y: 238, r: 40, label: 'a stocking joins the mantel' },
      { id: 'portrait-eyes', x: 280, y: 110, r: 48, label: 'the portrait looks the other way' },
      { id: 'cat-spot', x: 404, y: 424, r: 42, label: 'the cat changes its rug spot' },
      { id: 'teapot-steam', x: 120, y: 356, r: 38, label: 'the teapot stops steaming' },
      { id: 'book-ladder', x: 492, y: 300, r: 48, label: 'the ladder moves to the other shelf' },
      { id: 'candle-pair', x: 84, y: 210, r: 38, label: 'one mantel candle is out' },
      { id: 'rug-pattern', x: 280, y: 442, r: 52, label: 'the rug medallion changes shape' },
      { id: 'glasses-book', x: 168, y: 420, r: 38, label: 'the spectacles leave the book' },
      { id: 'window-snow', x: 478, y: 104, r: 48, label: 'snow begins outside' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, 410, [[0, '#3a2c34'], [1, '#54404a']]);
      paintWoodPlanks(ctx, 410, 60, '#4e3620', '#35220e');
      // side shelves
      ctx.fillStyle = '#3a2817';
      ctx.fillRect(18, 150, 128, 260);
      ctx.fillRect(414, 150, 128, 260);
      paintBookshelfRow(ctx, 707, 28, 246, 108, 78, BOOK_COLORS, -1);
      paintBookshelfRow(ctx, 808, 28, 346, 108, 78, BOOK_COLORS, -1);
      paintBookshelfRow(ctx, 909, 424, 246, 108, 78, BOOK_COLORS, -1);
      paintBookshelfRow(ctx, 1010, 424, 346, 108, 78, BOOK_COLORS, -1);
      if (!v.has('book-ladder')) paintLadder(ctx, 492, 196, 452, -0.13);
      else paintLadder(ctx, 68, 196, 452, 0.13);
      // window above right shelf
      paintArchedWindow(ctx, 428, 28, 100, 130, [[0, '#1c2a4e'], [1, '#4a5a7e']], '#6e4f22', 2);
      if (v.has('window-snow')) {
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        const rnd = seededRandom(31);
        for (let i = 0; i < 46; i++) {
          ctx.beginPath();
          ctx.arc(436 + rnd() * 84, 40 + rnd() * 108, 1.6 + rnd() * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        ctx.fillStyle = '#f7e3ae';
        ctx.beginPath(); ctx.arc(478, 78, 15, 0, Math.PI * 2); ctx.fill();
      }
      // portrait above mantel
      ctx.fillStyle = '#8a6a3b';
      roundedRectPath(ctx, 224, 40, 112, 140, 8); ctx.fill();
      ctx.fillStyle = '#2c3a4a';
      ctx.fillRect(234, 50, 92, 120);
      radialGlow(ctx, 280, 104, 60, '#ffd98a', 0.3);
      ctx.fillStyle = '#e8c39a';
      ctx.beginPath(); ctx.ellipse(280, 104, 27, 34, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d9d3c8';
      ctx.beginPath(); ctx.ellipse(280, 142, 30, 20, 0, 0, Math.PI); ctx.fill();
      ctx.beginPath(); ctx.arc(256, 84, 13, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(304, 84, 13, 0, Math.PI * 2); ctx.fill();
      const gaze = v.has('portrait-eyes') ? 4.4 : -4.4;
      ctx.fillStyle = '#241a10';
      ctx.beginPath(); ctx.arc(269 + gaze, 100, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(291 + gaze, 100, 3.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#8a5a44'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.arc(280, 122, 9, 0.3, Math.PI - 0.3); ctx.stroke();
      ctx.fillStyle = '#4a2f3a';
      ctx.beginPath();
      ctx.moveTo(238, 170); ctx.quadraticCurveTo(280, 132, 322, 170);
      ctx.closePath(); ctx.fill();
      // fireplace
      ctx.fillStyle = '#6e4a3a';
      ctx.fillRect(196, 196, 168, 214);
      ctx.fillStyle = '#7d5844';
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 4; col++) {
          ctx.fillRect(202 + col * 42 + (row % 2) * 20 - 10, 204 + row * 30, 36, 22);
        }
      }
      ctx.fillStyle = '#4a2f1a';
      ctx.fillRect(182, 184, 196, 16);
      ctx.fillStyle = 'rgba(255,220,170,0.3)';
      ctx.fillRect(182, 184, 196, 4);
      ctx.fillStyle = '#180d08';
      roundedRectPath(ctx, 228, 262, 104, 148, 44); ctx.fill();
      // fire
      const fireH = v.has('fire-height') ? 52 : 96;
      radialGlow(ctx, 280, 380, 120, '#ff8a3c', 0.65);
      // Embers and dust rising off the hearth into the reading nook.
      paintDustMotesInLight(ctx, 613, 280, 330, 120, 95, 44, '#ffc98a');
      const flame = (fx, fh, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(fx - fh * 0.34, 398);
        ctx.quadraticCurveTo(fx - fh * 0.3, 398 - fh * 0.55, fx, 398 - fh);
        ctx.quadraticCurveTo(fx + fh * 0.3, 398 - fh * 0.55, fx + fh * 0.34, 398);
        ctx.closePath(); ctx.fill();
      };
      flame(252, fireH * 0.78, '#e05a26');
      flame(308, fireH * 0.84, '#e05a26');
      flame(280, fireH, '#f07f2e');
      flame(280, fireH * 0.62, '#ffb84d');
      flame(280, fireH * 0.36, '#ffe9a8');
      ctx.fillStyle = '#3a2110';
      ctx.save(); ctx.translate(258, 402); ctx.rotate(0.16); ctx.fillRect(-38, -8, 76, 15); ctx.restore();
      ctx.save(); ctx.translate(304, 404); ctx.rotate(-0.13); ctx.fillRect(-38, -8, 76, 15); ctx.restore();
      // mantel candles + stockings
      paintCandle(ctx, 210, 184, 34, !v.has('candle-pair'));
      paintCandle(ctx, 350, 184, 34, true);
      const stockings = v.has('stocking-count') ? [238, 280, 322] : [252, 308];
      stockings.forEach((sx, i) => {
        ctx.fillStyle = ['#a83232', '#3f6e4e', '#3355a8'][i % 3];
        ctx.beginPath();
        ctx.moveTo(sx - 11, 200);
        ctx.lineTo(sx + 11, 200);
        ctx.lineTo(sx + 11, 238);
        ctx.quadraticCurveTo(sx + 30, 246, sx + 24, 262);
        ctx.quadraticCurveTo(sx + 16, 274, sx - 2, 266);
        ctx.lineTo(sx - 11, 256);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f4ead0';
        ctx.fillRect(sx - 12, 196, 24, 10);
      });
      // rug + medallion
      ctx.fillStyle = '#6e2438';
      ctx.beginPath(); ctx.ellipse(280, 444, 216, 27, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#c9a24d'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(280, 444, 192, 21, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#c9a24d';
      if (v.has('rug-pattern')) {
        ctx.beginPath(); ctx.ellipse(280, 444, 44, 12, 0, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(280, 428); ctx.lineTo(324, 444); ctx.lineTo(280, 460); ctx.lineTo(236, 444);
        ctx.closePath(); ctx.fill();
      }
      // side table: teapot + book + glasses
      ctx.fillStyle = '#3d2a18';
      ctx.fillRect(76, 388, 118, 10);
      ctx.fillRect(88, 398, 10, 44);
      ctx.fillRect(172, 398, 10, 44);
      ctx.fillStyle = '#33555e';
      ctx.beginPath(); ctx.ellipse(120, 370, 27, 20, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(96, 364); ctx.quadraticCurveTo(76, 356, 80, 342);
      ctx.quadraticCurveTo(92, 348, 100, 356);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#33555e'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(148, 368, 13, -1.1, 1.1); ctx.stroke();
      ctx.fillStyle = '#274b63';
      ctx.beginPath(); ctx.ellipse(120, 352, 13, 6, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e8c98a';
      ctx.beginPath(); ctx.arc(120, 346, 4.4, 0, Math.PI * 2); ctx.fill();
      if (!v.has('teapot-steam')) {
        ctx.strokeStyle = 'rgba(255,255,255,0.7)';
        ctx.lineWidth = 3;
        for (const sx of [112, 126]) {
          ctx.beginPath();
          ctx.moveTo(sx, 338);
          ctx.quadraticCurveTo(sx - 7, 322, sx, 306);
          ctx.quadraticCurveTo(sx + 7, 292, sx, 278);
          ctx.stroke();
        }
      }
      ctx.fillStyle = '#7a2e35';
      roundedRectPath(ctx, 132, 380, 56, 14, 3); ctx.fill();
      ctx.fillStyle = '#e9dcbc';
      ctx.fillRect(136, 384, 48, 3.4);
      if (!v.has('glasses-book')) {
        ctx.strokeStyle = '#2c2118'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(152, 376, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(176, 376, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(162, 374); ctx.lineTo(166, 374); ctx.stroke();
      }
      // cat on rug
      const catX = v.has('cat-spot') ? 404 : 352;
      ctx.fillStyle = '#c97e3f';
      ctx.beginPath(); ctx.ellipse(catX, 438, 38, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(catX + 34, 430, 14, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(catX + 25, 420); ctx.lineTo(catX + 27, 406); ctx.lineTo(catX + 34, 418);
      ctx.moveTo(catX + 38, 418); ctx.lineTo(catX + 45, 406); ctx.lineTo(catX + 46, 421);
      ctx.fill();
      ctx.strokeStyle = '#a85f33'; ctx.lineWidth = 4;
      for (const stripe of [-18, -4, 10]) {
        ctx.beginPath();
        ctx.moveTo(catX + stripe, 424);
        ctx.quadraticCurveTo(catX + stripe + 4, 438, catX + stripe, 450);
        ctx.stroke();
      }
      ctx.strokeStyle = '#c97e3f'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(catX - 36, 442);
      ctx.quadraticCurveTo(catX - 4, 458, catX + 30, 448);
      ctx.stroke();
      paintGrainAndVignette(ctx, this.seed);
    },
  },
];
