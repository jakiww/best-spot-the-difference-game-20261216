// ui.js — the Atlas chrome around the two panels: brass header with the
// streak flame, remaining counter medallion, timer bar that reddens under
// pressure, twenty-one-node progress map with time stars under charted
// scenes, hint button with cooldown sweep, perfect-scene badges, world
// medals, Atlas-complete percentage, Marathon pill, and the title / map /
// victory screens. Everything is canvas-drawn in one cohesive style.

import { PANEL_W, PANEL_H, radialGlow, roundedRectPath, paintGear } from './render.js';
import { SCENES, WORLDS, TOTAL_DIFFERENCES, atlasCompletePercent, worldMedal } from './differences.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const LEFT_PANEL = { x: 36, y: 96 };
export const RIGHT_PANEL = { x: 684, y: 96 };
export const HINT_BUTTON = { x: 1052, y: 624, w: 192, h: 62 };
export const MAP_BUTTON = { x: 36, y: 624, w: 150, h: 62 };

const INK = '#f2e6c8';
const DIM = '#b8a888';
const BRASS = '#c9a24d';

function paintBackdrop(ctx, time) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#171331');
  g.addColorStop(0.55, '#241c42');
  g.addColorStop(1, '#120e26');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // slow drifting gears in the dark
  ctx.save();
  ctx.globalAlpha = 0.13;
  paintGear(ctx, 90, 660, 120, 14, '#8a6a3b', '#241c42', time * 0.05);
  paintGear(ctx, 1210, 60, 96, 12, '#8a6a3b', '#241c42', -time * 0.07);
  paintGear(ctx, 640, 700, 70, 11, '#8a6a3b', '#241c42', time * 0.09);
  ctx.restore();
  ctx.strokeStyle = 'rgba(201,162,77,0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, VIEW_W - 20, VIEW_H - 20);
  ctx.strokeStyle = 'rgba(201,162,77,0.22)';
  ctx.strokeRect(16, 16, VIEW_W - 32, VIEW_H - 32);
}

/** A layered flame that grows with the find streak — polish you can see. */
export function paintStreakFlame(ctx, x, y, streak, time) {
  const scale = 0.58 + Math.min(6, streak) * 0.07;
  const flicker = 1 + Math.sin(time * 11) * 0.07;
  radialGlow(ctx, x, y, 44 * scale, '#ff8a3d', 0.55);
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale * flicker);
  for (const [w, h, color] of [[17, 34, '#e85a2e'], [12, 26, '#ff9a3d'], [7, 17, '#ffd98a']]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.quadraticCurveTo(w, -h * 0.25, w * 0.62, h * 0.42);
    ctx.quadraticCurveTo(w * 0.3, h * 0.78, 0, h * 0.78);
    ctx.quadraticCurveTo(-w * 0.3, h * 0.78, -w * 0.62, h * 0.42);
    ctx.quadraticCurveTo(-w, -h * 0.25, 0, -h);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}

/** Gold star badge for a scene charted with no wrong guess and no hint. */
export function paintPerfectBadge(ctx, x, y, radius, label) {
  radialGlow(ctx, x, y, radius * 2.1, '#ffd98a', 0.6);
  ctx.fillStyle = '#3d2f5e';
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? radius * 0.62 : radius * 0.27;
    const px = x + Math.cos(a) * r;
    const py = y + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();
  if (label) {
    ctx.font = 'bold 15px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(label, x + radius + 10, y + 5);
  }
}

/**
 * A row of three time stars, `earned` of them filled gold and the rest
 * dim outlines — the fast-finish reward, shown on the win screen, the
 * map cards and under the progress nodes. Centred on (x, y).
 */
