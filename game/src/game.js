// game.js — state and rules for The Clockmaker's Atlas: twelve scenes,
// click-or-reticle hunting, combo scoring, hint cooldowns, a clock that
// always runs, and deterministic ?shot= staging for the screenshots.

import { PANEL_W, PANEL_H } from './render.js';
import { SCENES, sceneTimeLimit, differenceAt, validateAtlas } from './differences.js';
import {
  VIEW_W, VIEW_H, LEFT_PANEL, RIGHT_PANEL, HINT_BUTTON, MAP_BUTTON,
  paintPlayScreen, paintTitleScreen, paintMapScreen, paintWinScreen,
  paintTimeoutScreen,
} from './ui.js';
import {
  playFindChime, playWrongThunk, playHintSparkle, playSceneComplete,
  playUrgentTick, toggleMute,
} from './audio.js';

const HINT_COOLDOWN_SECONDS = 18;
const HINT_COST = 150;
const WRONG_TIME_PENALTY = 5;

export function createGame(canvas, statusElement) {
  const ctx = canvas.getContext('2d');
  const panels = {
    left: document.createElement('canvas'),
    right: document.createElement('canvas'),
  };
  panels.left.width = PANEL_W; panels.left.height = PANEL_H;
  panels.right.width = PANEL_W; panels.right.height = PANEL_H;

  const state = {
    screen: 'title',
    sceneIndex: 0,
    found: new Set(),
    foundAt: new Map(),
    completed: new Set(),
    score: 0,
    combo: 0,
    lastFindAt: -Infinity,
    timeLimit: sceneTimeLimit(0),
    timeLeft: sceneTimeLimit(0),
    hintDiff: null,
    hintUntil: 0,
    hintReadyAt: 0,
    hintCooldown: HINT_COOLDOWN_SECONDS,
    wrongMarks: [],
    shake: 0,
    message: '',
    messageUntil: 0,
    reticle: { x: VIEW_W / 2, y: 331, visible: false },
    now: 0,
    lastTickSecond: -1,
  };

  function announce(text) {
    if (statusElement) statusElement.textContent = text;
  }

  function renderPanels() {
    const scene = SCENES[state.sceneIndex];
    const leftCtx = panels.left.getContext('2d');
    const rightCtx = panels.right.getContext('2d');
    leftCtx.clearRect(0, 0, PANEL_W, PANEL_H);
    rightCtx.clearRect(0, 0, PANEL_W, PANEL_H);
    scene.draw(leftCtx, new Set());
    scene.draw(rightCtx, new Set(scene.diffs.map((d) => d.id)));
  }

  function startScene(index, keepScore) {
    state.sceneIndex = index;
    state.found = new Set();
    state.foundAt = new Map();
    state.combo = 0;
    state.hintDiff = null;
    state.hintReadyAt = 0;
    state.wrongMarks = [];
    state.timeLimit = sceneTimeLimit(index);
    state.timeLeft = state.timeLimit;
    state.screen = 'play';
    if (!keepScore) state.score = 0;
    renderPanels();
    const scene = SCENES[index];
    announce(`${scene.title}: find ${scene.diffs.length} differences.`);
  }

  function showMessage(text, seconds = 2.6) {
    state.message = text;
    state.messageUntil = state.now + seconds;
  }

  function remainingCount() {
    return SCENES[state.sceneIndex].diffs.length - state.found.size;
  }

  function registerFind(diff) {
    state.found.add(diff.id);
    state.foundAt.set(diff.id, state.now);
    state.combo = state.now - state.lastFindAt < 9 ? state.combo + 1 : 1;
    state.lastFindAt = state.now;
    const gained = 200 + (state.combo - 1) * 60;
    state.score += gained;
    if (state.hintDiff && state.hintDiff.id === diff.id) state.hintDiff = null;
    playFindChime(state.combo);
    if (remainingCount() === 0) {
      state.completed.add(state.sceneIndex);
      state.score += Math.ceil(state.timeLeft) * 10;
      state.screen = 'win';
      playSceneComplete();
      announce(`Scene complete. Score ${state.score}.`);
    } else {
      const comboNote = state.combo >= 3 ? ` Combo x${state.combo}!` : '';
      showMessage(`Found — ${diff.label}. +${gained} · ${remainingCount()} to go${comboNote}`);
      announce(`Found: ${diff.label}. ${remainingCount()} remaining.`);
    }
  }

  function registerWrong(x, y) {
    state.combo = 0;
    state.timeLeft = Math.max(0, state.timeLeft - WRONG_TIME_PENALTY);
    state.shake = 1;
    state.wrongMarks.push({ x, y, at: state.now });
    playWrongThunk();
    showMessage(`Not a drift — the clock steals ${WRONG_TIME_PENALTY} seconds.`, 1.8);
    announce(`Wrong guess. ${WRONG_TIME_PENALTY} seconds lost.`);
  }

  function panelPoint(x, y) {
    for (const origin of [LEFT_PANEL, RIGHT_PANEL]) {
      if (x >= origin.x && x <= origin.x + PANEL_W && y >= origin.y && y <= origin.y + PANEL_H) {
        return { x: x - origin.x, y: y - origin.y };
      }
    }
    return null;
  }

  function guessAt(x, y) {
    if (state.screen !== 'play') return;
    const point = panelPoint(x, y);
    if (!point) return;
    const diff = differenceAt(SCENES[state.sceneIndex], state.found, point.x, point.y);
    if (diff) registerFind(diff);
    else registerWrong(x, y);
  }

  function useHint() {
    if (state.screen !== 'play') return;
    if (state.now < state.hintReadyAt) {
      showMessage(`The hint lens is still refocusing — ${Math.ceil(state.hintReadyAt - state.now)}s.`, 1.6);
      return;
    }
    const unfound = SCENES[state.sceneIndex].diffs.filter((d) => !state.found.has(d.id));
    if (unfound.length === 0) return;
    state.hintDiff = unfound[Math.floor(Math.random() * unfound.length)];
    state.hintUntil = state.now + 3.2;
    state.hintReadyAt = state.now + HINT_COOLDOWN_SECONDS;
    state.score = Math.max(0, state.score - HINT_COST);
    playHintSparkle();
    showMessage(`The lens glows: ${state.hintDiff.label}. −${HINT_COST} pts`, 3.2);
    announce(`Hint: ${state.hintDiff.label}.`);
  }

  function pointInsideButton(rect, x, y) {
    return x >= rect.x && x <= rect.x + rect.w && y >= rect.y && y <= rect.y + rect.h;
  }

  function handleClick(x, y) {
    if (state.screen === 'title') {
      startScene(0, false);
      return;
    }
    if (state.screen === 'map') {
      for (let wi = 0; wi < 4; wi++) {
        for (let s = 0; s < 3; s++) {
          const rect = { x: 70 + wi * 298, y: 222 + s * 138, w: 264, h: 118 };
          if (pointInsideButton(rect, x, y)) {
            startScene(wi * 3 + s, true);
            return;
          }
        }
      }
      return;
    }
    if (state.screen === 'win') {
      if (state.completed.size >= 12) {
        state.completed = new Set();
        startScene(0, false);
      } else {
        startScene((state.sceneIndex + 1) % 12, true);
      }
      return;
    }
    if (state.screen === 'timeout') {
      startScene(state.sceneIndex, true);
      return;
    }
    if (pointInsideButton(HINT_BUTTON, x, y)) { useHint(); return; }
    if (pointInsideButton(MAP_BUTTON, x, y)) { state.screen = 'map'; return; }
    guessAt(x, y);
  }

  function handleKey(event) {
    const key = event.key;
    if (key === 'm' || key === 'M') {
      showMessage(toggleMute() ? 'Sound off.' : 'Sound on.', 1.4);
      return;
    }
    if (state.screen === 'title' && (key === 'Enter' || key === ' ')) {
      startScene(0, false);
      event.preventDefault();
      return;
    }
    if (key === 'Escape') {
      state.screen = state.screen === 'map' ? 'play' : 'map';
      return;
    }
    if (state.screen === 'map') {
      const order = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='];
      const index = order.indexOf(key);
      if (index >= 0) startScene(index, true);
      return;
    }
    if (state.screen === 'win' && key === 'Enter') {
      handleClick(VIEW_W / 2, 420);
      return;
    }
    if (state.screen === 'timeout' && key === 'Enter') {
      startScene(state.sceneIndex, true);
      return;
    }
    if (state.screen !== 'play') return;
    if (key === 'h' || key === 'H') { useHint(); return; }
    const step = event.shiftKey ? 42 : 16;
    const moves = {
      ArrowLeft: [-step, 0], ArrowRight: [step, 0],
      ArrowUp: [0, -step], ArrowDown: [0, step],
    };
    if (moves[key]) {
      state.reticle.visible = true;
      state.reticle.x = Math.min(VIEW_W - 24, Math.max(24, state.reticle.x + moves[key][0]));
      state.reticle.y = Math.min(VIEW_H - 24, Math.max(24, state.reticle.y + moves[key][1]));
      event.preventDefault();
    } else if (key === 'Enter' || key === ' ') {
      state.reticle.visible = true;
      guessAt(state.reticle.x, state.reticle.y);
      event.preventDefault();
    }
  }

  function toViewCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
      y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
    };
  }

  canvas.addEventListener('pointerdown', (event) => {
    const point = toViewCoords(event);
    state.reticle.visible = false;
    handleClick(point.x, point.y);
  });
  window.addEventListener('keydown', handleKey);

  function update(dt) {
    state.now += dt;
    state.shake = Math.max(0, state.shake - dt * 3.2);
    state.wrongMarks = state.wrongMarks.filter((w) => state.now - w.at < 0.8);
    if (state.screen === 'play') {
      state.timeLeft -= dt;
      const wholeSecond = Math.ceil(state.timeLeft);
      if (state.timeLeft <= 10.5 && wholeSecond !== state.lastTickSecond && state.timeLeft > 0) {
        state.lastTickSecond = wholeSecond;
        playUrgentTick();
      }
      if (state.timeLeft <= 0) {
        state.timeLeft = 0;
        state.screen = 'timeout';
        announce('Time up.');
      }
    }
  }

  function paint() {
    const time = state.now;
    if (state.screen === 'title') paintTitleScreen(ctx, state, panels, time);
    else if (state.screen === 'map') paintMapScreen(ctx, state, time);
    else if (state.screen === 'win') paintWinScreen(ctx, state, panels, time);
    else if (state.screen === 'timeout') paintTimeoutScreen(ctx, state, panels, time);
    else paintPlayScreen(ctx, state, panels, time);
  }

  let lastTimestamp = performance.now();
  function frame(timestamp) {
    const dt = Math.min(0.05, (timestamp - lastTimestamp) / 1000);
    lastTimestamp = timestamp;
    if (!state.frozen) update(dt);
    paint();
    requestAnimationFrame(frame);
  }

  // Deterministic staging for screenshots: ?shot=cover|world2|urgent|hint
  function stageShot(name) {
    state.frozen = true;
    if (name === 'cover') {
      startScene(11, true);
      state.score = 8450;
      state.completed = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
      const scene = SCENES[11];
      for (const diff of scene.diffs.slice(0, 5)) {
        state.found.add(diff.id);
        state.foundAt.set(diff.id, state.now - 2);
      }
      state.combo = 4;
      state.timeLeft = 96;
      state.screen = 'play';
      showMessage('Found — the string lantern goes dark. +380 · 7 to go', 999);
    } else if (name === 'world2') {
      startScene(4, true);
      state.score = 3120;
      state.completed = new Set([0, 1, 2, 3]);
      const scene = SCENES[4];
      for (const diff of scene.diffs.slice(0, 4)) {
        state.found.add(diff.id);
        state.foundAt.set(diff.id, state.now - 2);
      }
      state.combo = 3;
      state.timeLeft = 74;
      state.screen = 'play';
      showMessage('Found — the blueprint is upside down. +320 · 4 to go', 999);
    } else if (name === 'urgent') {
      startScene(8, true);
      state.score = 5980;
      state.completed = new Set([0, 1, 2, 3, 4, 5, 6, 7]);
      const scene = SCENES[8];
      for (const diff of scene.diffs.slice(0, 7)) {
        state.found.add(diff.id);
        state.foundAt.set(diff.id, state.now - 2);
      }
      state.timeLeft = 9;
      state.screen = 'play';
      showMessage('Three drifts left and the clock is shouting…', 999);
    } else if (name === 'hint') {
      startScene(10, true);
      state.score = 7210;
      state.completed = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
      const scene = SCENES[10];
      for (const diff of scene.diffs.slice(0, 6)) {
        state.found.add(diff.id);
        state.foundAt.set(diff.id, state.now - 2);
      }
      state.hintDiff = scene.diffs[7];
      state.hintUntil = state.now + 999;
      state.hintReadyAt = state.now + 12;
      state.timeLeft = 88;
      state.screen = 'play';
      showMessage(`The lens glows: ${state.hintDiff.label}. −150 pts`, 999);
    }
    paint();
  }

  const problems = validateAtlas();
  if (problems.length > 0) console.error('Atlas validation:', problems);
  renderPanels();
  const shot = new URLSearchParams(window.location.search).get('shot');
  if (shot) stageShot(shot);
  requestAnimationFrame(frame);

  // Exposed for local verification (click simulation, scene census).
  window.__atlas = { state, startScene, guessAt, useHint, SCENES };
  return state;
}
