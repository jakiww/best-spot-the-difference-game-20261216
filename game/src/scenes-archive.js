// scenes-archive.js — World V: The Sunken Archive. The Atlas's last pages
// slipped beneath the sea: a drowned reading room, a coral clocktower and
// the abyssal vault where the first clock still ticks. Teal water, gold
// light from above, 11 to 13 differences — the deepest hunt in the Atlas.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintGear, paintClockFace,
  paintBookshelfRow, paintGrainAndVignette, paintDustMotesInLight,
  paintLightRaysUnderWater, paintBubbleTrail, paintCoralBranch,
  paintSeaweedFronds, paintJellyfish, paintFishSchool,
  roundedRectPath, seededRandom, paintForegroundFraming,
} from './render.js';

const BOOK_PALETTE = ['#2e6e6a', '#7a4a6e', '#c9a24d', '#3a5a8a', '#8a4a3a', '#4a7a5a'];

function paintRoundPorthole(ctx, x, y, r, rimColor) {
  radialGlow(ctx, x, y, r * 1.8, '#9fe8e0', 0.35);
  ctx.fillStyle = rimColor;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 4, x, y, r);
  g.addColorStop(0, '#bfeee8');
  g.addColorStop(0.55, '#4a9a9e');
  g.addColorStop(1, '#1d4a5e');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(x, y, r * 0.84, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = rimColor;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * r * 0.92, y + Math.sin(a) * r * 0.92, r * 0.07, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintWhaleSilhouette(ctx, x, y, scale, flip) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip * scale, scale);
  ctx.fillStyle = 'rgba(14,44,68,0.96)';
  ctx.beginPath();
  ctx.moveTo(-58, 0);
  ctx.quadraticCurveTo(-30, -24, 22, -18);
  ctx.quadraticCurveTo(58, -12, 62, 2);
  ctx.quadraticCurveTo(40, 18, -6, 16);
  ctx.quadraticCurveTo(-42, 14, -58, 0);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-54, -2);
  ctx.lineTo(-80, -20);
  ctx.quadraticCurveTo(-74, -2, -80, 14);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6, 12);
  ctx.quadraticCurveTo(18, 30, 34, 30);
  ctx.quadraticCurveTo(22, 16, 18, 10);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(190,230,235,0.75)';
  ctx.beginPath();
  ctx.moveTo(-40, 8);
  ctx.quadraticCurveTo(6, 20, 48, 6);
  ctx.quadraticCurveTo(6, 13, -40, 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#dff6f2';
  ctx.beginPath(); ctx.arc(44, -2, 3, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

function paintOctopusLibrarian(ctx, x, y, scale, booksHeld) {
  ctx.fillStyle = '#b05a7a';
  ctx.beginPath(); ctx.ellipse(x, y, 30 * scale, 34 * scale, 0, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x, y + 4 * scale, 30 * scale, 16 * scale, 0, 0, Math.PI); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,230,0.5)';
  for (const [dx, dy] of [[-14, -20], [8, -27], [18, -10]]) {
    ctx.beginPath(); ctx.arc(x + dx * scale, y + dy * scale, 4.4 * scale, 0, Math.PI * 2); ctx.fill();
  }
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#fff6ee';
    ctx.beginPath(); ctx.arc(x + side * 12 * scale, y - 6 * scale, 7 * scale, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1420';
    ctx.beginPath(); ctx.arc(x + side * 12 * scale, y - 6 * scale, 3.4 * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#b05a7a';
  ctx.lineWidth = 9 * scale;
  ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const sx = x + (i - 1.5) * 17 * scale;
    ctx.beginPath();
    ctx.moveTo(sx, y + 14 * scale);
    ctx.quadraticCurveTo(sx + (i % 2 ? 16 : -16) * scale, y + 34 * scale, sx + (i % 2 ? 26 : -26) * scale, y + 26 * scale);
    ctx.stroke();
  }
  for (let b = 0; b < booksHeld; b++) {
    const bx = x + (b === 0 ? -52 : 34) * scale;
    const by = y + 6 * scale;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(b === 0 ? -0.22 : 0.22);
    ctx.fillStyle = b === 0 ? '#2e6e6a' : '#c9a24d';
    roundedRectPath(ctx, -13 * scale, -18 * scale, 26 * scale, 36 * scale, 3); ctx.fill();
    ctx.fillStyle = '#f2e6c8';
    ctx.fillRect(-9 * scale, -13 * scale, 18 * scale, 3);
    ctx.fillRect(-9 * scale, -5 * scale, 18 * scale, 3);
    ctx.restore();
  }
}

function paintTreasureChest(ctx, x, y, scale, lidOpen, gemColor) {
  if (lidOpen) radialGlow(ctx, x, y - 30 * scale, 92 * scale, '#ffd98a', 0.75);
  ctx.fillStyle = '#5d3c20';
  roundedRectPath(ctx, x - 62 * scale, y - 34 * scale, 124 * scale, 62 * scale, 8); ctx.fill();
  ctx.fillStyle = '#4a2f1a';
  for (const dx of [-62, -8, 46]) ctx.fillRect(x + dx * scale, y - 34 * scale, 16 * scale, 62 * scale);
  if (lidOpen) {
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath(); ctx.ellipse(x, y - 36 * scale, 56 * scale, 15 * scale, 0, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#e8b84d';
    const rnd = seededRandom(777);
    for (let i = 0; i < 26; i++) {
      ctx.beginPath();
      ctx.arc(x + (rnd() - 0.5) * 104 * scale, y - (34 + rnd() * 14) * scale, 5.4 * scale, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = gemColor;
    ctx.beginPath();
    ctx.moveTo(x, y - 66 * scale);
    ctx.lineTo(x + 13 * scale, y - 48 * scale);
    ctx.lineTo(x, y - 34 * scale);
    ctx.lineTo(x - 13 * scale, y - 48 * scale);
    ctx.closePath(); ctx.fill();
    ctx.save();
    ctx.translate(x - 62 * scale, y - 34 * scale);
    ctx.rotate(-0.85);
    ctx.fillStyle = '#6e4a28';
    roundedRectPath(ctx, 0, -26 * scale, 124 * scale, 28 * scale, 12); ctx.fill();
    ctx.fillStyle = '#4a2f1a';
    for (const dx of [0, 54, 108]) ctx.fillRect(dx * scale, -26 * scale, 16 * scale, 28 * scale);
    ctx.restore();
  } else {
    ctx.fillStyle = '#6e4a28';
    ctx.beginPath();
    ctx.ellipse(x, y - 34 * scale, 62 * scale, 30 * scale, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillStyle = '#4a2f1a';
    for (const dx of [-62, -8, 46]) ctx.fillRect(x + dx * scale, y - 62 * scale, 16 * scale, 30 * scale);
  }
  ctx.fillStyle = '#c9a24d';
  roundedRectPath(ctx, x - 11 * scale, y - 30 * scale, 22 * scale, 28 * scale, 5); ctx.fill();
  ctx.fillStyle = '#33241a';
  ctx.beginPath(); ctx.arc(x, y - 19 * scale, 4.6 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(x - 2.2 * scale, y - 19 * scale, 4.4 * scale, 9 * scale);
}

function paintGiantClam(ctx, x, y, scale, pearlShown) {
  ctx.fillStyle = '#8a6a9e';
  ctx.beginPath(); ctx.ellipse(x, y, 52 * scale, 22 * scale, 0, 0, Math.PI); ctx.fill();
  ctx.save();
  ctx.translate(x - 50 * scale, y - 4 * scale);
  ctx.rotate(-0.62);
  ctx.fillStyle = '#a884bc';
  ctx.beginPath(); ctx.ellipse(50 * scale, 0, 52 * scale, 22 * scale, 0, Math.PI, 0); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = 'rgba(70,44,92,0.7)';
  ctx.lineWidth = 2.6 * scale;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 14 * scale, y + 2 * scale);
    ctx.quadraticCurveTo(x + i * 17 * scale, y + 14 * scale, x + i * 15 * scale, y + 20 * scale);
    ctx.stroke();
  }
  if (pearlShown) {
    radialGlow(ctx, x, y - 12 * scale, 46 * scale, '#ffeef4', 0.8);
    const g = ctx.createRadialGradient(x - 6 * scale, y - 20 * scale, 2, x, y - 12 * scale, 17 * scale);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(0.6, '#f4d8e4');
    g.addColorStop(1, '#c9a2bc');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, y - 12 * scale, 16 * scale, 0, Math.PI * 2); ctx.fill();
  }
}

function paintDiverHelmet(ctx, x, y, scale, visorLit) {
  ctx.fillStyle = '#a87f36';
  ctx.beginPath(); ctx.arc(x, y, 40 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.arc(x - 10 * scale, y - 12 * scale, 30 * scale, 0, Math.PI * 2); ctx.fill();
  if (visorLit) radialGlow(ctx, x, y, 62 * scale, '#ffe9a8', 0.7);
  ctx.fillStyle = visorLit ? '#ffe9a8' : '#1d3a4a';
  ctx.beginPath(); ctx.arc(x, y, 24 * scale, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#6e4f22';
  ctx.lineWidth = 5 * scale;
  ctx.beginPath(); ctx.arc(x, y, 24 * scale, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 24 * scale, y); ctx.lineTo(x + 24 * scale, y); ctx.stroke();
  ctx.fillStyle = '#8a6a3b';
  ctx.fillRect(x - 34 * scale, y + 34 * scale, 68 * scale, 12 * scale);
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.arc(x + side * 38 * scale, y + 8 * scale, 9 * scale, 0, Math.PI * 2); ctx.fill();
  }
}

function paintSandFloor(ctx, seed, baseY) {
  const rnd = seededRandom(seed);
  ctx.fillStyle = '#c9b489';
  ctx.beginPath();
  ctx.moveTo(0, PANEL_H);
  ctx.lineTo(0, baseY + 16);
  for (let x = 0; x <= PANEL_W; x += 70) ctx.quadraticCurveTo(x + 35, baseY - 8 + rnd() * 18, x + 70, baseY + 10);
  ctx.lineTo(PANEL_W, PANEL_H);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(120,96,58,0.5)';
  for (let i = 0; i < 90; i++) {
    ctx.beginPath();
    ctx.arc(rnd() * PANEL_W, baseY + 14 + rnd() * (PANEL_H - baseY - 20), 1.6 + rnd() * 2.4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export const archiveScenes = [
  {
    id: 'drowned-reading-room',
    world: 'The Sunken Archive',
    title: 'The Drowned Reading Room',
    seed: 5501,
    diffs: [
      { id: 'whale-gone', x: 128, y: 108, r: 52, label: 'the whale has swum past the porthole' },
      { id: 'jellyfish-hue', x: 452, y: 96, r: 42, label: 'the jellyfish turns blue' },
      { id: 'octopus-books', x: 300, y: 300, r: 52, label: 'the octopus librarian holds one book fewer' },
      { id: 'lamp-dark', x: 84, y: 300, r: 40, label: 'the reading lamp goes dark' },
      { id: 'book-fish', x: 452, y: 352, r: 42, label: 'the fish leaves the open atlas' },
      { id: 'bubble-column', x: 508, y: 220, r: 38, label: 'a column of bubbles stops rising' },
      { id: 'starfish-hue', x: 150, y: 432, r: 38, label: 'the starfish turns violet' },
      { id: 'globe-tilt', x: 392, y: 180, r: 44, label: 'the globe tilts the other way' },
      { id: 'seahorse-gone', x: 196, y: 196, r: 38, label: 'the seahorse has drifted off' },
      { id: 'scroll-seal', x: 500, y: 432, r: 38, label: 'the scroll seal turns green' },
      { id: 'coral-bookmark', x: 240, y: 96, r: 40, label: 'the coral bookmark changes colour' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#2e7a8a'], [0.45, '#1d5a6e'], [1, '#123a4e'],
      ]);
      paintLightRaysUnderWater(ctx, 51, 6, 0.16);
      paintDustMotesInLight(ctx, 5501, 280, 200, 270, 200, 70, '#cfeee8');
      // porthole with the whale outside
      paintRoundPorthole(ctx, 128, 108, 74, '#8a6a3b');
      ctx.save();
      ctx.beginPath(); ctx.arc(128, 108, 62, 0, Math.PI * 2); ctx.clip();
      if (!v.has('whale-gone')) paintWhaleSilhouette(ctx, 128, 112, 0.82, 1);
      paintFishSchool(ctx, 61, 90, 160, 7, '#dff6f2', 1);
      ctx.restore();
      paintJellyfish(ctx, 452, 96, 1.05, v.has('jellyfish-hue') ? '#6ab8e8' : '#e88ab8');
      paintJellyfish(ctx, 516, 168, 0.62, '#b89ae8');
      if (!v.has('seahorse-gone')) {
        ctx.strokeStyle = '#e8b84d';
        ctx.lineWidth = 7;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(196, 168);
        ctx.quadraticCurveTo(214, 188, 200, 206);
        ctx.quadraticCurveTo(188, 222, 202, 230);
        ctx.stroke();
        ctx.fillStyle = '#e8b84d';
        ctx.beginPath(); ctx.ellipse(190, 164, 12, 7, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(204, 158, 3.4, 0, Math.PI * 2); ctx.fill();
      }
      // coral bookmark on the high shelf
      paintBookshelfRow(ctx, 5502, 196, 128, 190, 62, BOOK_PALETTE, -1);
      paintCoralBranch(ctx, 240, 128, 0.72, v.has('coral-bookmark') ? '#6ab8a8' : '#e87a8a');
      // globe on its stand
      ctx.save();
      ctx.translate(392, 180);
      ctx.rotate(v.has('globe-tilt') ? 0.42 : -0.42);
      const gg = ctx.createRadialGradient(-12, -14, 4, 0, 0, 42);
      gg.addColorStop(0, '#bfeee8'); gg.addColorStop(1, '#2e6e8a');
      ctx.fillStyle = gg;
      ctx.beginPath(); ctx.arc(0, 0, 40, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#7ab87a';
      ctx.beginPath(); ctx.ellipse(-14, -10, 17, 11, 0.5, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(16, 14, 13, 9, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(240,250,246,0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(0, 0, 40, 15, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = '#8a6a3b'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(392, 218); ctx.lineTo(392, 244); ctx.stroke();
      ctx.fillStyle = '#6e4f22';
      ctx.fillRect(362, 244, 60, 8);
      // reading lamp, still burning under water by Atlas magic
      const lampLit = !v.has('lamp-dark');
      if (lampLit) radialGlow(ctx, 84, 288, 74, '#ffb84d', 0.65);
      ctx.strokeStyle = '#3a2c1a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(84, 392); ctx.quadraticCurveTo(84, 330, 84, 306); ctx.stroke();
      ctx.fillStyle = lampLit ? '#ffd98a' : '#4a4238';
      ctx.beginPath();
      ctx.moveTo(58, 306); ctx.lineTo(110, 306); ctx.lineTo(96, 272); ctx.lineTo(72, 272);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#3a2c1a';
      ctx.fillRect(58, 392, 52, 8);
      // octopus librarian at the desk
      ctx.fillStyle = '#4a3421';
      roundedRectPath(ctx, 196, 368, 208, 16, 5); ctx.fill();
      ctx.fillRect(210, 384, 14, 62);
      ctx.fillRect(376, 384, 14, 62);
      paintOctopusLibrarian(ctx, 300, 300, 1.12, v.has('octopus-books') ? 1 : 2);
      // open atlas with a fish for a reader
      ctx.save();
      ctx.translate(452, 368);
      ctx.fillStyle = '#f2e6c8';
      ctx.beginPath();
      ctx.moveTo(0, 0); ctx.quadraticCurveTo(-44, -14, -78, -4); ctx.lineTo(-78, 30);
      ctx.quadraticCurveTo(-40, 20, 0, 32); ctx.quadraticCurveTo(40, 20, 78, 30);
      ctx.lineTo(78, -4); ctx.quadraticCurveTo(44, -14, 0, 0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(90,70,50,0.6)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 32); ctx.stroke();
      ctx.strokeStyle = 'rgba(58,90,138,0.75)';
      ctx.beginPath(); ctx.ellipse(-38, 12, 24, 9, 0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(38, 12, 24, 9, -0.2, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      if (!v.has('book-fish')) paintFishSchool(ctx, 63, 452, 336, 1, '#e8a24d', -1);
      if (!v.has('bubble-column')) paintBubbleTrail(ctx, 67, 508, 300, 12, 150);
      paintBubbleTrail(ctx, 71, 52, 250, 8, 170);
      paintSandFloor(ctx, 5503, 428);
      // starfish + sealed scroll on the sand
      ctx.fillStyle = v.has('starfish-hue') ? '#9a6ad9' : '#e87a4d';
      ctx.save();
      ctx.translate(150, 432);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? 24 : 10;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(500, 432);
      ctx.rotate(-0.18);
      ctx.fillStyle = '#e8dcc0';
      roundedRectPath(ctx, -34, -11, 68, 22, 10); ctx.fill();
      ctx.fillStyle = v.has('scroll-seal') ? '#4a9a6a' : '#b03a3a';
      ctx.beginPath(); ctx.arc(0, 0, 9, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      paintSeaweedFronds(ctx, 73, 24, 470, 5, 120, '#2e7a5a');
      paintSeaweedFronds(ctx, 79, 536, 470, 4, 96, '#358a64');
      paintForegroundFraming(ctx, this.seed + 41, 'rgba(6,22,30,0.88)', 26);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'coral-clocktower',
    world: 'The Sunken Archive',
    title: 'The Coral Clocktower',
    seed: 5502,
    diffs: [
      { id: 'clock-hands', x: 280, y: 128, r: 56, label: 'the tower clock shows a different hour' },
      { id: 'bell-gone', x: 280, y: 238, r: 44, label: 'the brass bell is gone' },
      { id: 'turtle-gone', x: 110, y: 150, r: 46, label: 'the sea turtle has paddled away' },
      { id: 'coral-hue', x: 84, y: 392, r: 48, label: 'the great coral turns orange' },
      { id: 'anchor-gone', x: 462, y: 404, r: 46, label: 'the anchor has slipped from the sand' },
      { id: 'window-light', x: 280, y: 330, r: 40, label: 'the tower window goes dark' },
      { id: 'fish-direction', x: 448, y: 110, r: 46, label: 'the fish school turns around' },
      { id: 'clam-pearl', x: 168, y: 430, r: 42, label: 'the clam has lost its pearl' },
      { id: 'kelp-banner', x: 392, y: 238, r: 40, label: 'the kelp banner changes colour' },
      { id: 'crab-gone', x: 330, y: 440, r: 38, label: 'the crab has scuttled off' },
      { id: 'angler-lure', x: 492, y: 300, r: 42, label: "the anglerfish's lure goes dark" },
      { id: 'gear-coral', x: 150, y: 280, r: 46, label: 'the sunken gear has turned' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#3a8a96'], [0.5, '#22667a'], [1, '#143c50'],
      ]);
      paintLightRaysUnderWater(ctx, 83, 7, 0.18);
      paintDustMotesInLight(ctx, 5512, 280, 190, 270, 200, 80, '#d8f2ec');
      if (!v.has('turtle-gone')) {
        ctx.save();
        ctx.translate(110, 150);
        ctx.fillStyle = '#3a7a5e';
        ctx.beginPath(); ctx.ellipse(0, 0, 44, 27, -0.12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2e6249';
        ctx.beginPath(); ctx.ellipse(0, -4, 34, 20, -0.12, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = 'rgba(220,245,225,0.6)'; ctx.lineWidth = 2;
        for (const dx of [-18, 0, 18]) {
          ctx.beginPath(); ctx.ellipse(dx, -4, 9, 13, 0, 0, Math.PI * 2); ctx.stroke();
        }
        ctx.fillStyle = '#4a8a6a';
        ctx.beginPath(); ctx.arc(50, -8, 11, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(30, 24, 17, 7, 0.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-32, 22, 15, 7, -0.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#12302a';
        ctx.beginPath(); ctx.arc(54, -11, 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      paintFishSchool(ctx, 89, 448, 110, 11, '#ffd98a', v.has('fish-direction') ? -1 : 1);
      // the tower itself, stone under coral
      ctx.fillStyle = '#5a6e72';
      ctx.beginPath();
      ctx.moveTo(216, 470); ctx.lineTo(232, 190); ctx.lineTo(328, 190); ctx.lineTo(344, 470);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#6a7e82';
      ctx.beginPath();
      ctx.moveTo(216, 470); ctx.lineTo(232, 190); ctx.lineTo(262, 190); ctx.lineTo(252, 470);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(24,44,52,0.55)'; ctx.lineWidth = 2.4;
      for (let y = 226; y < 470; y += 38) {
        ctx.beginPath(); ctx.moveTo(224, y); ctx.lineTo(338, y); ctx.stroke();
      }
      ctx.fillStyle = '#4a5e62';
      ctx.beginPath();
      ctx.moveTo(204, 196); ctx.lineTo(280, 108); ctx.lineTo(356, 196);
      ctx.closePath(); ctx.fill();
      paintCoralBranch(ctx, 232, 150, 0.8, '#e87a8a');
      paintCoralBranch(ctx, 330, 168, 0.66, '#e8a24d');
      paintClockFace(ctx, 280, 128, 47,
        v.has('clock-hands') ? 0.7 : -2.4,
        v.has('clock-hands') ? 2.9 : 0.6,
        { rim: '#8a6a3b', face: '#eef6ee', tick: '#2e4a52', hands: '#1d3238', glow: '#9fe8e0' });
      // bell arch
      ctx.fillStyle = '#22383e';
      ctx.beginPath();
      ctx.moveTo(244, 282); ctx.lineTo(244, 224);
      ctx.arc(280, 224, 36, Math.PI, 0);
      ctx.lineTo(316, 282);
      ctx.closePath(); ctx.fill();
      if (!v.has('bell-gone')) {
        const bg = ctx.createLinearGradient(252, 206, 308, 262);
        bg.addColorStop(0, '#ffe9a8'); bg.addColorStop(1, '#a87f36');
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.moveTo(262, 212);
        ctx.quadraticCurveTo(280, 202, 298, 212);
        ctx.quadraticCurveTo(302, 244, 310, 256);
        ctx.lineTo(250, 256);
        ctx.quadraticCurveTo(258, 244, 262, 212);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#6e4f22';
        ctx.beginPath(); ctx.arc(280, 264, 7, 0, Math.PI * 2); ctx.fill();
      }
      // kelp banner on the tower's side
      ctx.strokeStyle = '#3a2c1a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(344, 210); ctx.lineTo(404, 210); ctx.stroke();
      ctx.fillStyle = v.has('kelp-banner') ? '#b05a7a' : '#2e8a6a';
      ctx.beginPath();
      ctx.moveTo(352, 210); ctx.lineTo(396, 210); ctx.lineTo(396, 262);
      ctx.quadraticCurveTo(384, 250, 374, 262);
      ctx.quadraticCurveTo(363, 250, 352, 262);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(374, 232, 9, 0, Math.PI * 2); ctx.fill();
      // tower window
      const winLit = !v.has('window-light');
      if (winLit) radialGlow(ctx, 280, 330, 56, '#ffb84d', 0.6);
      ctx.fillStyle = winLit ? '#ffc46b' : '#16262e';
      roundedRectPath(ctx, 260, 306, 40, 52, 18); ctx.fill();
      ctx.strokeStyle = '#22383e'; ctx.lineWidth = 3.4;
      ctx.beginPath(); ctx.moveTo(280, 306); ctx.lineTo(280, 358); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(260, 332); ctx.lineTo(300, 332); ctx.stroke();
      // sunken gear half-buried in coral
      paintGear(ctx, 150, 280, 46, 12, '#8a7a4a', '#1d4a5e', v.has('gear-coral') ? 1.1 : 0.2);
      paintCoralBranch(ctx, 118, 322, 0.7, '#e8a2c9');
      // anglerfish in the gloom
      ctx.save();
      ctx.translate(492, 310);
      ctx.fillStyle = '#2a3a52';
      ctx.beginPath(); ctx.ellipse(0, 0, 36, 26, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(32, 0); ctx.lineTo(56, -16); ctx.lineTo(56, 16);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#e8f2f8';
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(-34 + i * 7, 8);
        ctx.lineTo(-31 + i * 7, 16);
        ctx.lineTo(-28 + i * 7, 8);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#ffd98a';
      ctx.beginPath(); ctx.arc(-18, -8, 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#2a3a52'; ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(-8, -22);
      ctx.quadraticCurveTo(-24, -44, -40, -38);
      ctx.stroke();
      if (!v.has('angler-lure')) radialGlow(ctx, -42, -37, 34, '#bfe9ff', 0.9);
      ctx.fillStyle = v.has('angler-lure') ? '#4a5a6e' : '#dff4ff';
      ctx.beginPath(); ctx.arc(-42, -37, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      paintSandFloor(ctx, 5513, 424);
      paintCoralBranch(ctx, 84, 446, 1.5, v.has('coral-hue') ? '#e87a2e' : '#e85a7a');
      paintCoralBranch(ctx, 140, 452, 0.9, '#b89ae8');
      paintGiantClam(ctx, 168, 438, 0.78, !v.has('clam-pearl'));
      if (!v.has('anchor-gone')) {
        ctx.save();
        ctx.translate(462, 404);
        ctx.rotate(0.24);
        ctx.strokeStyle = '#3a3f46'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(0, -46); ctx.lineTo(0, 34); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-26, -30); ctx.lineTo(26, -30); ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 8, 34, 0.25, Math.PI - 0.25);
        ctx.stroke();
        ctx.fillStyle = '#3a3f46';
        for (const side of [-1, 1]) {
          ctx.beginPath();
          ctx.moveTo(side * 34, 16);
          ctx.lineTo(side * 20, 2);
          ctx.lineTo(side * 44, 0);
          ctx.closePath(); ctx.fill();
        }
        ctx.beginPath(); ctx.arc(0, -54, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      if (!v.has('crab-gone')) {
        ctx.save();
        ctx.translate(330, 440);
        ctx.fillStyle = '#d95a3a';
        ctx.beginPath(); ctx.ellipse(0, 0, 22, 14, 0, 0, Math.PI * 2); ctx.fill();
        for (const side of [-1, 1]) {
          ctx.beginPath(); ctx.arc(side * 30, -12, 10, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#d95a3a'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.moveTo(side * 16, 6 + i * 4);
            ctx.lineTo(side * (30 + i * 4), 16 + i * 3);
            ctx.stroke();
          }
          ctx.strokeStyle = '#8a3220'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(side * 7, -12); ctx.lineTo(side * 9, -22); ctx.stroke();
          ctx.fillStyle = '#2a140c';
          ctx.beginPath(); ctx.arc(side * 9, -23, 3.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#d95a3a';
        }
        ctx.restore();
      }
      paintSeaweedFronds(ctx, 97, 516, 470, 5, 150, '#2e7a5a');
      paintSeaweedFronds(ctx, 101, 36, 470, 4, 104, '#358a64');
      paintBubbleTrail(ctx, 103, 388, 420, 10, 210);
      paintForegroundFraming(ctx, this.seed + 41, 'rgba(6,22,30,0.88)', 26);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
  {
    id: 'abyssal-vault',
    world: 'The Sunken Archive',
    title: 'The Abyssal Vault',
    seed: 5503,
    diffs: [
      { id: 'chest-lid', x: 280, y: 372, r: 62, label: 'the treasure chest slams shut' },
      { id: 'crown-gem', x: 120, y: 150, r: 44, label: "the crown's great gem turns green" },
      { id: 'clam-pearl', x: 452, y: 428, r: 46, label: 'the giant clam has lost its pearl' },
      { id: 'jellyfish-count', x: 452, y: 110, r: 46, label: 'a jellyfish drifts away' },
      { id: 'coin-pile', x: 120, y: 420, r: 48, label: 'the coin pile sinks lower' },
      { id: 'helmet-visor', x: 84, y: 282, r: 46, label: "the diver's helmet goes dark" },
      { id: 'brass-key', x: 476, y: 252, r: 42, label: 'the great brass key is gone' },
      { id: 'hourglass-sand', x: 392, y: 330, r: 40, label: 'the hourglass has run out' },
      { id: 'eel-porthole', x: 280, y: 104, r: 50, label: 'the eel leaves the vault porthole' },
      { id: 'starfish-door', x: 196, y: 210, r: 40, label: 'the door starfish turns orange' },
      { id: 'map-x', x: 150, y: 300, r: 44, label: 'the X on the treasure map moves' },
      { id: 'bubble-heart', x: 360, y: 180, r: 40, label: 'the bubble column stops' },
      { id: 'coral-arch', x: 500, y: 360, r: 42, label: 'the arch coral changes colour' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#1d5a6e'], [0.55, '#143c50'], [1, '#0c2838'],
      ]);
      paintLightRaysUnderWater(ctx, 107, 5, 0.2);
      paintDustMotesInLight(ctx, 5523, 280, 210, 270, 210, 130, '#ffe9b8');
      // the great vault door, round as a clock face
      radialGlow(ctx, 280, 196, 190, '#c9a24d', 0.3);
      ctx.fillStyle = '#5a4a2e';
      ctx.beginPath(); ctx.arc(280, 196, 138, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6e5c38';
      ctx.beginPath(); ctx.arc(280, 196, 122, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(40,30,16,0.7)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(280, 196, 104, 0, Math.PI * 2); ctx.stroke();
      paintGear(ctx, 280, 196, 74, 16, '#8a6a3b', '#4a3c22', 0.3);
      paintRoundPorthole(ctx, 280, 104, 40, '#8a6a3b');
      ctx.save();
      ctx.beginPath(); ctx.arc(280, 104, 34, 0, Math.PI * 2); ctx.clip();
      if (!v.has('eel-porthole')) {
        ctx.strokeStyle = '#3a8a6a';
        ctx.lineWidth = 13;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(238, 122);
        ctx.quadraticCurveTo(268, 88, 296, 108);
        ctx.quadraticCurveTo(314, 120, 326, 104);
        ctx.stroke();
        ctx.fillStyle = '#dff6ee';
        ctx.beginPath(); ctx.arc(322, 102, 3.4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      // starfish clinging to the door
      ctx.fillStyle = v.has('starfish-door') ? '#e87a2e' : '#e85a7a';
      ctx.save();
      ctx.translate(196, 210);
      ctx.rotate(0.4);
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
        const r = i % 2 === 0 ? 27 : 11;
        const px = Math.cos(a) * r;
        const py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath(); ctx.fill();
      ctx.restore();
      // crown on its coral plinth
      paintCoralBranch(ctx, 120, 206, 1.0, '#b89ae8');
      ctx.save();
      ctx.translate(120, 150);
      radialGlow(ctx, 0, 0, 66, '#ffd98a', 0.55);
      ctx.fillStyle = '#e8b84d';
      ctx.beginPath();
      ctx.moveTo(-42, 22); ctx.lineTo(-46, -20); ctx.lineTo(-22, 2);
      ctx.lineTo(0, -34); ctx.lineTo(22, 2); ctx.lineTo(46, -20); ctx.lineTo(42, 22);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#c9932e';
      ctx.fillRect(-42, 14, 84, 10);
      ctx.fillStyle = v.has('crown-gem') ? '#3ad97a' : '#d93a5a';
      ctx.beginPath(); ctx.arc(0, 2, 10, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#6ab8e8';
      ctx.beginPath(); ctx.arc(-27, 8, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(27, 8, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      paintJellyfish(ctx, 452, 96, 1.15, '#e88ab8');
      if (!v.has('jellyfish-count')) paintJellyfish(ctx, 500, 160, 0.72, '#8ad9e8');
      if (!v.has('bubble-heart')) paintBubbleTrail(ctx, 109, 360, 300, 13, 190);
      // diver helmet on the rocks
      paintDiverHelmet(ctx, 84, 282, 1.0, !v.has('helmet-visor'));
      // treasure map pinned to a rock
      ctx.save();
      ctx.translate(150, 300);
      ctx.rotate(-0.08);
      ctx.fillStyle = '#e8d9b0';
      roundedRectPath(ctx, -52, -38, 104, 76, 6); ctx.fill();
      ctx.strokeStyle = 'rgba(122,90,50,0.8)'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-40, 22);
      ctx.quadraticCurveTo(-14, -8, 8, 4);
      ctx.quadraticCurveTo(24, 14, 38, -16);
      ctx.setLineDash([6, 5]);
      ctx.stroke();
      ctx.setLineDash([]);
      const xAt = v.has('map-x') ? [-30, -18] : [38, -16];
      ctx.strokeStyle = '#b03a3a'; ctx.lineWidth = 4.4; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(xAt[0] - 9, xAt[1] - 9); ctx.lineTo(xAt[0] + 9, xAt[1] + 9);
      ctx.moveTo(xAt[0] + 9, xAt[1] - 9); ctx.lineTo(xAt[0] - 9, xAt[1] + 9);
      ctx.stroke();
      ctx.restore();
      // the great brass key, hanging by the door
      if (!v.has('brass-key')) {
        ctx.save();
        ctx.translate(476, 252);
        ctx.rotate(0.5);
        radialGlow(ctx, 0, 0, 52, '#ffd98a', 0.5);
        ctx.strokeStyle = '#e8b84d'; ctx.lineWidth = 9;
        ctx.beginPath(); ctx.arc(0, -30, 17, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, -13); ctx.lineTo(0, 44); ctx.stroke();
        ctx.fillStyle = '#e8b84d';
        ctx.fillRect(0, 24, 20, 9);
        ctx.fillRect(0, 38, 15, 9);
        ctx.restore();
      }
      // hourglass on a stone
      ctx.save();
      ctx.translate(392, 330);
      ctx.fillStyle = '#4a3421';
      ctx.fillRect(-24, -40, 48, 8);
      ctx.fillRect(-24, 32, 48, 8);
      ctx.fillStyle = 'rgba(220,240,248,0.4)';
      ctx.beginPath();
      ctx.moveTo(-18, -32); ctx.lineTo(18, -32); ctx.lineTo(3, 0); ctx.lineTo(18, 32);
      ctx.lineTo(-18, 32); ctx.lineTo(-3, 0);
      ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#ffd98a';
      if (!v.has('hourglass-sand')) {
        ctx.beginPath();
        ctx.moveTo(-13, -32); ctx.lineTo(13, -32); ctx.lineTo(2, -8); ctx.lineTo(-2, -8);
        ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.ellipse(0, 28, 12, 5, 0, Math.PI, 0); ctx.fill();
      } else {
        ctx.beginPath(); ctx.ellipse(0, 27, 16, 8, 0, Math.PI, 0); ctx.fill();
      }
      ctx.restore();
      paintSandFloor(ctx, 5524, 420);
      // coin pile, chest, clam: the vault's floor treasure
      const pileH = v.has('coin-pile') ? 16 : 40;
      ctx.fillStyle = '#e8b84d';
      ctx.beginPath(); ctx.ellipse(120, 448, 64, pileH, 0, Math.PI, 0); ctx.fill();
      ctx.fillStyle = '#ffd98a';
      const coinRnd = seededRandom(888);
      for (let i = 0; i < 34; i++) {
        ctx.beginPath();
        ctx.arc(120 + (coinRnd() - 0.5) * 112, 448 - coinRnd() * pileH, 5.6, 0, Math.PI * 2);
        ctx.fill();
      }
      paintTreasureChest(ctx, 280, 424, 1.18, !v.has('chest-lid'), '#d93a5a');
      paintGiantClam(ctx, 452, 440, 1.0, !v.has('clam-pearl'));
      paintCoralBranch(ctx, 500, 440, 1.25, v.has('coral-arch') ? '#6ab8a8' : '#e87a8a');
      paintCoralBranch(ctx, 36, 452, 0.95, '#e8a24d');
      paintSeaweedFronds(ctx, 113, 528, 470, 4, 120, '#2e7a5a');
      paintFishSchool(ctx, 127, 96, 70, 8, '#ffd98a', 1);
      paintForegroundFraming(ctx, this.seed + 41, 'rgba(6,22,30,0.88)', 26);
      paintGrainAndVignette(ctx, this.seed);
    },
  },
];