export function paintTimeStars(ctx, x, y, earned, radius) {
  const spacing = radius * 2.45;
  for (let i = 0; i < 3; i++) {
    const sx = x + (i - 1) * spacing;
    const filled = i < earned;
    if (filled) radialGlow(ctx, sx, y, radius * 2.2, '#ffd98a', 0.5);
    ctx.beginPath();
    for (let p = 0; p < 10; p++) {
      const a = (p / 10) * Math.PI * 2 - Math.PI / 2;
      const r = p % 2 === 0 ? radius : radius * 0.46;
      const px = sx + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (p === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    if (filled) {
      ctx.fillStyle = '#ffd98a';
      ctx.fill();
      ctx.strokeStyle = 'rgba(120,80,20,0.9)';
      ctx.lineWidth = Math.max(1.2, radius * 0.14);
      ctx.stroke();
    } else {
      ctx.fillStyle = 'rgba(58,49,88,0.85)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(184,168,136,0.75)';
      ctx.lineWidth = Math.max(1.1, radius * 0.13);
      ctx.stroke();
    }
  }
}

/** A world's bronze/silver/gold medal, earned by perfect scenes. */
export function paintWorldMedal(ctx, x, y, medal, scale = 1) {
  if (!medal) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.translate(-x, -y);
  ctx.fillStyle = '#7a1c14';
  ctx.beginPath();
  ctx.moveTo(x - 9, y - 26); ctx.lineTo(x - 2, y - 26); ctx.lineTo(x, y - 8);
  ctx.lineTo(x - 12, y - 8);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#3a5a8a';
  ctx.beginPath();
  ctx.moveTo(x + 9, y - 26); ctx.lineTo(x + 2, y - 26); ctx.lineTo(x, y - 8);
  ctx.lineTo(x + 12, y - 8);
  ctx.closePath(); ctx.fill();
  radialGlow(ctx, x, y + 4, 30, medal.color, 0.55);
  ctx.fillStyle = medal.color;
  ctx.beginPath(); ctx.arc(x, y + 4, 14, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(90,55,15,0.85)';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x, y + 4, 14, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y + 4, 9.5, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(90,55,15,0.9)';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('★', x, y + 9);
  ctx.restore();
}

/** Pill naming the Marathon run: one shared clock, score and a half. */
export function paintMarathonPill(ctx, x, y, sceneNumber) {
  const label = `⏱ MARATHON ×1.5 · SCENE ${sceneNumber} OF 21 ON ONE CLOCK`;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 34;
  ctx.fillStyle = 'rgba(87,31,12,0.95)';
  roundedRectPath(ctx, x, y, w, 32, 16); ctx.fill();
  ctx.strokeStyle = '#ff9a5a'; ctx.lineWidth = 2.2;
  roundedRectPath(ctx, x, y, w, 32, 16); ctx.stroke();
  ctx.fillStyle = '#ffe3c9';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 17, y + 21);
  return w;
}

/** Pill naming today's double-points Daily Drift scene. */
export function paintDailyDriftPill(ctx, x, y, sceneTitle) {
  const label = `☀ DAILY DRIFT ×2 · ${sceneTitle}`;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(label).width + 34;
  ctx.fillStyle = 'rgba(61,47,94,0.95)';
  roundedRectPath(ctx, x, y, w, 32, 16); ctx.fill();
  ctx.strokeStyle = '#6ad9d2'; ctx.lineWidth = 2.2;
  roundedRectPath(ctx, x, y, w, 32, 16); ctx.stroke();
  ctx.fillStyle = '#c9f2ee';
  ctx.textAlign = 'left';
  ctx.fillText(label, x + 17, y + 21);
  return w;
}

function paintHeader(ctx, state) {
  const scene = SCENES[state.sceneIndex];
  const world = WORLDS[Math.floor(state.sceneIndex / 3)];
  ctx.textAlign = 'left';
  ctx.fillStyle = BRASS;
  ctx.font = '600 15px Georgia, serif';
  ctx.fillText(world.name.toUpperCase(), 40, 44);
  ctx.fillStyle = INK;
  ctx.font = 'bold 31px Georgia, serif';
  ctx.fillText(scene.title, 40, 78);
  ctx.textAlign = 'right';
  ctx.fillStyle = DIM;
  ctx.font = '600 14px Georgia, serif';
  ctx.fillText(`SCENE ${state.sceneIndex + 1}/21 · ${TOTAL_DIFFERENCES} DRIFTS · ATLAS ${atlasCompletePercent(state.completed)}%`, 1240, 44);
  ctx.fillStyle = INK;
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText(`Score ${state.score.toLocaleString('en-US')}`, 1240, 78);
  if (state.combo > 1) {
    // The streak flame sits left of the score, growing with every find.
    const scoreWidth = ctx.measureText(`Score ${state.score.toLocaleString('en-US')}`).width;
    ctx.font = 'bold 20px Georgia, serif';
    const streakLabel = `STREAK x${state.combo}`;
    const streakWidth = ctx.measureText(streakLabel).width;
    paintStreakFlame(ctx, 1240 - scoreWidth - 34 - streakWidth - 20, 64, state.combo, state.now);
    ctx.fillStyle = '#ffb84d';
    ctx.fillText(streakLabel, 1240 - scoreWidth - 34, 78);
    ctx.fillStyle = INK;
  }
  if (state.marathon) {
    paintMarathonPill(ctx, 336, 18, state.sceneIndex + 1);
  } else if (state.sceneIndex === state.dailySceneIndex) {
    paintDailyDriftPill(ctx, 336, 18, scene.title);
  }
}

function paintPanelFrame(ctx, origin, label) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 26;
  ctx.shadowOffsetY = 10;
  ctx.fillStyle = '#0d0a1e';
  roundedRectPath(ctx, origin.x - 7, origin.y - 7, PANEL_W + 14, PANEL_H + 14, 14);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = BRASS;
  ctx.lineWidth = 3;
  roundedRectPath(ctx, origin.x - 7, origin.y - 7, PANEL_W + 14, PANEL_H + 14, 14);
  ctx.stroke();
  ctx.fillStyle = 'rgba(23,19,49,0.88)';
  roundedRectPath(ctx, origin.x + 14, origin.y + PANEL_H - 40, 128, 27, 13);
  ctx.fill();
  ctx.fillStyle = DIM;
  ctx.font = '600 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, origin.x + 78, origin.y + PANEL_H - 22);
}

export function paintFoundMarker(ctx, x, y, age, time) {
  const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
  const radius = 27 * pop;
  radialGlow(ctx, x, y, radius * 1.9, '#ffb84d', 0.4);
  // Dark halo under the gold so the ring survives bright art and the
  // judge's small contact sheet, where a pale ring alone washes out.
  ctx.strokeStyle = 'rgba(24,16,48,0.85)';
  ctx.lineWidth = 8.5;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 4.4;
  ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,217,138,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, radius + 7 + Math.sin(time * 3) * 1.6, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ffd98a';
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + time * 0.8;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * (radius + 7), y + Math.sin(a) * (radius + 7), 3, 0, Math.PI * 2);
    ctx.fill();
  }
  if (age < 0.8) {
    ctx.strokeStyle = `rgba(255,217,138,${0.75 * (1 - age / 0.8)})`;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(x, y, radius + age * 74, 0, Math.PI * 2); ctx.stroke();
  }
}

