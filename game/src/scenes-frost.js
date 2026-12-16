// scenes-frost.js — World VII: The Frostbound Station. The Atlas ends
// in bright snow under the aurora: a clockwork steam train at a lamplit
// platform, a signal tower over a frozen lake, and the warm carriage of
// the Midnight Express. Ice blue, white and aurora green-violet against
// every darker world before it — 13 to 15 differences, the last hunt.

import {
  PANEL_W, PANEL_H, verticalGradient, radialGlow, paintGear, paintClockFace,
  paintHangingLantern, paintOwl, paintGrainAndVignette, paintStarfield,
  paintAuroraRibbons, paintSnowfall, paintIcicles, paintPineTreeSnowy,
  paintSnowDrift, paintSnowBankForeground, paintFrostedGlassCorners,
  paintSuitcase, paintPlatformLamp, roundedRectPath, seededRandom,
} from './render.js';

const FROST_CLOCK = {
  rim: '#2c4a6e', face: '#fdf6e0', tick: '#33506e', hands: '#1d2f47', glow: '#ffe9b8',
};
const AURORA_GREEN = ['rgba(63,232,168,0.85)', 'rgba(46,197,217,0.8)', 'rgba(122,106,232,0.75)'];
const AURORA_VIOLET = ['rgba(180,106,232,0.9)', 'rgba(232,106,194,0.82)', 'rgba(90,122,232,0.8)'];

/** Snow-capped mountain ridge behind the station, seeded peaks. */
function paintSnowyMountains(ctx, seed, baseY, rockColor, snowColor) {
  const rnd = seededRandom(seed);
  const peaks = [];
  for (let x = -30; x <= PANEL_W + 30; x += 64) {
    peaks.push([x + rnd() * 22, baseY - 52 - rnd() * 86]);
  }
  ctx.fillStyle = rockColor;
  ctx.beginPath();
  ctx.moveTo(-30, baseY + 6);
  for (const [x, y] of peaks) ctx.lineTo(x, y);
  ctx.lineTo(PANEL_W + 30, baseY + 6);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = snowColor;
  for (const [x, y] of peaks) {
    ctx.beginPath();
    ctx.moveTo(x - 21, y + 30);
    ctx.lineTo(x, y);
    ctx.lineTo(x + 21, y + 30);
    ctx.lineTo(x + 8, y + 22);
    ctx.lineTo(x, y + 31);
    ctx.lineTo(x - 9, y + 21);
    ctx.closePath(); ctx.fill();
  }
}

/** A pale winter moon; the drift thins it to a crescent. */
function paintFrostMoon(ctx, x, y, r, crescent) {
  radialGlow(ctx, x, y, r * 3.2, '#eaf4ff', 0.5);
  ctx.fillStyle = '#f4f9ff';
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(168,196,228,0.6)';
  for (const [dx, dy, dr] of [[-0.34, -0.18, 0.17], [0.24, 0.3, 0.13], [0.06, -0.44, 0.1]]) {
    ctx.beginPath(); ctx.arc(x + dx * r, y + dy * r, dr * r, 0, Math.PI * 2); ctx.fill();
  }
  if (crescent) {
    // Sky-coloured bite, not transparency: the panel behind is bright.
    ctx.fillStyle = '#46679f';
    ctx.beginPath(); ctx.arc(x + r * 0.52, y - r * 0.22, r * 0.84, 0, Math.PI * 2); ctx.fill();
  }
}