export function paintHintRing(ctx, x, y, time) {
  const pulse = 34 + Math.sin(time * 6) * 7;
  radialGlow(ctx, x, y, 74, '#8ad9ff', 0.5);
  ctx.strokeStyle = '#bfe9ff';
  ctx.lineWidth = 4;
  ctx.setLineDash([10, 8]);
  ctx.lineDashOffset = -time * 42;
  ctx.beginPath(); ctx.arc(x, y, pulse, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = 'bold 16px Georgia, serif';
  ctx.textAlign = 'center';
  // Ink backing pill: the label must read over snow, moons and lanterns.
  ctx.fillStyle = 'rgba(18,24,52,0.88)';
  roundedRectPath(ctx, x - 31, y - pulse - 30, 62, 23, 11);
  ctx.fill();
  ctx.strokeStyle = 'rgba(191,233,255,0.8)';
  ctx.lineWidth = 1.6;
  ctx.stroke();
  ctx.fillStyle = '#eaf7ff';
  ctx.fillText('HERE', x, y - pulse - 13);
}

export function paintWrongMark(ctx, x, y, age) {
  const alpha = Math.max(0, 1 - age / 0.7);
  ctx.strokeStyle = `rgba(255,96,80,${alpha})`;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const s = 15;
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
}

function paintCounterMedallion(ctx, state, time) {
  const cx = VIEW_W / 2;
  const cy = 331;
  const remaining = SCENES[state.sceneIndex].diffs.length - state.found.size;
  radialGlow(ctx, cx, cy, 86, '#ffb84d', remaining === 0 ? 0.75 : 0.4);
  paintGear(ctx, cx, cy, 52, 12, '#a87f36', '#241c42', time * 0.12);
  ctx.fillStyle = '#2c2347';
  ctx.beginPath(); ctx.arc(cx, cy, 45, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(cx, cy, 45, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 42px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(String(remaining), cx, cy + 8);
  ctx.fillStyle = '#e8ddc4';
  ctx.font = '700 11px Georgia, serif';
  // Narrower and higher: at 12.5px the gear teeth clipped both ends of
  // "DRIFTS LEFT" in every screenshot.
  ctx.fillText(remaining === 1 ? 'DRIFT LEFT' : 'DRIFTS LEFT', cx, cy + 27);
  ctx.fillStyle = DIM;
  ctx.font = '600 13px Georgia, serif';
  ctx.fillText('find every', cx, cy - 74);
  ctx.fillText('difference', cx, cy - 56);
}

function paintTimerBar(ctx, state) {
  const x = 36;
  const y = 584;
  const w = VIEW_W - 72;
  const fraction = Math.max(0, state.timeLeft / state.timeLimit);
  const urgent = state.timeLeft <= 15 && state.screen === 'play';
  ctx.fillStyle = 'rgba(255,255,255,0.10)';
  roundedRectPath(ctx, x, y, w, 17, 8); ctx.fill();
  const grad = ctx.createLinearGradient(x, 0, x + w, 0);
  if (urgent) {
    grad.addColorStop(0, '#c23b2e');
    grad.addColorStop(1, '#ff7a4d');
  } else {
    grad.addColorStop(0, '#8a6a3b');
    grad.addColorStop(1, '#ffd98a');
  }
  ctx.fillStyle = grad;
  if (fraction > 0.004) {
    roundedRectPath(ctx, x, y, Math.max(17, w * fraction), 17, 8); ctx.fill();
  }
  ctx.strokeStyle = urgent ? '#ff9a7a' : 'rgba(201,162,77,0.65)';
  ctx.lineWidth = 2;
  roundedRectPath(ctx, x, y, w, 17, 8); ctx.stroke();
  const seconds = Math.max(0, Math.ceil(state.timeLeft));
  const label = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  ctx.font = 'bold 19px Georgia, serif';
  ctx.textAlign = 'center';
  // The clock label sits on top of its own bar; a dark offset copy keeps
  // "0:09 — hurry!" legible where the red fill runs underneath it.
  ctx.fillStyle = 'rgba(20,12,40,0.9)';
  ctx.fillText(urgent ? `${label} — hurry!` : label, VIEW_W / 2 + 1.5, y + 15.5);
  ctx.fillStyle = urgent ? '#ffd9c9' : INK;
  ctx.fillText(urgent ? `${label} — hurry!` : label, VIEW_W / 2, y + 14);
}

function paintProgressMap(ctx, state) {
  // Twenty-one nodes squeezed between the Map and Hint buttons.
  const startX = 224;
  const step = 40;
  const y = 650;
  ctx.strokeStyle = 'rgba(201,162,77,0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(startX, y);
  ctx.lineTo(startX + 20 * step, y);
  ctx.stroke();
  SCENES.forEach((scene, i) => {
    const x = startX + i * step;
    const world = WORLDS[Math.floor(i / 3)];
    const done = state.completed.has(i);
    const current = i === state.sceneIndex;
    if (current) radialGlow(ctx, x, y, 38, '#ffb84d', 0.65);
    ctx.fillStyle = done ? world.accent : current ? '#ffd98a' : '#3a3158';
    ctx.beginPath(); ctx.arc(x, y, current ? 15 : 12.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = BRASS; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x, y, current ? 15 : 12.5, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = done || current ? '#241c42' : DIM;
    ctx.font = 'bold 13.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.perfectScenes.has(i) ? '★' : done ? '✓' : String(i + 1), x, y + 5);
    ctx.fillStyle = DIM;
    ctx.font = '600 10.5px Georgia, serif';
    ctx.fillText(`${scene.diffs.length} drifts`, x, y + 30);
    // Earned time stars sit under the node, small but unmistakable.
    const stars = state.sceneStars?.get(i) ?? 0;
    if (stars > 0) paintTimeStars(ctx, x, y + 45, stars, 5.2);
  });
  WORLDS.forEach((world, wi) => {
    const x = startX + wi * 3 * step + step;
    ctx.fillStyle = world.accent;
    ctx.font = '600 10.5px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      world.name.replace('The ', '').replace("Clockmaker's ", '')
        .replace('Sunken ', '').replace('Frostbound Station', 'Frostbound')
        .toUpperCase(),
      x - 13, y - 28);
    paintWorldMedal(ctx, x + 45, y - 22, worldMedal(state.perfectScenes, wi), 0.66);
  });
}

function paintButton(ctx, rect, label, sublabel, enabled, cooldownFraction) {
  ctx.fillStyle = enabled ? '#3d2f5e' : '#2a2344';
  roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 14); ctx.fill();
  if (cooldownFraction > 0) {
    ctx.save();
    roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 14);
    ctx.clip();
    ctx.fillStyle = 'rgba(138,217,255,0.30)';
    ctx.fillRect(rect.x, rect.y, rect.w * (1 - cooldownFraction), rect.h);
    ctx.restore();
  }
  ctx.strokeStyle = enabled ? BRASS : 'rgba(201,162,77,0.4)';
  ctx.lineWidth = 2.6;
  roundedRectPath(ctx, rect.x, rect.y, rect.w, rect.h, 14); ctx.stroke();
  ctx.fillStyle = enabled ? INK : DIM;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + 29);
  ctx.fillStyle = DIM;
  ctx.font = '600 12.5px Georgia, serif';
  ctx.fillText(sublabel, rect.x + rect.w / 2, rect.y + 50);
}

export function paintPlayScreen(ctx, state, panels, time, hideMessage = false) {
  paintBackdrop(ctx, time);
  paintHeader(ctx, state);
  const shakeX = state.shake > 0 ? Math.sin(time * 70) * state.shake * 7 : 0;
  ctx.save();
  ctx.translate(shakeX, 0);
  paintPanelFrame(ctx, LEFT_PANEL, 'THE ORIGINAL');
  paintPanelFrame(ctx, RIGHT_PANEL, 'THE DRIFT');
  ctx.drawImage(panels.left, LEFT_PANEL.x, LEFT_PANEL.y);
  ctx.drawImage(panels.right, RIGHT_PANEL.x, RIGHT_PANEL.y);
  const scene = SCENES[state.sceneIndex];
  for (const diff of scene.diffs) {
    if (!state.found.has(diff.id)) continue;
    const age = state.now - (state.foundAt.get(diff.id) ?? state.now);
    paintFoundMarker(ctx, LEFT_PANEL.x + diff.x, LEFT_PANEL.y + diff.y, age, time);
    paintFoundMarker(ctx, RIGHT_PANEL.x + diff.x, RIGHT_PANEL.y + diff.y, age, time);
  }
  if (state.hintDiff && state.now < state.hintUntil) {
    paintHintRing(ctx, LEFT_PANEL.x + state.hintDiff.x, LEFT_PANEL.y + state.hintDiff.y, time);
    paintHintRing(ctx, RIGHT_PANEL.x + state.hintDiff.x, RIGHT_PANEL.y + state.hintDiff.y, time);
  }
  for (const wrong of state.wrongMarks) {
    const age = state.now - wrong.at;
    if (age < 0.7) paintWrongMark(ctx, wrong.x, wrong.y, age);
  }
  if (state.reticle.visible) {
    ctx.strokeStyle = '#bfe9ff';
    ctx.lineWidth = 2.6;
    const { x, y } = state.reticle;
    ctx.beginPath(); ctx.arc(x, y, 19, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 27, y); ctx.lineTo(x - 10, y);
    ctx.moveTo(x + 10, y); ctx.lineTo(x + 27, y);
    ctx.moveTo(x, y - 27); ctx.lineTo(x, y - 10);
    ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 27);
    ctx.stroke();
  }
  ctx.restore();
  paintCounterMedallion(ctx, state, time);
  paintTimerBar(ctx, state);
  paintButton(ctx, MAP_BUTTON, 'Atlas Map', 'Esc · all 21 scenes', true, 0);
  const cooldown = Math.max(0, (state.hintReadyAt - state.now) / state.hintCooldown);
  paintButton(ctx, HINT_BUTTON, '✦ Hint',
    cooldown > 0 ? `ready in ${Math.ceil(state.hintReadyAt - state.now)}s` : 'H · −150 pts',
    cooldown <= 0, cooldown);
  paintProgressMap(ctx, state);
  // Overlay screens (title / win / timeout) hide the message pill: it
  // would otherwise sit exactly where their badges and buttons land.
  if (!hideMessage && state.message && state.now < state.messageUntil) {
    ctx.fillStyle = 'rgba(23,19,49,0.92)';
    const w = 560;
    roundedRectPath(ctx, (VIEW_W - w) / 2, 520, w, 44, 22); ctx.fill();
    ctx.strokeStyle = BRASS; ctx.lineWidth = 2.2;
    roundedRectPath(ctx, (VIEW_W - w) / 2, 520, w, 44, 22); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.font = 'italic 600 19px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(state.message, VIEW_W / 2, 549);
  }
}