/** Clock on an iron post, snow cap and a wreath under the dial. */
function paintStationClockPost(ctx, x, y, baseY, hands) {
  ctx.fillStyle = '#22344a';
  ctx.fillRect(x - 4, y + 30, 8, baseY - y - 30);
  ctx.beginPath();
  ctx.moveTo(x - 16, baseY); ctx.lineTo(x - 7, baseY - 18);
  ctx.lineTo(x + 7, baseY - 18); ctx.lineTo(x + 16, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillRect(x - 11, y + 58, 22, 6);
  paintClockFace(ctx, x, y, 37, hands[0], hands[1], FROST_CLOCK);
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath(); ctx.ellipse(x, y - 37, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  // holly wreath hung below the dial
  ctx.strokeStyle = '#2e6e4e';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(x, y + 82, 15, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#d93a4a';
  const rnd = seededRandom(771);
  for (let i = 0; i < 9; i++) {
    const a = rnd() * Math.PI * 2;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * 15, y + 82 + Math.sin(a) * 15, 3.2, 0, Math.PI * 2); ctx.fill();
  }
}

/** Departures board: the drift moves the red row to another train. */
function paintTimetableBoard(ctx, x, y, redRow) {
  ctx.fillStyle = '#3a2c1c';
  ctx.fillRect(x - 46, y + 40, 9, 196);
  ctx.fillRect(x + 37, y + 40, 9, 196);
  ctx.fillStyle = '#fdf6e0';
  roundedRectPath(ctx, x - 58, y - 48, 116, 96, 8); ctx.fill();
  ctx.strokeStyle = '#2c4a6e';
  ctx.lineWidth = 5;
  roundedRectPath(ctx, x - 58, y - 48, 116, 96, 8); ctx.stroke();
  ctx.fillStyle = '#2c4a6e';
  ctx.fillRect(x - 58, y - 48, 116, 24);
  ctx.fillStyle = '#fdf6e0';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('DEPARTURES', x, y - 31);
  const rows = [['23:55', 'EXPRESS'], ['00:40', 'AURORA'], ['01:15', 'FROST'], ['02:05', 'EMBER']];
  rows.forEach(([time, name], i) => {
    const ry = y - 8 + i * 17;
    if (i === redRow) {
      ctx.fillStyle = 'rgba(217,58,74,0.22)';
      ctx.fillRect(x - 52, ry - 12, 104, 16);
    }
    ctx.fillStyle = i === redRow ? '#b02a38' : '#33506e';
    ctx.font = 'bold 12.5px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(time, x - 48, ry);
    ctx.fillText(name, x + 2, ry);
  });
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath(); ctx.ellipse(x, y - 50, 52, 7, 0, 0, Math.PI * 2); ctx.fill();
  paintIcicles(ctx, 772, x - 50, y + 48, 100, 9, 26);
}

/** A snowman in a striped scarf and top hat, twig arms raised. */
function paintSnowman(ctx, x, baseY, scale, scarfColor) {
  ctx.strokeStyle = '#5e4028';
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 22 * scale, baseY - 76 * scale);
  ctx.lineTo(x - 52 * scale, baseY - 104 * scale);
  ctx.moveTo(x - 44 * scale, baseY - 96 * scale);
  ctx.lineTo(x - 56 * scale, baseY - 112 * scale);
  ctx.moveTo(x + 22 * scale, baseY - 76 * scale);
  ctx.lineTo(x + 50 * scale, baseY - 96 * scale);
  ctx.moveTo(x + 42 * scale, baseY - 90 * scale);
  ctx.lineTo(x + 58 * scale, baseY - 100 * scale);
  ctx.stroke();
  for (const [cy, r] of [[baseY - 32 * scale, 34], [baseY - 82 * scale, 25], [baseY - 120 * scale, 19]]) {
    const g = ctx.createRadialGradient(x - r * scale * 0.4, cy - r * scale * 0.4, 3, x, cy, r * scale * 1.25);
    g.addColorStop(0, '#ffffff');
    g.addColorStop(1, '#c4dcf2');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(x, cy, r * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#22344a';
  for (const dy of [-92, -76]) {
    ctx.beginPath(); ctx.arc(x, baseY + dy * scale, 3.4 * scale, 0, Math.PI * 2); ctx.fill();
  }
  for (const dx of [-7, 7]) {
    ctx.beginPath(); ctx.arc(x + dx * scale, baseY - 126 * scale, 2.8 * scale, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#e87a2e';
  ctx.beginPath();
  ctx.moveTo(x, baseY - 120 * scale);
  ctx.lineTo(x + 24 * scale, baseY - 116 * scale);
  ctx.lineTo(x, baseY - 113 * scale);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(34,52,74,0.8)';
  ctx.lineWidth = 2 * scale;
  ctx.beginPath(); ctx.arc(x + 2 * scale, baseY - 116 * scale, 8 * scale, 0.3, 1.9); ctx.stroke();
  // scarf: wrap plus a tail with fringe — the drift recolours it
  ctx.fillStyle = scarfColor;
  roundedRectPath(ctx, x - 20 * scale, baseY - 106 * scale, 40 * scale, 12 * scale, 6 * scale); ctx.fill();
  ctx.save();
  ctx.translate(x + 13 * scale, baseY - 96 * scale);
  ctx.rotate(0.16);
  ctx.fillRect(-7 * scale, 0, 14 * scale, 34 * scale);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(-7 * scale, 8 * scale, 14 * scale, 5 * scale);
  ctx.fillRect(-7 * scale, 21 * scale, 14 * scale, 5 * scale);
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(x - 20 * scale, baseY - 102 * scale, 40 * scale, 4 * scale);
  // top hat, tilted, with a snow brim
  ctx.save();
  ctx.translate(x - 3 * scale, baseY - 138 * scale);
  ctx.rotate(-0.14);
  ctx.fillStyle = '#22344a';
  ctx.fillRect(-13 * scale, -30 * scale, 26 * scale, 32 * scale);
  ctx.beginPath(); ctx.ellipse(0, 2 * scale, 24 * scale, 6 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d93a4a';
  ctx.fillRect(-13 * scale, -9 * scale, 26 * scale, 8 * scale);
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath(); ctx.ellipse(0, -30 * scale, 15 * scale, 5 * scale, 0, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

/**
 * The clockwork locomotive: teal boiler, brass dome, a great gear
 * turning on its flank, red drivers, snow on every ledge. Each drift
 * flips one named part — lamp, steam, gear, cab window, number plate.
 */
function paintClockworkLocomotive(ctx, opts) {
  const { headlampLit, steamPresent, gearAngle, cabWindowLit, plateColor } = opts;
  if (steamPresent) {
    const puffs = [[390, 150, 21], [378, 122, 27], [362, 96, 33], [340, 74, 38], [314, 58, 42]];
    for (const [px, py, pr] of puffs) {
      const g = ctx.createRadialGradient(px - pr * 0.3, py - pr * 0.3, 2, px, py, pr);
      g.addColorStop(0, 'rgba(255,255,255,0.96)');
      g.addColorStop(1, 'rgba(205,225,245,0.25)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(px, py, pr, 0, Math.PI * 2); ctx.fill();
    }
  }
  // cab first, so the boiler overlaps its front edge
  ctx.fillStyle = '#7a2436';
  roundedRectPath(ctx, 462, 204, 88, 148, 8); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(462, 204, 88, 10);
  if (cabWindowLit) radialGlow(ctx, 504, 242, 52, '#ffb84d', 0.55);
  ctx.fillStyle = cabWindowLit ? '#ffd98a' : '#33506e';
  roundedRectPath(ctx, 482, 218, 44, 50, 9); ctx.fill();
  ctx.strokeStyle = '#fdf6e0';
  ctx.lineWidth = 4;
  roundedRectPath(ctx, 482, 218, 44, 50, 9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(504, 218); ctx.lineTo(504, 268); ctx.stroke();
  if (cabWindowLit) {
    // the driver at the controls: cap, head and shoulders in profile
    ctx.fillStyle = 'rgba(60,32,20,0.88)';
    ctx.beginPath(); ctx.arc(498, 243, 8.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(486, 268);
    ctx.quadraticCurveTo(488, 252, 498, 250);
    ctx.quadraticCurveTo(510, 252, 512, 268);
    ctx.closePath(); ctx.fill();
    ctx.fillRect(488, 233, 21, 5);
    ctx.beginPath(); ctx.ellipse(498, 233, 10, 4.6, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(60,32,20,0.88)';
    ctx.lineWidth = 4.4;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(506, 258); ctx.lineTo(518, 250); ctx.stroke();
  }
  ctx.fillStyle = '#22344a';
  ctx.beginPath();
  ctx.moveTo(452, 208); ctx.lineTo(560, 208); ctx.lineTo(548, 190); ctx.lineTo(464, 190);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.97)';
  ctx.beginPath(); ctx.ellipse(506, 191, 50, 8, 0, 0, Math.PI * 2); ctx.fill();
  paintIcicles(ctx, 773, 458, 208, 92, 8, 22);
  // boiler barrel with brass bands and a handrail
  const boiler = ctx.createLinearGradient(0, 246, 0, 338);
  boiler.addColorStop(0, '#1d7a8a');
  boiler.addColorStop(0.45, '#14586b');
  boiler.addColorStop(1, '#0d3d4d');
  ctx.fillStyle = boiler;
  roundedRectPath(ctx, 316, 246, 158, 92, 40); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  roundedRectPath(ctx, 330, 254, 132, 16, 8); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  for (const bx of [352, 398, 444]) ctx.fillRect(bx, 248, 7, 88);
  ctx.strokeStyle = '#e8c98a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(326, 272); ctx.lineTo(466, 272); ctx.stroke();
  // smokebox door at the front
  ctx.fillStyle = '#22344a';
  ctx.beginPath(); ctx.arc(322, 292, 44, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9a24d';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(322, 292, 44, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(322, 292, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#e8c98a';
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(322 + Math.cos(a) * 37, 292 + Math.sin(a) * 37, 3, 0, Math.PI * 2); ctx.fill();
  }
  // chimney, steam dome, whistle
  ctx.fillStyle = '#22344a';
  ctx.beginPath();
  ctx.moveTo(378, 252); ctx.lineTo(384, 196); ctx.lineTo(372, 178);
  ctx.lineTo(408, 178); ctx.lineTo(396, 196); ctx.lineTo(402, 252);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.9)';
  ctx.beginPath(); ctx.ellipse(390, 178, 19, 5, 0, 0, Math.PI * 2); ctx.fill();
  const dome = ctx.createLinearGradient(0, 214, 0, 252);
  dome.addColorStop(0, '#ffe9a8');
  dome.addColorStop(1, '#a87f36');
  ctx.fillStyle = dome;
  ctx.beginPath(); ctx.ellipse(436, 250, 21, 30, 0, Math.PI, 0); ctx.fill();
  ctx.fillRect(415, 246, 42, 8);
  ctx.fillStyle = '#c9a24d';
  ctx.fillRect(458, 216, 6, 34);
  ctx.fillRect(468, 224, 6, 26);
  // the great clockwork gear on the boiler's flank
  paintGear(ctx, 424, 306, 29, 11, '#e8b84d', '#14586b', gearAngle);
  // headlamp on the smokebox front
  if (headlampLit) {
    radialGlow(ctx, 296, 272, 74, '#ffd98a', 0.75);
    ctx.fillStyle = 'rgba(255,233,168,0.30)';
    ctx.beginPath();
    ctx.moveTo(292, 258); ctx.lineTo(196, 226); ctx.lineTo(196, 322); ctx.lineTo(292, 288);
    ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = '#8a6a2e';
  roundedRectPath(ctx, 292, 254, 32, 38, 6); ctx.fill();
  ctx.fillStyle = headlampLit ? '#fff3cf' : '#7a94ac';
  ctx.beginPath(); ctx.arc(308, 273, 12, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#5e4a1e';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(308, 273, 12, 0, Math.PI * 2); ctx.stroke();
  // running board, buffer beam, number plate
  ctx.fillStyle = '#22344a';
  ctx.fillRect(282, 338, 272, 14);
  ctx.fillStyle = 'rgba(246,251,255,0.9)';
  ctx.fillRect(282, 338, 272, 4);
  ctx.fillStyle = '#b02a38';
  ctx.fillRect(280, 352, 16, 26);
  ctx.fillStyle = '#454c60';
  ctx.beginPath(); ctx.arc(282, 365, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = plateColor;
  ctx.beginPath(); ctx.ellipse(352, 362, 27, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(30,20,10,0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(352, 362, 27, 13, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#22344a';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('7', 352, 367);
  // wheels: two red drivers with spokes, a small leading wheel, rods
  for (const [wx, wy, wr] of [[322, 394, 17], [388, 384, 27], [452, 384, 27], [522, 390, 21]]) {
    ctx.fillStyle = '#8a2432';
    ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e8c98a';
    ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(wx, wy, wr - 2, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.4;
      ctx.beginPath();
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + Math.cos(a) * (wr - 4), wy + Math.sin(a) * (wr - 4));
      ctx.stroke();
    }
    ctx.fillStyle = '#c9a24d';
    ctx.beginPath(); ctx.arc(wx, wy, 5.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = '#d8deea';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(388, 384); ctx.lineTo(452, 384); ctx.stroke();
}

/** Small two-aspect platform signal; the drift changes the lit lamp. */
function paintPlatformSignal(ctx, x, baseY, greenLit) {
  ctx.fillStyle = '#22344a';
  ctx.fillRect(x - 3.4, baseY - 92, 6.8, 92);
  ctx.beginPath();
  ctx.moveTo(x - 13, baseY); ctx.lineTo(x - 6, baseY - 14);
  ctx.lineTo(x + 6, baseY - 14); ctx.lineTo(x + 13, baseY);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#18263a';
  roundedRectPath(ctx, x - 15, baseY - 118, 30, 52, 8); ctx.fill();
  ctx.strokeStyle = '#fdf6e0';
  ctx.lineWidth = 2.4;
  roundedRectPath(ctx, x - 15, baseY - 118, 30, 52, 8); ctx.stroke();
  const aspects = [[baseY - 104, '#ff5a4d', !greenLit], [baseY - 80, '#3fe8a8', greenLit]];
  for (const [ly, color, lit] of aspects) {
    if (lit) radialGlow(ctx, x, ly, 34, color, 0.8);
    ctx.fillStyle = lit ? color : 'rgba(120,140,165,0.55)';
    ctx.beginPath(); ctx.arc(x, ly, 9.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath(); ctx.ellipse(x, baseY - 119, 17, 5.4, 0, 0, Math.PI * 2); ctx.fill();
}

/** A trackside cabin with a smoking chimney and icicled eaves. */
function paintTracksideCabin(ctx, x, y, w, h, iciclesPresent) {
  ctx.fillStyle = '#6e4a2e';
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(40,24,12,0.5)';
  ctx.lineWidth = 2;
  for (let ly = y + 14; ly < y + h; ly += 14) {
    ctx.beginPath(); ctx.moveTo(x, ly); ctx.lineTo(x + w, ly); ctx.stroke();
  }
  ctx.fillStyle = '#4a3421';
  ctx.beginPath();
  ctx.moveTo(x - 12, y + 4); ctx.lineTo(x + w / 2, y - 44); ctx.lineTo(x + w + 12, y + 4);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.97)';
  ctx.beginPath();
  ctx.moveTo(x - 8, y - 2); ctx.lineTo(x + w / 2, y - 44); ctx.lineTo(x + w + 8, y - 2);
  ctx.lineTo(x + w - 6, y - 8); ctx.lineTo(x + w / 2, y - 34); ctx.lineTo(x + 6, y - 8);
  ctx.closePath(); ctx.fill();
  if (iciclesPresent) paintIcicles(ctx, 774, x - 6, y + 5, w + 12, 13, 34);
  // chimney with a curl of woodsmoke
  ctx.fillStyle = '#7a5a48';
  ctx.fillRect(x + w - 30, y - 52, 16, 34);
  ctx.strokeStyle = 'rgba(240,246,255,0.75)';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + w - 22, y - 56);
  ctx.quadraticCurveTo(x + w - 6, y - 78, x + w - 20, y - 96);
  ctx.quadraticCurveTo(x + w - 32, y - 110, x + w - 16, y - 124);
  ctx.stroke();
  radialGlow(ctx, x + 30, y + 44, 40, '#ffb84d', 0.5);
  ctx.fillStyle = '#ffd98a';
  roundedRectPath(ctx, x + 16, y + 26, 30, 36, 5); ctx.fill();
  ctx.strokeStyle = '#3a2c1c';
  ctx.lineWidth = 3;
  roundedRectPath(ctx, x + 16, y + 26, 30, 36, 5); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 31, y + 26); ctx.lineTo(x + 31, y + 62);
  ctx.moveTo(x + 16, y + 44); ctx.lineTo(x + 46, y + 44);
  ctx.stroke();
  ctx.fillStyle = '#4a3421';
  roundedRectPath(ctx, x + w - 42, y + 34, 30, h - 34, 5); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.arc(x + w - 20, y + 66, 3.4, 0, Math.PI * 2); ctx.fill();
  // stacked firewood beside the door
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 4 - row; i++) {
      ctx.fillStyle = ['#8a5a30', '#a86a38', '#6e4520'][(row + i) % 3];
      ctx.beginPath();
      ctx.arc(x + w + 14 + i * 15 + row * 7, y + h - 9 - row * 14, 7.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#e8cfa8';
      ctx.beginPath();
      ctx.arc(x + w + 14 + i * 15 + row * 7, y + h - 9 - row * 14, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** The signal tower: stone shaft, clock, lit window, wreath door. */
function paintSignalTower(ctx, clockHands, windowLit, wreathColor) {
  const x = 280;
  ctx.fillStyle = '#8aa4ba';
  ctx.beginPath();
  ctx.moveTo(x - 56, 372); ctx.lineTo(x - 46, 100); ctx.lineTo(x + 46, 100); ctx.lineTo(x + 56, 372);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(50,74,102,0.45)';
  ctx.lineWidth = 2;
  for (let ly = 124; ly < 372; ly += 26) {
    ctx.beginPath(); ctx.moveTo(x - 54 + (ly - 100) * 0.04, ly); ctx.lineTo(x + 54 - (ly - 100) * 0.04, ly); ctx.stroke();
  }
  const rnd = seededRandom(775);
  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  for (let i = 0; i < 26; i++) {
    ctx.fillRect(x - 48 + rnd() * 92, 108 + rnd() * 252, 12 + rnd() * 16, 5);
  }
  // steep roof with snow and a weather vane
  ctx.fillStyle = '#33506e';
  ctx.beginPath();
  ctx.moveTo(x - 64, 104); ctx.lineTo(x, 38); ctx.lineTo(x + 64, 104);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.97)';
  ctx.beginPath();
  ctx.moveTo(x - 52, 96); ctx.lineTo(x, 42); ctx.lineTo(x + 52, 96);
  ctx.lineTo(x + 38, 92); ctx.lineTo(x, 56); ctx.lineTo(x - 38, 92);
  ctx.closePath(); ctx.fill();
  paintIcicles(ctx, 776, x - 60, 104, 120, 12, 28);
  ctx.strokeStyle = '#22344a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, 40); ctx.lineTo(x, 14); ctx.stroke();
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath();
  ctx.moveTo(x, 10); ctx.lineTo(x + 20, 17); ctx.lineTo(x, 24);
  ctx.closePath(); ctx.fill();
  paintClockFace(ctx, x, 138, 33, clockHands[0], clockHands[1], FROST_CLOCK);
  // arched window, warm or dark
  if (windowLit) radialGlow(ctx, x, 224, 54, '#ffb84d', 0.55);
  ctx.fillStyle = windowLit ? '#ffd98a' : '#33506e';
  ctx.beginPath();
  ctx.moveTo(x - 18, 248); ctx.lineTo(x - 18, 214);
  ctx.arc(x, 214, 18, Math.PI, 0);
  ctx.lineTo(x + 18, 248);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#fdf6e0';
  ctx.lineWidth = 3.6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x, 196); ctx.lineTo(x, 248);
  ctx.moveTo(x - 18, 224); ctx.lineTo(x + 18, 224);
  ctx.stroke();
  if (windowLit) {
    ctx.fillStyle = 'rgba(60,32,20,0.8)';
    ctx.beginPath(); ctx.arc(x - 7, 228, 6.4, 0, Math.PI * 2); ctx.fill();
  }
  // small side window and a hanging lantern by the door
  ctx.fillStyle = '#ffd98a';
  roundedRectPath(ctx, x - 42, 262, 20, 26, 4); ctx.fill();
  ctx.strokeStyle = '#fdf6e0';
  ctx.lineWidth = 2.6;
  roundedRectPath(ctx, x - 42, 262, 20, 26, 4); ctx.stroke();
  paintHangingLantern(ctx, x + 42, 292, 34, '#ffb84d', true);
  // arched door with a wreath — the drift recolours its berries
  ctx.fillStyle = '#4a3421';
  ctx.beginPath();
  ctx.moveTo(x - 24, 372); ctx.lineTo(x - 24, 322);
  ctx.arc(x, 322, 24, Math.PI, 0);
  ctx.lineTo(x + 24, 372);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,12,6,0.6)';
  ctx.lineWidth = 2.4;
  for (const dx of [-12, 0, 12]) {
    ctx.beginPath(); ctx.moveTo(x + dx, 304); ctx.lineTo(x + dx, 372); ctx.stroke();
  }
  ctx.strokeStyle = '#2e6e4e';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(x, 330, 16, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = wreathColor;
  const berryRnd = seededRandom(777);
  for (let i = 0; i < 11; i++) {
    const a = berryRnd() * Math.PI * 2;
    ctx.beginPath(); ctx.arc(x + Math.cos(a) * 16, 330 + Math.sin(a) * 16, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.arc(x + 15, 348, 3.6, 0, Math.PI * 2); ctx.fill();
}

/** Semaphore gantry: striped arm, counterweight, ladder, lamp. */
function paintSemaphoreGantry(ctx, armRaised, lampColor) {
  const x = 404;
  ctx.fillStyle = '#22344a';
  ctx.fillRect(x - 5, 118, 10, 254);
  ctx.fillRect(x - 26, 118, 52, 8);
  ctx.strokeStyle = '#33506e';
  ctx.lineWidth = 3.4;
  for (let ly = 150; ly < 360; ly += 24) {
    ctx.beginPath(); ctx.moveTo(x - 14, ly); ctx.lineTo(x + 14, ly); ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x - 14, 140); ctx.lineTo(x - 14, 366);
  ctx.moveTo(x + 14, 140); ctx.lineTo(x + 14, 366);
  ctx.stroke();
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath(); ctx.ellipse(x, 117, 28, 6, 0, 0, Math.PI * 2); ctx.fill();
  // the arm pivots at the post top; raised means the line is clear
  ctx.save();
  ctx.translate(x, 142);
  ctx.rotate(armRaised ? -0.72 : 0);
  ctx.fillStyle = '#d93a4a';
  roundedRectPath(ctx, 0, -9, 82, 18, 5); ctx.fill();
  ctx.fillStyle = '#fdf6e0';
  ctx.fillRect(52, -9, 17, 18);
  ctx.beginPath(); ctx.arc(74, 0, 6.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#454c60';
  ctx.beginPath(); ctx.arc(x, 142, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c9a24d';
  ctx.beginPath(); ctx.arc(x, 142, 4.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#22344a';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x - 6, 150); ctx.lineTo(x - 30, 196); ctx.stroke();
  ctx.fillStyle = '#454c60';
  ctx.beginPath(); ctx.arc(x - 32, 204, 11, 0, Math.PI * 2); ctx.fill();
  // spectacle lamp below the arm
  radialGlow(ctx, x, 246, 36, lampColor, 0.75);
  ctx.fillStyle = '#18263a';
  roundedRectPath(ctx, x - 14, 228, 28, 38, 7); ctx.fill();
  ctx.fillStyle = lampColor;
  ctx.beginPath(); ctx.arc(x, 247, 9.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fdf6e0';
  ctx.lineWidth = 2.4;
  roundedRectPath(ctx, x - 14, 228, 28, 38, 7); ctx.stroke();
}

/** A reindeer in a knitted scarf, breath fogging in the cold. */
function paintReindeer(ctx, x, baseY, scale, scarfColor) {
  ctx.save();
  ctx.translate(x, baseY);
  ctx.scale(scale, scale);
  ctx.strokeStyle = '#6e4a2e';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (const [lx, bend] of [[-34, -4], [-20, 5], [26, -5], [40, 4]]) {
    ctx.beginPath();
    ctx.moveTo(lx, -52);
    ctx.quadraticCurveTo(lx + bend, -28, lx + bend * 0.4, -2);
    ctx.stroke();
    ctx.fillStyle = '#3a2c1c';
    ctx.fillRect(lx + bend * 0.4 - 5, -6, 11, 6);
  }
  const body = ctx.createLinearGradient(0, -104, 0, -44);
  body.addColorStop(0, '#a87850');
  body.addColorStop(1, '#7a5232');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(0, -74, 52, 31, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.85)';
  ctx.beginPath(); ctx.ellipse(-4, -100, 40, 10, -0.06, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8dcc8';
  ctx.beginPath(); ctx.ellipse(6, -58, 34, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-52, -88, 11, 8, -0.5, 0, Math.PI * 2); ctx.fill();
  // neck and head, turned toward the viewer-left
  ctx.fillStyle = '#8a6240';
  ctx.beginPath();
  ctx.moveTo(34, -92); ctx.lineTo(58, -128); ctx.lineTo(76, -118); ctx.lineTo(52, -72);
  ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.ellipse(70, -126, 21, 15, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8dcc8';
  ctx.beginPath(); ctx.ellipse(84, -118, 12, 9, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b02a38';
  ctx.beginPath(); ctx.arc(93, -121, 5.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.beginPath(); ctx.arc(66, -131, 3.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(67.4, -132.4, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6240';
  ctx.beginPath(); ctx.ellipse(52, -136, 10, 5.4, -0.7, 0, Math.PI * 2); ctx.fill();
  // branching antlers
  ctx.strokeStyle = '#5e4028';
  ctx.lineWidth = 4.4;
  for (const [ox, lean] of [[58, -0.5], [70, 0.24]]) {
    ctx.beginPath();
    ctx.moveTo(ox, -140);
    ctx.quadraticCurveTo(ox + lean * 26, -168, ox + lean * 44, -192);
    ctx.stroke();
    ctx.lineWidth = 3.4;
    for (const [t, len] of [[0.34, 20], [0.58, 24], [0.82, 19]]) {
      const bx = ox + lean * 44 * t;
      const by = -140 - 52 * t;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.quadraticCurveTo(bx - 12, by - len * 0.6, bx - 17, by - len);
      ctx.stroke();
    }
    ctx.lineWidth = 4.4;
  }
  // scarf and bell — the drift recolours the knit
  ctx.fillStyle = scarfColor;
  ctx.save();
  ctx.translate(52, -104);
  ctx.rotate(0.62);
  roundedRectPath(ctx, -24, -8, 48, 16, 8); ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.translate(38, -88);
  ctx.rotate(0.2);
  ctx.fillRect(-7, 0, 14, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(-7, 7, 14, 5);
  ctx.fillRect(-7, 19, 14, 5);
  ctx.restore();
  ctx.fillStyle = '#e8b84d';
  ctx.beginPath(); ctx.arc(58, -92, 6.4, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(240,246,255,0.65)';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(98, -114);
  ctx.quadraticCurveTo(112, -108, 108, -98);
  ctx.stroke();
  ctx.restore();
}

/** A wooden sled loaded with parcels on the frozen lake. */
function paintSledWithGifts(ctx, x, y, giftColor) {
  ctx.strokeStyle = '#7a4a26';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 62, y + 26);
  ctx.lineTo(x + 52, y + 26);
  ctx.quadraticCurveTo(x + 74, y + 24, x + 72, y + 4);
  ctx.stroke();
  ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(x - 52, y + 36); ctx.lineTo(x + 44, y + 36);
  ctx.stroke();
  ctx.fillStyle = '#8a5a30';
  for (const dx of [-44, -14, 16, 42]) ctx.fillRect(x + dx, y + 12, 7, 16);
  ctx.fillStyle = '#a86a38';
  roundedRectPath(ctx, x - 58, y, 118, 14, 5); ctx.fill();
  ctx.fillStyle = 'rgba(246,251,255,0.9)';
  ctx.fillRect(x - 58, y, 118, 4);
  // parcels: the big one changes colour, the rest are dressing
  const parcels = [
    [-38, -30, 46, 32, giftColor], [12, -26, 38, 28, '#2e7a8a'], [-16, -56, 34, 28, '#e8b84d'],
  ];
  for (const [dx, dy, w, h, color] of parcels) {
    ctx.fillStyle = color;
    roundedRectPath(ctx, x + dx, y + dy, w, h, 4); ctx.fill();
    ctx.fillStyle = 'rgba(253,246,224,0.9)';
    ctx.fillRect(x + dx + w / 2 - 3, y + dy, 6, h);
    ctx.fillRect(x + dx, y + dy + h / 2 - 3, w, 6);
    ctx.strokeStyle = 'rgba(253,246,224,0.95)';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(x + dx + w / 2 - 7, y + dy - 3, 7, 4.4, -0.5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x + dx + w / 2 + 7, y + dy - 3, 7, 4.4, 0.5, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.strokeStyle = '#b02a38';
  ctx.lineWidth = 3.4;
  ctx.beginPath();
  ctx.moveTo(x + 58, y + 8);
  ctx.quadraticCurveTo(x + 92, y + 20, x + 104, y + 34);
  ctx.stroke();
}

/** A pine strung with coloured bulbs; the drift makes them all gold. */
function paintDecoratedPine(ctx, x, baseY, h, allGold) {
  paintPineTreeSnowy(ctx, x, baseY, h, '#1d4a44');
  const rnd = seededRandom(778);
  const palette = ['#ff5a6a', '#ffd98a', '#3fe8a8', '#6ab8ff', '#e86ac2'];
  for (let i = 0; i < 30; i++) {
    const t = rnd();
    const ly = baseY - 18 - t * (h - 44);
    const spread = (1 - t) * h * 0.27;
    const lx = x + (rnd() - 0.5) * 2 * spread;
    const color = allGold ? '#ffd98a' : palette[Math.floor(rnd() * palette.length)];
    radialGlow(ctx, lx, ly, 13, color, 0.55);
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(lx, ly, 3.6, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#ffe9a8';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 13 : 5.6;
    const px = x + Math.cos(a) * r;
    const py = baseY - h - 6 + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
}

/**
 * One arched carriage window: aurora night outside, frost at the
 * corners, red curtains. `guest` names who is out there — a moon, a
 * reindeer, a snowman — or null once the drift has taken them.
 */
function paintCarriageWindow(ctx, x, y, w, h, guest, guestVariant) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.closePath();
  ctx.clip();
  verticalGradient(ctx, x, y, w, h, [
    [0, '#1d3268'], [0.55, '#3d639b'], [1, '#9fcbe8'],
  ]);
  paintAuroraRibbons(ctx, 779 + x, y + 16, AURORA_GREEN, 0.55);
  paintStarfield(ctx, 780 + x, 34, h * 0.6, '#ffffff');
  paintSnowyMountains(ctx, 781 + x, y + h - 34, '#6d97bd', '#eef6fd');
  paintSnowDrift(ctx, 782 + x, y + h - 40, '#eef6fd', 'rgba(140,180,220,0.4)');
  paintPineTreeSnowy(ctx, x + 16, y + h - 26, 62, '#1d4a44');
  paintPineTreeSnowy(ctx, x + w - 14, y + h - 22, 50, '#24544c');
  // The moon hangs in front of the ridge line: painted before the
  // mountains, it vanished behind them in both panels at once.
  if (guest === 'moon') paintFrostMoon(ctx, x + w / 2, y + 58, 21, false);
  if (guest === 'reindeer') paintReindeer(ctx, x + w / 2 - 8, y + h - 18, 0.52, '#d93a4a');
  if (guest === 'snowman') paintSnowman(ctx, x + w / 2, y + h - 14, 0.62, guestVariant);
  paintSnowfall(ctx, 783 + x, 42, 0.85);
  paintFrostedGlassCorners(ctx, x, y, w, h, 0.5);
  ctx.restore();
  ctx.strokeStyle = '#5e3a1c';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(x, y + h);
  ctx.lineTo(x, y + w / 2);
  ctx.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  ctx.lineTo(x + w, y + h);
  ctx.stroke();
  ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(x + w / 2, y + 4); ctx.lineTo(x + w / 2, y + h); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y + h * 0.58); ctx.lineTo(x + w, y + h * 0.58); ctx.stroke();
  // curtains tied back, snow on the sill
  for (const side of [0, 1]) {
    const cx = side === 0 ? x + 4 : x + w - 4;
    const dir = side === 0 ? 1 : -1;
    ctx.fillStyle = '#8a2436';
    ctx.beginPath();
    ctx.moveTo(cx, y + 26);
    ctx.quadraticCurveTo(cx + dir * 26, y + h * 0.4, cx + dir * 13, y + h * 0.62);
    ctx.quadraticCurveTo(cx + dir * 24, y + h * 0.8, cx + dir * 8, y + h - 4);
    ctx.lineTo(cx, y + h - 4);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c9a24d';
    ctx.beginPath(); ctx.arc(cx + dir * 14, y + h * 0.62, 4.4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#5e3a1c';
  ctx.fillRect(x - 8, y + h, w + 16, 10);
  ctx.fillStyle = 'rgba(246,251,255,0.95)';
  ctx.beginPath(); ctx.ellipse(x + w / 2, y + h + 1, w * 0.52, 5.4, 0, 0, Math.PI * 2); ctx.fill();
}

/** Seated animal passengers, each with one driftable accessory. */
function paintFoxPassenger(ctx, x, y, scarfColor) {
  ctx.fillStyle = '#2e6e7a';
  ctx.beginPath(); ctx.ellipse(x, y + 58, 34, 42, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e87a2e';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x + side * 20, y - 18);
    ctx.lineTo(x + side * 30, y - 52);
    ctx.lineTo(x + side * 6, y - 34);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7a3a1c';
    ctx.beginPath();
    ctx.moveTo(x + side * 22, y - 30);
    ctx.lineTo(x + side * 29, y - 50);
    ctx.lineTo(x + side * 13, y - 36);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e87a2e';
  }
  ctx.beginPath(); ctx.ellipse(x, y, 30, 27, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fdf0dc';
  ctx.beginPath(); ctx.ellipse(x, y + 13, 17, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x - 19, y + 8, 10, 12, 0.4, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 19, y + 8, 10, 12, -0.4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.beginPath(); ctx.ellipse(x, y + 7, 5.4, 4.2, 0, 0, Math.PI * 2); ctx.fill();
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.arc(x + side * 12, y - 6, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x + side * 12 + 1.2, y - 7.4, 1.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241a10';
  }
  ctx.strokeStyle = 'rgba(36,26,16,0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y + 12, 7, 0.3, Math.PI - 0.3); ctx.stroke();
  ctx.fillStyle = scarfColor;
  roundedRectPath(ctx, x - 24, y + 24, 48, 14, 7); ctx.fill();
  ctx.fillRect(x + 8, y + 34, 13, 30);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(x - 24, y + 29, 48, 4);
  ctx.fillRect(x + 8, y + 44, 13, 4);
  ctx.fillStyle = '#e87a2e';
  ctx.beginPath(); ctx.ellipse(x - 30, y + 66, 11, 20, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 30, y + 66, 11, 20, -0.5, 0, Math.PI * 2); ctx.fill();
}

function paintRabbitPassenger(ctx, x, y, bowColor) {
  ctx.fillStyle = '#7a4a6e';
  ctx.beginPath(); ctx.ellipse(x, y + 58, 32, 42, 0, 0, Math.PI * 2); ctx.fill();
  for (const [dx, lean] of [[-13, -0.16], [13, 0.2]]) {
    ctx.save();
    ctx.translate(x + dx, y - 22);
    ctx.rotate(lean);
    ctx.fillStyle = '#c9ccd8';
    ctx.beginPath(); ctx.ellipse(0, -34, 10, 38, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2b8c9';
    ctx.beginPath(); ctx.ellipse(0, -32, 5, 28, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = '#dfe3ee';
  ctx.beginPath(); ctx.ellipse(x, y, 28, 26, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(x, y + 12, 15, 12, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e87a9a';
  ctx.beginPath(); ctx.ellipse(x, y + 5, 4.6, 3.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 5, y + 10, 10, 9);
  ctx.strokeStyle = 'rgba(36,26,16,0.5)';
  ctx.lineWidth = 1.6;
  ctx.strokeRect(x - 5, y + 10, 10, 9);
  ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 19); ctx.stroke();
  ctx.fillStyle = '#241a10';
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.arc(x + side * 11, y - 5, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x + side * 11 + 1.3, y - 6.4, 1.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241a10';
  }
  ctx.fillStyle = 'rgba(242,160,180,0.7)';
  ctx.beginPath(); ctx.ellipse(x - 18, y + 8, 6.4, 4.2, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 18, y + 8, 6.4, 4.2, 0, 0, Math.PI * 2); ctx.fill();
  // the bow between the ears — the drift recolours it
  ctx.fillStyle = bowColor;
  for (const side of [-1, 1]) {
    ctx.beginPath();
    ctx.moveTo(x, y - 30);
    ctx.lineTo(x + side * 19, y - 40);
    ctx.lineTo(x + side * 19, y - 20);
    ctx.closePath(); ctx.fill();
  }
  ctx.beginPath(); ctx.arc(x, y - 30, 5.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#dfe3ee';
  ctx.beginPath(); ctx.ellipse(x - 28, y + 64, 10, 19, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 28, y + 64, 10, 19, -0.5, 0, Math.PI * 2); ctx.fill();
}

function paintPenguinPassenger(ctx, x, y, bookColor) {
  ctx.fillStyle = '#22344a';
  ctx.beginPath(); ctx.ellipse(x, y + 34, 34, 52, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fdf6e8';
  ctx.beginPath(); ctx.ellipse(x, y + 44, 23, 38, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#22344a';
  ctx.beginPath(); ctx.ellipse(x, y - 8, 25, 24, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fdf6e8';
  ctx.beginPath(); ctx.ellipse(x - 9, y - 10, 10, 13, 0.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 9, y - 10, 10, 13, -0.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a10';
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.arc(x + side * 8, y - 12, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x + side * 8 + 1.2, y - 13.4, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#241a10';
  }
  ctx.fillStyle = '#e87a2e';
  ctx.beginPath();
  ctx.moveTo(x - 6, y - 2); ctx.lineTo(x + 6, y - 2); ctx.lineTo(x, y + 6);
  ctx.closePath(); ctx.fill();
  // spectacles on a cord, and the book whose cover drifts
  ctx.strokeStyle = '#8a6a2e';
  ctx.lineWidth = 2;
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.arc(x + side * 8, y - 12, 7.4, 0, Math.PI * 2); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(x - 1, y - 13); ctx.lineTo(x + 1, y - 13); ctx.stroke();
  ctx.save();
  ctx.translate(x, y + 52);
  ctx.rotate(-0.05);
  ctx.fillStyle = bookColor;
  roundedRectPath(ctx, -27, -20, 54, 42, 4); ctx.fill();
  ctx.fillStyle = '#fdf6e0';
  ctx.fillRect(-23, -16, 21, 34);
  ctx.fillRect(2, -16, 21, 34);
  ctx.strokeStyle = 'rgba(90,70,50,0.65)';
  ctx.lineWidth = 1.7;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(-20, -9 + i * 7); ctx.lineTo(-5, -9 + i * 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(5, -9 + i * 7); ctx.lineTo(20, -9 + i * 7); ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = '#22344a';
  ctx.beginPath(); ctx.ellipse(x - 32, y + 44, 10, 24, 0.55, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 32, y + 44, 10, 24, -0.55, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#b02a38';
  ctx.beginPath();
  ctx.moveTo(x, y + 14); ctx.lineTo(x - 14, y + 7); ctx.lineTo(x - 14, y + 21);
  ctx.moveTo(x, y + 14); ctx.lineTo(x + 14, y + 7); ctx.lineTo(x + 14, y + 21);
  ctx.closePath(); ctx.fill();
}

function paintBearPassenger(ctx, x, y, hatColor) {
  ctx.fillStyle = '#33506e';
  ctx.beginPath(); ctx.ellipse(x, y + 60, 38, 44, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6240';
  for (const side of [-1, 1]) {
    ctx.beginPath(); ctx.arc(x + side * 24, y - 24, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#d9b98f';
    ctx.beginPath(); ctx.arc(x + side * 24, y - 24, 6.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#8a6240';
  }
  ctx.beginPath(); ctx.ellipse(x, y, 32, 29, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8d0a8';
  ctx.beginPath(); ctx.ellipse(x, y + 13, 18, 14, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#241a10';
  ctx.beginPath(); ctx.ellipse(x, y + 6, 6.4, 4.8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(36,26,16,0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x, y + 12, 8, 0.25, Math.PI - 0.25); ctx.stroke();
  for (const side of [-1, 1]) {
    ctx.fillStyle = '#241a10';
    ctx.beginPath(); ctx.arc(x + side * 13, y - 7, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.arc(x + side * 13 + 1.3, y - 8.4, 1.4, 0, Math.PI * 2); ctx.fill();
  }
  // drooping nightcap — the drift recolours it
  ctx.fillStyle = hatColor;
  ctx.beginPath();
  ctx.moveTo(x - 27, y - 20);
  ctx.quadraticCurveTo(x - 6, y - 52, x + 22, y - 46);
  ctx.quadraticCurveTo(x + 44, y - 40, x + 42, y - 14);
  ctx.quadraticCurveTo(x + 30, y - 24, x + 24, y - 20);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.75)';
  for (const [dx, dy] of [[-14, -34], [2, -42], [16, -32]]) {
    ctx.beginPath(); ctx.arc(x + dx, y + dy, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = '#fdf6e8';
  roundedRectPath(ctx, x - 29, y - 26, 58, 11, 5.5); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 42, y - 11, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#8a6240';
  ctx.beginPath(); ctx.ellipse(x - 34, y + 68, 12, 21, 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 34, y + 68, 12, 21, -0.5, 0, Math.PI * 2); ctx.fill();
}

/** A cat curled asleep on the carriage rug. */
function paintSleepingCat(ctx, x, y, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.ellipse(x, y, 36, 17, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 28, y - 8, 15, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + 17, y - 18); ctx.lineTo(x + 19, y - 32); ctx.lineTo(x + 27, y - 21);
  ctx.moveTo(x + 31, y - 21); ctx.lineTo(x + 39, y - 32); ctx.lineTo(x + 41, y - 17);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = color;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 34, y + 4);
  ctx.quadraticCurveTo(x - 56, y - 2, x - 48, y - 20);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 3.4;
  for (const dx of [-16, -2, 12]) {
    ctx.beginPath(); ctx.arc(x + dx, y - 2, 11, Math.PI * 1.15, Math.PI * 1.75); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(30,20,14,0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x + 23, y - 9, 4.6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 34, y - 9, 4.6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.fillStyle = '#e87a9a';
  ctx.beginPath(); ctx.ellipse(x + 29, y - 2, 3, 2.2, 0, 0, Math.PI * 2); ctx.fill();
}

export const frostScenes = [
  {
    id: 'aurora-platform',
    world: 'The Frostbound Station',
    title: 'The Aurora Platform',
    seed: 7701,
    diffs: [
      { id: 'aurora-hue', x: 150, y: 66, r: 50, label: 'the aurora turns violet' },
      { id: 'moon-crescent', x: 496, y: 62, r: 40, label: 'the moon thins to a crescent' },
      { id: 'station-clock-hands', x: 92, y: 148, r: 46, label: 'the station clock shows a different hour' },
      { id: 'timetable-red-row', x: 204, y: 200, r: 44, label: 'the red row moves to another train' },
      { id: 'platform-lamp-dark', x: 56, y: 272, r: 42, label: 'the platform lamp goes dark' },
      { id: 'suitcase-hue', x: 116, y: 400, r: 46, label: 'the top suitcase turns teal' },
      { id: 'snowman-scarf', x: 226, y: 360, r: 44, label: "the snowman's scarf turns green" },
      { id: 'headlamp-dark', x: 308, y: 272, r: 42, label: 'the headlamp goes dark' },
      { id: 'steam-plume-gone', x: 390, y: 124, r: 50, label: 'the steam plume vanishes' },
      { id: 'boiler-gear-turned', x: 424, y: 306, r: 46, label: 'the boiler gear has turned' },
      { id: 'cab-window-dark', x: 504, y: 242, r: 42, label: 'the cab window goes dark' },
      { id: 'number-plate-hue', x: 352, y: 362, r: 36, label: 'the number plate turns red' },
      { id: 'signal-turns-green', x: 528, y: 392, r: 38, label: 'the platform signal turns green' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#27407e'], [0.42, '#5d8fc4'], [0.72, '#b9dcf0'], [1, '#eaf6fd'],
      ]);
      paintStarfield(ctx, 7702, 95, 195, '#ffffff');
      paintAuroraRibbons(ctx, 7703, 30, v.has('aurora-hue') ? AURORA_VIOLET : AURORA_GREEN, 0.8);
      paintFrostMoon(ctx, 496, 62, 25, v.has('moon-crescent'));
      paintSnowyMountains(ctx, 7704, 304, '#7fa8cc', '#f4f9ff');
      paintSnowyMountains(ctx, 7705, 312, '#a8c8e4', '#ffffff');
      for (const [tx, th] of [[24, 84], [66, 62], [150, 76], [238, 58], [292, 70], [520, 66]]) {
        paintPineTreeSnowy(ctx, tx, 308, th, '#2c5a66');
      }
      // distant village lights on the left hill
      const rnd = seededRandom(7706);
      for (let i = 0; i < 16; i++) {
        const lx = 14 + rnd() * 190;
        const ly = 258 + rnd() * 36;
        radialGlow(ctx, lx, ly, 11, '#ffd98a', 0.6);
        ctx.fillStyle = '#ffe9a8';
        ctx.fillRect(lx - 2.4, ly - 2.4, 4.8, 4.8);
      }
      paintSnowDrift(ctx, 7707, 296, '#eef6fd', 'rgba(140,180,220,0.35)');
      // track: ballast, sleepers, two bright rails
      ctx.fillStyle = '#9db4c8';
      ctx.fillRect(0, 396, PANEL_W, 30);
      ctx.fillStyle = '#5e4a34';
      for (let x = 6; x < PANEL_W; x += 34) ctx.fillRect(x, 402, 20, 18);
      ctx.fillStyle = '#e8f2fa';
      ctx.fillRect(0, 408, PANEL_W, 4);
      ctx.fillRect(0, 420, PANEL_W, 4);
      ctx.fillStyle = 'rgba(246,251,255,0.85)';
      ctx.fillRect(0, 396, PANEL_W, 5);
      // raised platform on the left, snow over stone
      ctx.fillStyle = '#8fa8bc';
      ctx.fillRect(0, 404, 284, 66);
      ctx.fillStyle = '#c9dae9';
      ctx.fillRect(0, 404, 284, 12);
      ctx.fillStyle = 'rgba(246,251,255,0.97)';
      ctx.fillRect(0, 402, 284, 7);
      ctx.fillStyle = '#e8b84d';
      for (let x = 8; x < 276; x += 30) ctx.fillRect(x, 414, 17, 5);
      ctx.strokeStyle = 'rgba(70,96,122,0.5)';
      ctx.lineWidth = 2;
      for (let x = 36; x < 284; x += 48) {
        ctx.beginPath(); ctx.moveTo(x, 424); ctx.lineTo(x, 470); ctx.stroke();
      }
      paintClockworkLocomotive(ctx, {
        headlampLit: !v.has('headlamp-dark'),
        steamPresent: !v.has('steam-plume-gone'),
        gearAngle: v.has('boiler-gear-turned') ? 0.95 : 0.22,
        cabWindowLit: !v.has('cab-window-dark'),
        plateColor: v.has('number-plate-hue') ? '#d93a4a' : '#e8b84d',
      });
      paintStationClockPost(ctx, 92, 148, 446, v.has('station-clock-hands') ? [2.5, -0.5] : [-1.05, 1.85]);
      paintTimetableBoard(ctx, 204, 200, v.has('timetable-red-row') ? 3 : 1);
      paintPlatformLamp(ctx, 56, 454, 196, !v.has('platform-lamp-dark'));
      // skis leaning on the lamp post, footprints in the platform snow
      ctx.strokeStyle = '#b02a38';
      ctx.lineWidth = 4.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(70, 452); ctx.quadraticCurveTo(60, 398, 66, 362);
      ctx.moveTo(80, 452); ctx.quadraticCurveTo(71, 400, 78, 366);
      ctx.stroke();
      ctx.fillStyle = 'rgba(140,180,220,0.55)';
      const footRnd = seededRandom(7708);
      for (let i = 0; i < 12; i++) {
        ctx.beginPath();
        ctx.ellipse(30 + i * 21 + footRnd() * 8, 436 + (i % 2) * 13, 6.4, 3.2, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }
      // luggage stack, crates and milk churns waiting for the train
      paintSuitcase(ctx, 116, 430, 96, 52, '#7a4a6e', 0.02, false);
      paintSuitcase(ctx, 112, 388, 80, 44, v.has('suitcase-hue') ? '#1d7a8a' : '#c23b4a', -0.05, true);
      paintSuitcase(ctx, 178, 442, 58, 36, '#2e6e4e', 0.1, true);
      ctx.fillStyle = '#a86a38';
      ctx.fillRect(238, 414, 40, 34);
      ctx.strokeStyle = '#6e4520';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(238, 414, 40, 34);
      ctx.beginPath();
      ctx.moveTo(238, 414); ctx.lineTo(278, 448);
      ctx.moveTo(278, 414); ctx.lineTo(238, 448);
      ctx.stroke();
      ctx.fillStyle = 'rgba(246,251,255,0.95)';
      ctx.beginPath(); ctx.ellipse(258, 414, 22, 5.4, 0, 0, Math.PI * 2); ctx.fill();
      for (const cx of [292, 316]) {
        ctx.fillStyle = '#b9c9d8';
        ctx.beginPath();
        ctx.moveTo(cx - 11, 452); ctx.lineTo(cx - 8, 420); ctx.lineTo(cx + 8, 420); ctx.lineTo(cx + 11, 452);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#7a94ac';
        ctx.fillRect(cx - 9, 414, 18, 8);
      }
      paintSnowman(ctx, 226, 454, 0.94, v.has('snowman-scarf') ? '#2e9e6e' : '#d93a4a');
      paintPlatformSignal(ctx, 528, 454, v.has('signal-turns-green'));
      paintSnowfall(ctx, 7709, 135, 0.8);
      paintSnowBankForeground(ctx, 7710);
      paintGrainAndVignette(ctx, this.seed, 0.16);
    },
  },
  {
    id: 'icebound-signal-tower',
    world: 'The Frostbound Station',
    title: 'The Icebound Signal Tower',
    seed: 7801,
    diffs: [
      { id: 'shooting-star-gone', x: 118, y: 58, r: 42, label: 'the shooting star is gone' },
      { id: 'tower-clock-hands', x: 280, y: 138, r: 46, label: 'the tower clock shows a different hour' },
      { id: 'semaphore-arm-raised', x: 432, y: 142, r: 44, label: 'the semaphore arm rises' },
      { id: 'cabin-icicles-gone', x: 72, y: 186, r: 40, label: "the cabin's icicles have melted" },
      { id: 'tower-window-dark', x: 280, y: 224, r: 40, label: 'the tower window goes dark' },
      { id: 'snow-owl-awake', x: 112, y: 272, r: 42, label: 'the snow owl wakes up' },
      { id: 'pine-lights-gold', x: 500, y: 238, r: 44, label: 'the pine lights all turn gold' },
      { id: 'signal-lamp-hue', x: 404, y: 247, r: 38, label: 'the signal lamp turns green' },
      { id: 'reindeer-scarf-hue', x: 446, y: 340, r: 46, label: "the reindeer's scarf turns teal" },
      { id: 'crate-lantern-dark', x: 164, y: 340, r: 38, label: 'the crate lantern goes dark' },
      { id: 'sled-gift-hue', x: 318, y: 418, r: 42, label: 'the big parcel turns violet' },
      { id: 'ice-fish-gone', x: 128, y: 438, r: 42, label: 'the fish under the ice swims away' },
      { id: 'wreath-berries-hue', x: 280, y: 330, r: 40, label: 'the wreath berries turn gold' },
      { id: 'aurora-reflection-fades', x: 486, y: 444, r: 40, label: 'the aurora reflection fades from the ice' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#1d3268'], [0.45, '#4d7ab5'], [0.75, '#a9d2ec'], [1, '#eaf6fd'],
      ]);
      paintStarfield(ctx, 7802, 110, 210, '#ffffff');
      paintAuroraRibbons(ctx, 7803, 24, AURORA_GREEN, 0.75);
      if (!v.has('shooting-star-gone')) {
        const streak = ctx.createLinearGradient(76, 84, 162, 34);
        streak.addColorStop(0, 'rgba(255,255,255,0)');
        streak.addColorStop(1, '#ffffff');
        ctx.strokeStyle = streak;
        ctx.lineWidth = 3.6;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(76, 84); ctx.lineTo(158, 38); ctx.stroke();
        radialGlow(ctx, 160, 37, 26, '#ffffff', 0.8);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(160, 37, 3.6, 0, Math.PI * 2); ctx.fill();
      }
      paintFrostMoon(ctx, 522, 52, 20, false);
      paintSnowyMountains(ctx, 7804, 330, '#7fa8cc', '#f4f9ff');
      for (const [tx, th] of [[150, 92], [196, 68], [352, 74], [462, 62]]) {
        paintPineTreeSnowy(ctx, tx, 338, th, '#2c5a66');
      }
      paintSnowDrift(ctx, 7805, 322, '#eef6fd', 'rgba(140,180,220,0.35)');
      // rails crossing the shore behind the lake
      ctx.fillStyle = '#9db4c8';
      ctx.fillRect(0, 368, PANEL_W, 22);
      ctx.fillStyle = '#5e4a34';
      for (let x = 4; x < PANEL_W; x += 34) ctx.fillRect(x, 372, 20, 14);
      ctx.fillStyle = '#e8f2fa';
      ctx.fillRect(0, 377, PANEL_W, 3.6);
      paintTracksideCabin(ctx, 18, 182, 108, 92, !v.has('cabin-icicles-gone'));
      paintSignalTower(ctx,
        v.has('tower-clock-hands') ? [0.6, 2.9] : [-1.9, 0.8],
        !v.has('tower-window-dark'),
        v.has('wreath-berries-hue') ? '#e8b84d' : '#d93a4a');
      paintSemaphoreGantry(ctx, v.has('semaphore-arm-raised'),
        v.has('signal-lamp-hue') ? '#3fe8a8' : '#ff5a4d');
      // garland of bulbs strung from tower eave to gantry
      ctx.strokeStyle = 'rgba(34,52,74,0.8)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(340, 108);
      ctx.quadraticCurveTo(372, 138, 402, 120);
      ctx.stroke();
      const bulbPalette = ['#ff5a6a', '#ffd98a', '#3fe8a8', '#6ab8ff'];
      for (let i = 0; i < 7; i++) {
        const t = i / 6;
        const bx = 340 + t * 62;
        const by = 108 + Math.sin(t * Math.PI) * 17 + t * 12;
        radialGlow(ctx, bx, by + 6, 12, bulbPalette[i % 4], 0.55);
        ctx.fillStyle = bulbPalette[i % 4];
        ctx.beginPath(); ctx.arc(bx, by + 6, 3.8, 0, Math.PI * 2); ctx.fill();
      }
      paintDecoratedPine(ctx, 502, 376, 188, v.has('pine-lights-gold'));
      // signpost with the snow owl asleep on top
      ctx.fillStyle = '#5e4028';
      ctx.fillRect(108, 292, 8, 72);
      for (const [sy, dir, text] of [[306, 1, 'EXPRESS'], [328, -1, 'AURORA']]) {
        ctx.fillStyle = '#fdf6e0';
        ctx.beginPath();
        ctx.moveTo(112 - dir * 34, sy - 10);
        ctx.lineTo(112 + dir * 30, sy - 10);
        ctx.lineTo(112 + dir * 42, sy);
        ctx.lineTo(112 + dir * 30, sy + 10);
        ctx.lineTo(112 - dir * 34, sy + 10);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = '#5e4028';
        ctx.lineWidth = 2.2;
        ctx.stroke();
        ctx.fillStyle = '#33506e';
        ctx.font = 'bold 10.5px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(text, 112 - dir * 2, sy + 3.6);
      }
      paintOwl(ctx, 112, 264, 1.24, '#eef2f8', v.has('snow-owl-awake'));
      // fence, crates and the lantern that may go dark
      ctx.fillStyle = '#6e4a2e';
      for (let x = 140; x <= 212; x += 24) {
        ctx.fillRect(x, 330, 7, 44);
        ctx.fillStyle = 'rgba(246,251,255,0.95)';
        ctx.beginPath(); ctx.ellipse(x + 3.5, 330, 6.4, 3.6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#6e4a2e';
      }
      ctx.fillRect(136, 342, 88, 6);
      ctx.fillRect(136, 358, 88, 6);
      ctx.fillStyle = '#a86a38';
      ctx.fillRect(140, 356, 48, 40);
      ctx.strokeStyle = '#6e4520';
      ctx.lineWidth = 2.6;
      ctx.strokeRect(140, 356, 48, 40);
      ctx.beginPath();
      ctx.moveTo(140, 356); ctx.lineTo(188, 396);
      ctx.moveTo(188, 356); ctx.lineTo(140, 396);
      ctx.stroke();
      ctx.fillStyle = 'rgba(246,251,255,0.95)';
      ctx.beginPath(); ctx.ellipse(164, 356, 26, 5.4, 0, 0, Math.PI * 2); ctx.fill();
      paintHangingLantern(ctx, 164, 336, 6, '#ffb84d', !v.has('crate-lantern-dark'));
      // Reindeer stepped left so the decorated pine behind it — and
      // its drifting lights — stays in full view.
      paintReindeer(ctx, 424, 404, 0.92, v.has('reindeer-scarf-hue') ? '#1d9e9e' : '#d93a4a');
      // frozen lake: pale ice, cracks, aurora reflection, a fish below
      const ice = ctx.createLinearGradient(0, 398, 0, PANEL_H);
      ice.addColorStop(0, '#cfe8f8');
      ice.addColorStop(1, '#8fc0e4');
      ctx.fillStyle = ice;
      ctx.fillRect(0, 398, PANEL_W, PANEL_H - 398);
      ctx.fillStyle = 'rgba(246,251,255,0.9)';
      ctx.fillRect(0, 398, PANEL_W, 6);
      const crackRnd = seededRandom(7806);
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 1.8;
      for (let i = 0; i < 14; i++) {
        let cx = crackRnd() * PANEL_W;
        let cy = 408 + crackRnd() * 52;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        for (let seg = 0; seg < 4; seg++) {
          cx += (crackRnd() - 0.5) * 74;
          cy += (crackRnd() - 0.5) * 22;
          ctx.lineTo(cx, cy);
        }
        ctx.stroke();
      }
      if (!v.has('aurora-reflection-fades')) {
        const reflRnd = seededRandom(7807);
        for (let i = 0; i < 22; i++) {
          const rx = 424 + reflRnd() * 124;
          const ry = 410 + reflRnd() * 52;
          ctx.save();
          ctx.globalAlpha = 0.35 + reflRnd() * 0.45;
          ctx.fillStyle = ['#3fe8a8', '#2ec5d9', '#b46ae8'][Math.floor(reflRnd() * 3)];
          ctx.beginPath();
          ctx.ellipse(rx, ry, 12 + reflRnd() * 22, 2.6, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
      if (!v.has('ice-fish-gone')) {
        ctx.save();
        ctx.globalAlpha = 0.72;
        ctx.fillStyle = '#2c6e8a';
        ctx.beginPath(); ctx.ellipse(128, 440, 30, 12, -0.12, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(100, 444); ctx.lineTo(80, 430); ctx.lineTo(82, 452);
        ctx.closePath(); ctx.fill();
        ctx.beginPath();
        ctx.moveTo(128, 430); ctx.lineTo(140, 418); ctx.lineTo(146, 431);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#eaf6fd';
        ctx.beginPath(); ctx.arc(146, 436, 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#2c6e8a';
        for (const dx of [-8, 4, 16]) {
          ctx.beginPath(); ctx.arc(128 + dx, 442, 8, Math.PI * 0.6, Math.PI * 1.4); ctx.stroke();
        }
        ctx.restore();
      }
      paintSledWithGifts(ctx, 318, 424, v.has('sled-gift-hue') ? '#8a5ae8' : '#c23b4a');
      paintSnowfall(ctx, 7808, 125, 0.8);
      paintSnowBankForeground(ctx, 7809);
      paintGrainAndVignette(ctx, this.seed, 0.16);
    },
  },
  {
    id: 'midnight-express',
    world: 'The Frostbound Station',
    title: 'The Midnight Express',
    seed: 7901,
    diffs: [
      { id: 'carriage-clock-hands', x: 280, y: 56, r: 40, label: 'the carriage clock shows a different hour' },
      { id: 'window-moon-gone', x: 110, y: 150, r: 44, label: 'the moon leaves the window' },
      { id: 'window-reindeer-gone', x: 280, y: 150, r: 44, label: 'the reindeer outside has trotted away' },
      { id: 'window-snowman-scarf', x: 450, y: 150, r: 44, label: "the snowman outside loses its red scarf" },
      { id: 'carriage-lantern-dark', x: 196, y: 104, r: 36, label: 'the hanging lantern goes dark' },
      { id: 'route-poster-hue', x: 196, y: 196, r: 38, label: 'the route line on the poster turns teal' },
      { id: 'rack-suitcase-hue', x: 84, y: 52, r: 38, label: 'the rack suitcase turns teal' },
      { id: 'hatbox-hue', x: 476, y: 52, r: 38, label: 'the hatbox turns violet' },
      { id: 'fox-scarf-hue', x: 104, y: 318, r: 42, label: "the fox's scarf turns violet" },
      { id: 'rabbit-bow-hue', x: 216, y: 292, r: 42, label: "the rabbit's bow turns gold" },
      { id: 'penguin-book-hue', x: 348, y: 326, r: 42, label: "the penguin's book turns green" },
      { id: 'bear-nightcap-hue', x: 464, y: 300, r: 44, label: "the bear's nightcap turns red" },
      { id: 'teapot-steam-gone', x: 280, y: 398, r: 42, label: 'the teapot stops steaming' },
      { id: 'stove-flame-hue', x: 62, y: 424, r: 38, label: 'the stove flame burns blue' },
      { id: 'rug-cat-gone', x: 428, y: 442, r: 40, label: 'the cat has left the rug' },
    ],
    draw(ctx, v) {
      verticalGradient(ctx, 0, 0, PANEL_W, PANEL_H, [
        [0, '#f7e3c0'], [0.55, '#eecfa4'], [1, '#c99a68'],
      ]);
      // ceiling beam and wall panelling
      ctx.fillStyle = '#5e3a1c';
      ctx.fillRect(0, 0, PANEL_W, 24);
      ctx.fillStyle = 'rgba(255,220,170,0.25)';
      ctx.fillRect(0, 24, PANEL_W, 4);
      ctx.strokeStyle = 'rgba(122,82,44,0.45)';
      ctx.lineWidth = 2.4;
      for (let x = 28; x < PANEL_W; x += 56) {
        ctx.strokeRect(x, 252, 44, 92);
      }
      // luggage racks left and right of the clock
      for (const [rx, rw] of [[18, 204], [338, 204]]) {
        ctx.fillStyle = '#6e4520';
        ctx.fillRect(rx, 72, rw, 9);
        ctx.strokeStyle = '#8a6a2e';
        ctx.lineWidth = 3;
        for (let bx = rx + 12; bx < rx + rw; bx += 34) {
          ctx.beginPath(); ctx.moveTo(bx, 72); ctx.lineTo(bx, 84); ctx.stroke();
        }
        ctx.fillStyle = '#c9a24d';
        for (const bx of [rx + 8, rx + rw - 8]) {
          ctx.beginPath(); ctx.arc(bx, 76, 4, 0, Math.PI * 2); ctx.fill();
        }
      }
      paintSuitcase(ctx, 84, 50, 84, 42, v.has('rack-suitcase-hue') ? '#1d7a8a' : '#c23b4a', -0.02, false);
      paintSuitcase(ctx, 168, 54, 62, 34, '#2e6e4e', 0.05, false);
      paintSuitcase(ctx, 392, 54, 66, 36, '#7a4a6e', -0.04, false);
      // hatbox on the right rack
      ctx.fillStyle = v.has('hatbox-hue') ? '#8a5ae8' : '#e8b84d';
      roundedRectPath(ctx, 446, 30, 60, 42, 9); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.35)';
      ctx.fillRect(446, 44, 60, 7);
      ctx.strokeStyle = 'rgba(90,60,20,0.7)';
      ctx.lineWidth = 2.6;
      roundedRectPath(ctx, 446, 30, 60, 42, 9); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(462, 30);
      ctx.quadraticCurveTo(476, 14, 490, 30);
      ctx.stroke();
      paintClockFace(ctx, 280, 56, 31,
        v.has('carriage-clock-hands') ? 1.8 : -1.35,
        v.has('carriage-clock-hands') ? -2.2 : 2.4, FROST_CLOCK);
      // three windows on the aurora night
      paintCarriageWindow(ctx, 51, 92, 118, 150, v.has('window-moon-gone') ? null : 'moon', null);
      paintCarriageWindow(ctx, 221, 92, 118, 150, v.has('window-reindeer-gone') ? null : 'reindeer', null);
      paintCarriageWindow(ctx, 391, 92, 118, 150, 'snowman',
        v.has('window-snowman-scarf') ? '#2e9e6e' : '#d93a4a');
      // hanging lanterns and a garland swag between them
      paintHangingLantern(ctx, 196, 104, 78, '#ffb84d', !v.has('carriage-lantern-dark'));
      paintHangingLantern(ctx, 364, 104, 78, '#ffb84d', true);
      ctx.strokeStyle = '#2e6e4e';
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(196, 128);
      ctx.quadraticCurveTo(280, 168, 364, 128);
      ctx.stroke();
      const garlandPalette = ['#ff5a6a', '#ffd98a', '#3fe8a8', '#6ab8ff', '#e86ac2'];
      for (let i = 0; i < 9; i++) {
        const t = i / 8;
        const gx = 196 + t * 168;
        const gy = 128 + Math.sin(t * Math.PI) * 27;
        radialGlow(ctx, gx, gy + 7, 13, garlandPalette[i % 5], 0.55);
        ctx.fillStyle = garlandPalette[i % 5];
        ctx.beginPath(); ctx.arc(gx, gy + 7, 4.2, 0, Math.PI * 2); ctx.fill();
      }
      // route poster on the left pillar; thermometer on the right
      ctx.fillStyle = '#fdf6e0';
      roundedRectPath(ctx, 172, 158, 48, 76, 5); ctx.fill();
      ctx.strokeStyle = '#5e3a1c';
      ctx.lineWidth = 3.4;
      roundedRectPath(ctx, 172, 158, 48, 76, 5); ctx.stroke();
      ctx.fillStyle = '#33506e';
      ctx.font = 'bold 10px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('ROUTE', 196, 172);
      ctx.strokeStyle = v.has('route-poster-hue') ? '#1d9e9e' : '#d93a4a';
      ctx.lineWidth = 3.4;
      ctx.beginPath();
      ctx.moveTo(182, 222);
      ctx.quadraticCurveTo(196, 196, 188, 186);
      ctx.quadraticCurveTo(202, 178, 210, 182);
      ctx.stroke();
      ctx.fillStyle = '#33506e';
      for (const [px, py] of [[182, 222], [190, 200], [210, 182]]) {
        ctx.beginPath(); ctx.arc(px, py, 3.6, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#fdf6e0';
      roundedRectPath(ctx, 354, 158, 20, 76, 9); ctx.fill();
      ctx.strokeStyle = '#5e3a1c';
      ctx.lineWidth = 3;
      roundedRectPath(ctx, 354, 158, 20, 76, 9); ctx.stroke();
      ctx.fillStyle = '#d93a4a';
      ctx.fillRect(361, 186, 6, 36);
      ctx.beginPath(); ctx.arc(364, 224, 6.4, 0, Math.PI * 2); ctx.fill();
      // seat bench: teal cushions, brass buttons, wood trim
      ctx.fillStyle = '#14586b';
      roundedRectPath(ctx, 22, 338, 516, 96, 14); ctx.fill();
      ctx.fillStyle = '#1d7a8a';
      for (let sx = 34; sx < 520; sx += 86) {
        roundedRectPath(ctx, sx, 348, 76, 62, 11); ctx.fill();
      }
      ctx.fillStyle = '#e8c98a';
      for (let sx = 72; sx < 520; sx += 86) {
        for (const sy of [366, 390]) {
          ctx.beginPath(); ctx.arc(sx, sy, 3.4, 0, Math.PI * 2); ctx.fill();
        }
      }
      ctx.fillStyle = '#5e3a1c';
      ctx.fillRect(22, 424, 516, 12);
      // the passengers
      paintFoxPassenger(ctx, 104, 302, v.has('fox-scarf-hue') ? '#8a5ae8' : '#2e9e6e');
      paintRabbitPassenger(ctx, 216, 306, v.has('rabbit-bow-hue') ? '#e8b84d' : '#e87a9a');
      paintPenguinPassenger(ctx, 348, 300, v.has('penguin-book-hue') ? '#2e9e6e' : '#b02a38');
      paintBearPassenger(ctx, 464, 304, v.has('bear-nightcap-hue') ? '#d93a4a' : '#33506e');
      // floor, rug and parcels under the seats
      ctx.fillStyle = '#8a5a30';
      ctx.fillRect(0, 436, PANEL_W, 34);
      ctx.strokeStyle = 'rgba(60,36,16,0.55)';
      ctx.lineWidth = 2;
      for (let x = 24; x < PANEL_W; x += 52) {
        ctx.beginPath(); ctx.moveTo(x, 436); ctx.lineTo(x - 10, 470); ctx.stroke();
      }
      ctx.fillStyle = '#8a2436';
      ctx.beginPath(); ctx.ellipse(300, 456, 190, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#e8c98a';
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.ellipse(300, 456, 168, 12, 0, 0, Math.PI * 2); ctx.stroke();
      paintSuitcase(ctx, 150, 448, 62, 32, '#b07a3a', 0.03, false);
      // little stove in the corner, pipe climbing the wall
      ctx.strokeStyle = '#454c60';
      ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(62, 398); ctx.lineTo(62, 300); ctx.stroke();
      ctx.fillStyle = '#2c3444';
      roundedRectPath(ctx, 30, 396, 64, 58, 9); ctx.fill();
      ctx.strokeStyle = '#c9a24d';
      ctx.lineWidth = 3;
      roundedRectPath(ctx, 30, 396, 64, 58, 9); ctx.stroke();
      const flameColor = v.has('stove-flame-hue') ? '#4d8ae8' : '#ff7a2e';
      radialGlow(ctx, 62, 426, 40, flameColor, 0.65);
      ctx.fillStyle = '#18202e';
      roundedRectPath(ctx, 44, 408, 36, 34, 7); ctx.fill();
      for (const [fw, fh, fc] of [[11, 26, flameColor], [7, 19, '#ffd98a']]) {
        ctx.fillStyle = fc;
        ctx.beginPath();
        ctx.moveTo(62, 442 - fh);
        ctx.quadraticCurveTo(62 + fw, 430, 62 + fw * 0.5, 440);
        ctx.quadraticCurveTo(62, 444, 62 - fw * 0.5, 440);
        ctx.quadraticCurveTo(62 - fw, 430, 62, 442 - fh);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = '#454c60';
      ctx.fillRect(24, 452, 76, 7);
      // tea table at centre: cloth, teapot, cups, a cherry cake
      ctx.fillStyle = '#5e3a1c';
      ctx.fillRect(272, 420, 16, 36);
      ctx.beginPath(); ctx.ellipse(280, 458, 34, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fdf6e0';
      ctx.beginPath(); ctx.ellipse(280, 416, 76, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d93a4a';
      ctx.beginPath(); ctx.ellipse(280, 413, 76, 15, 0, 0, Math.PI); ctx.fill();
      ctx.fillStyle = '#fdf6e0';
      for (let i = 0; i < 9; i++) {
        ctx.beginPath(); ctx.arc(216 + i * 16, 420, 5.4, 0, Math.PI * 2); ctx.fill();
      }
      if (!v.has('teapot-steam-gone')) {
        ctx.strokeStyle = 'rgba(255,255,255,0.85)';
        ctx.lineWidth = 3.6;
        ctx.lineCap = 'round';
        for (const dx of [-8, 6]) {
          ctx.beginPath();
          ctx.moveTo(252 + dx, 378);
          ctx.quadraticCurveTo(252 + dx + 9, 362, 252 + dx, 348);
          ctx.quadraticCurveTo(252 + dx - 8, 336, 252 + dx + 3, 326);
          ctx.stroke();
        }
      }
      ctx.fillStyle = '#1d7a8a';
      ctx.beginPath(); ctx.ellipse(252, 396, 24, 17, 0, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath();
      ctx.moveTo(230, 392); ctx.lineTo(214, 382); ctx.lineTo(228, 404);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#14586b';
      ctx.lineWidth = 4.4;
      ctx.beginPath(); ctx.arc(278, 394, 11, -1.1, 1.1); ctx.stroke();
      ctx.fillStyle = '#c9a24d';
      ctx.beginPath(); ctx.arc(252, 378, 5.4, 0, Math.PI * 2); ctx.fill();
      for (const cx of [222, 306]) {
        ctx.fillStyle = '#fdf6e0';
        ctx.beginPath();
        ctx.moveTo(cx - 11, 404); ctx.lineTo(cx + 11, 404);
        ctx.lineTo(cx + 7, 416); ctx.lineTo(cx - 7, 416);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#b07a3a';
        ctx.beginPath(); ctx.ellipse(cx, 405, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#e8c98a';
      ctx.fillRect(326, 406, 6, 12);
      ctx.beginPath(); ctx.ellipse(329, 420, 17, 4.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#f2d9a0';
      roundedRectPath(ctx, 310, 386, 38, 21, 5); ctx.fill();
      ctx.fillStyle = '#fdf0f4';
      ctx.beginPath(); ctx.ellipse(329, 387, 20, 6.4, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#d93a4a';
      for (const dx of [-11, 0, 11]) {
        ctx.beginPath(); ctx.arc(329 + dx, 384, 4.4, 0, Math.PI * 2); ctx.fill();
      }
      if (!v.has('rug-cat-gone')) paintSleepingCat(ctx, 428, 446, '#e8913a');
      // umbrella stand and a stack of books by the right wall
      ctx.fillStyle = '#33506e';
      ctx.beginPath();
      ctx.moveTo(516, 470); ctx.lineTo(520, 424); ctx.lineTo(544, 424); ctx.lineTo(548, 470);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8a2436';
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(528, 428); ctx.lineTo(518, 382); ctx.stroke();
      ctx.strokeStyle = '#2e6e4e';
      ctx.beginPath(); ctx.moveTo(538, 428); ctx.lineTo(542, 388); ctx.stroke();
      const bookColors = ['#b02a38', '#2e6e8a', '#2e9e6e'];
      bookColors.forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.save();
        ctx.translate(492, 458 - i * 13);
        ctx.rotate((i - 1) * 0.05);
        ctx.fillRect(-22, -6, 44, 12);
        ctx.fillStyle = 'rgba(253,246,224,0.85)';
        ctx.fillRect(-22, -2, 44, 3);
        ctx.restore();
      });
      paintGrainAndVignette(ctx, this.seed, 0.2);
    },
  },
];