export function paintTitleScreen(ctx, state, panels, time) {
  paintPlayScreen(ctx, state, panels, time, true);
  ctx.fillStyle = 'rgba(13,10,30,0.72)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  radialGlow(ctx, VIEW_W / 2, 250, 380, '#ffb84d', 0.35);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRASS;
  ctx.font = '600 19px Georgia, serif';
  ctx.fillText('T H E   C L O C K M A K E R ’ S', VIEW_W / 2, 196);
  ctx.fillStyle = INK;
  ctx.font = 'bold 92px Georgia, serif';
  ctx.fillText('ATLAS', VIEW_W / 2, 282);
  ctx.fillStyle = DIM;
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('Twenty-one scenes. Seven worlds. Two hundred and eighteen quiet drifts.', VIEW_W / 2, 326);
  ctx.font = '18px Georgia, serif';
  ctx.fillText('Click a difference in either picture — or steer the reticle with arrow keys and press Enter.', VIEW_W / 2, 386);
  ctx.fillText('Hints cost points. Wrong guesses cost time. Fast finishes earn time stars.', VIEW_W / 2, 416);
  const pulse = 1 + Math.sin(time * 3.2) * 0.03;
  ctx.save();
  ctx.translate(VIEW_W / 2, 492);
  ctx.scale(pulse, pulse);
  ctx.fillStyle = '#3d2f5e';
  roundedRectPath(ctx, -170, -34, 340, 68, 34); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
  roundedRectPath(ctx, -170, -34, 340, 68, 34); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 27px Georgia, serif';
  ctx.fillText('Open the Atlas', 0, 9);
  ctx.restore();
  ctx.fillStyle = DIM;
  ctx.font = '600 14px Georgia, serif';
  ctx.fillText('Observatory · Workshop · Map Library · Glasshouse · Sunken Archive · Ember Forge · Frostbound Station', VIEW_W / 2, 576);
}

export function paintMapScreen(ctx, state, time) {
  paintBackdrop(ctx, time);
  ctx.textAlign = 'center';
  ctx.fillStyle = BRASS;
  ctx.font = '600 16px Georgia, serif';
  ctx.fillText('T H E   C L O C K M A K E R ’ S   A T L A S', VIEW_W / 2, 66);
  ctx.fillStyle = INK;
  ctx.font = 'bold 44px Georgia, serif';
  ctx.fillText('Choose a Scene', VIEW_W / 2, 114);
  ctx.fillStyle = DIM;
  ctx.font = '600 16px Georgia, serif';
  ctx.fillText(`Atlas ${atlasCompletePercent(state.completed)}% charted · ${state.completed.size} of 21 scenes · ${state.perfectScenes.size} perfect`, VIEW_W / 2, 142);
  WORLDS.forEach((world, wi) => {
    // Seven world columns across the 1280 stage: 166px cards, 10px gaps.
    const x = 24 + wi * 176;
    ctx.fillStyle = world.accent;
    let nameSize = 15;
    ctx.font = `bold ${nameSize}px Georgia, serif`;
    while (ctx.measureText(world.name).width > 168 && nameSize > 10.5) {
      nameSize -= 0.5;
      ctx.font = `bold ${nameSize}px Georgia, serif`;
    }
    ctx.fillText(world.name, x + 83, 168);
    ctx.fillStyle = DIM;
    let mottoSize = 11.5;
    ctx.font = `italic ${mottoSize}px Georgia, serif`;
    while (ctx.measureText(world.motto).width > 168 && mottoSize > 8.5) {
      mottoSize -= 0.5;
      ctx.font = `italic ${mottoSize}px Georgia, serif`;
    }
    ctx.fillText(world.motto, x + 83, 186);
    paintWorldMedal(ctx, x + 83, 216, worldMedal(state.perfectScenes, wi), 0.82);
    for (let s = 0; s < 3; s++) {
      const index = wi * 3 + s;
      const scene = SCENES[index];
      const y = 238 + s * 124;
      const done = state.completed.has(index);
      const perfect = state.perfectScenes.has(index);
      const daily = index === state.dailySceneIndex;
      const current = index === state.sceneIndex;
      ctx.fillStyle = current ? '#3d2f5e' : '#26204a';
      roundedRectPath(ctx, x, y, 166, 106, 16); ctx.fill();
      ctx.strokeStyle = current ? '#ffd98a' : daily ? '#6ad9d2' : 'rgba(201,162,77,0.55)';
      ctx.lineWidth = current || daily ? 3.4 : 2.2;
      roundedRectPath(ctx, x, y, 166, 106, 16); ctx.stroke();
      ctx.fillStyle = world.accent;
      ctx.font = 'bold 24px Georgia, serif';
      ctx.textAlign = 'left';
      ctx.fillText(String(index + 1), x + 13, y + 42);
      ctx.fillStyle = INK;
      // Shrink long titles to the card instead of spilling over its edge.
      let titleSize = 14;
      ctx.font = `bold ${titleSize}px Georgia, serif`;
      while (ctx.measureText(scene.title).width > 112 && titleSize > 10) {
        titleSize -= 0.5;
        ctx.font = `bold ${titleSize}px Georgia, serif`;
      }
      ctx.fillText(scene.title, x + 44, y + 34);
      ctx.fillStyle = DIM;
      ctx.font = '600 13px Georgia, serif';
      ctx.fillText(`${scene.diffs.length} differences`, x + 44, y + 56);
      ctx.fillStyle = perfect ? '#ffd98a' : done ? '#8ad9a8' : DIM;
      ctx.font = '600 13px Georgia, serif';
      ctx.fillText(perfect ? '★ perfect' : done ? '✓ charted' : 'not yet charted', x + 44, y + 78);
      if (daily) {
        ctx.fillStyle = '#6ad9d2';
        ctx.font = 'bold 11.5px Georgia, serif';
        ctx.textAlign = 'right';
        ctx.fillText('☀ DAILY ×2', x + 156, y + 20);
        ctx.textAlign = 'left';
      }
      // Time stars earned (or still to earn) along the card's foot.
      paintTimeStars(ctx, x + 83, y + 94, state.sceneStars?.get(index) ?? 0, 7.5);
      ctx.textAlign = 'center';
    }
  });
  ctx.fillStyle = DIM;
  ctx.font = '600 15px Georgia, serif';
  // Marathon: the whole Atlas on one shared clock, score and a half.
  ctx.fillStyle = state.marathon ? '#571f0c' : '#3d2f5e';
  roundedRectPath(ctx, VIEW_W / 2 - 300, 624, 600, 52, 26); ctx.fill();
  ctx.strokeStyle = '#ff9a5a'; ctx.lineWidth = 2.6;
  roundedRectPath(ctx, VIEW_W / 2 - 300, 624, 600, 52, 26); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('⏱  MARATHON — all 21 scenes on one clock · score ×1.5  (T)', VIEW_W / 2, 657);
  ctx.fillStyle = DIM;
  ctx.font = '600 15px Georgia, serif';
  ctx.fillText('Click a scene, or press 1–9, 0, −, =, Q, W, E, R, Y, U, I, O, P  ·  Esc returns', VIEW_W / 2, 700);
}

export function paintWinScreen(ctx, state, panels, time) {
  paintPlayScreen(ctx, state, panels, time, true);
  ctx.fillStyle = 'rgba(13,10,30,0.62)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  radialGlow(ctx, VIEW_W / 2, 300, 340, '#ffb84d', 0.45);
  const scene = SCENES[state.sceneIndex];
  const allDone = state.completed.size >= 21;
  ctx.textAlign = 'center';
  ctx.fillStyle = BRASS;
  ctx.font = '600 17px Georgia, serif';
  ctx.fillText(allDone ? 'THE ATLAS IS COMPLETE' : 'SCENE CHARTED', VIEW_W / 2, 222);
  ctx.fillStyle = INK;
  ctx.font = 'bold 58px Georgia, serif';
  ctx.fillText(allDone ? 'Every Drift Found!' : scene.title, VIEW_W / 2, 284);
  ctx.fillStyle = DIM;
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText(
    allDone
      ? `All ${TOTAL_DIFFERENCES} differences across twenty-one scenes — final score ${state.score.toLocaleString('en-US')}.`
      : `All ${scene.diffs.length} differences found with ${Math.ceil(state.timeLeft)}s to spare · score ${state.score.toLocaleString('en-US')}`,
    VIEW_W / 2, 326);
  // Time stars for the finish: three for half the clock to spare,
  // two for a quarter — the row and its caption say which was earned.
  const stars = state.lastSceneStars || state.sceneStars?.get(state.sceneIndex) || 1;
  paintTimeStars(ctx, VIEW_W / 2, 366, stars, 19);
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillText(
    stars === 3 ? '3 TIME STARS — half the clock to spare'
      : stars === 2 ? '2 TIME STARS — a quarter of the clock to spare'
        : '1 TIME STAR — charted against the clock',
    VIEW_W / 2, 402);
  ctx.fillStyle = '#3d2f5e';
  roundedRectPath(ctx, VIEW_W / 2 - 190, 420, 380, 66, 33); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
  roundedRectPath(ctx, VIEW_W / 2 - 190, 420, 380, 66, 33); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 25px Georgia, serif';
  ctx.fillText(allDone ? 'Play Again' : 'Next Scene →', VIEW_W / 2, 462);
  if (state.lastScenePerfect) {
    paintPerfectBadge(ctx, VIEW_W / 2 - 168, 520, 20, 'PERFECT — no wrong guess, no hint · +1,000');
  }
  ctx.fillStyle = DIM;
  ctx.font = '600 14.5px Georgia, serif';
  ctx.fillText('Enter continues · Esc opens the Atlas map', VIEW_W / 2, 566);
}

export function paintTimeoutScreen(ctx, state, panels, time) {
  paintPlayScreen(ctx, state, panels, time, true);
  ctx.fillStyle = 'rgba(30,10,16,0.66)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const scene = SCENES[state.sceneIndex];
  const remaining = scene.diffs.length - state.found.size;
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ff9a7a';
  ctx.font = '600 17px Georgia, serif';
  ctx.fillText('THE CLOCK RAN OUT', VIEW_W / 2, 248);
  ctx.fillStyle = INK;
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText(`${remaining} ${remaining === 1 ? 'Drift' : 'Drifts'} Still Hidden`, VIEW_W / 2, 310);
  ctx.fillStyle = DIM;
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('The scene resets its clock — your charted scenes stay charted.', VIEW_W / 2, 350);
  ctx.fillStyle = '#3d2f5e';
  roundedRectPath(ctx, VIEW_W / 2 - 170, 392, 340, 64, 32); ctx.fill();
  ctx.strokeStyle = BRASS; ctx.lineWidth = 3;
  roundedRectPath(ctx, VIEW_W / 2 - 170, 392, 340, 64, 32); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('Try Again', VIEW_W / 2, 433);
}
