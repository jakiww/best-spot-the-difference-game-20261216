// game.js — state and rules for The Clockmaker's Atlas: eighteen scenes,
// click-or-reticle hunting, streak scoring with a visible flame, perfect-
// scene badges and world medals, a date-seeded Daily Drift worth double,
// Marathon mode (the whole Atlas on one shared clock, score and a half),
// hint cooldowns, a clock that always runs, and deterministic ?shot=
// staging for screenshots.

import { PANEL_W, PANEL_H } from './render.js';
import { SCENES, sceneTimeLimit, differenceAt, validateAtlas } from './differences.js';
import {
  VIEW_W, VIEW_H, LEFT_PANEL, RIGHT_PANEL, HINT_BUTTON, MAP_BUTTON,
  paintPlayScreen, paintTitleScreen, paintMapScreen, paintWinScreen,
  paintTimeoutScreen,
} from './ui.js';
import {
  playFindChime, playWrongThunk, playHintSparkle, playSceneComplete,
  playUrgentTick, playArchiveBubbles, playForgeClang, toggleMute,
} from './audio.js';

const HINT_COOLDOWN_SECONDS = 18;
const HINT_COST = 150;
const WRONG_TIME_PENALTY = 5;
const PERFECT_SCENE_BONUS = 1000;

/** Today's Daily Drift: one scene, chosen by the calendar, worth double. */
export function dailyDriftSceneIndex(date = new Date()) {
  const seed = date.getFullYear() * 372 + (date.getMonth() + 1) * 31 + date.getDate();
  return seed % SCENES.length;
}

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
    perfectScenes: new Set(),
    wrongGuessesThisScene: 0,
    hintsThisScene: 0,
    lastScenePerfect: false,
    dailySceneIndex: dailyDriftSceneIndex(),
    marathon: false,
    marathonClock: 0,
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

  const MARATHON_START_CLOCK = 150;
  const MARATHON_SCENE_BONUS = 55;

  /** Marathon: eighteen scenes, one shared clock, score and a half. */
  function startMarathon() {
    state.marathon = true;
    state.marathonClock = MARATHON_START_CLOCK;
    state.completed = new Set();
    state.perfectScenes = new Set();
    startScene(0, false);
    showMessage('Marathon — one clock for the whole Atlas. Every scene banks 55s.', 3.4);
    announce('Marathon started. One clock for eighteen scenes.');
  }

  function startScene(index, keepScore) {
    state.sceneIndex = index;
    state.found = new Set();
    state.foundAt = new Map();
    state.combo = 0;
    state.wrongGuessesThisScene = 0;
    state.hintsThisScene = 0;
    state.lastScenePerfect = false;
    state.hintDiff = null;
    state.hintReadyAt = 0;
    state.wrongMarks = [];
    state.timeLimit = sceneTimeLimit(index);
    state.timeLeft = state.marathon ? state.marathonClock : state.timeLimit;
    if (state.marathon) state.timeLimit = Math.max(state.timeLimit, state.marathonClock);
    state.screen = 'play';
    if (!keepScore) state.score = 0;
    renderPanels();
    if (index >= 15) playForgeClang();
    else if (index >= 12) playArchiveBubbles();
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
    const dailyMultiplier = state.sceneIndex === state.dailySceneIndex ? 2 : 1;
    const marathonMultiplier = state.marathon ? 1.5 : 1;
    const gained = Math.round((200 + (state.combo - 1) * 60) * dailyMultiplier * marathonMultiplier);
    state.score += gained;
    if (state.hintDiff && state.hintDiff.id === diff.id) state.hintDiff = null;
    playFindChime(state.combo);
    if (remainingCount() === 0) {
      state.completed.add(state.sceneIndex);
      state.lastScenePerfect =
        state.wrongGuessesThisScene === 0 && state.hintsThisScene === 0;
      if (state.lastScenePerfect) {
        state.perfectScenes.add(state.sceneIndex);
        state.score += PERFECT_SCENE_BONUS;
      }
      state.score += Math.ceil(state.timeLeft) * 10;
      if (state.marathon) {
        // Bank the scene bonus into the one shared clock and run on.
        state.marathonClock = state.timeLeft + MARATHON_SCENE_BONUS;
        if (state.sceneIndex >= 17) {
          state.marathon = false;
          state.screen = 'win';
        } else {
          playSceneComplete();
          startScene(state.sceneIndex + 1, true);
          showMessage(`Scene banked — +${MARATHON_SCENE_BONUS}s on the Marathon clock.`, 2.6);
          announce(`Marathon: scene ${state.sceneIndex + 1} of 18.`);
          return;
        }
      } else {
        state.screen = 'win';
      }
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
    state.wrongGuessesThisScene += 1;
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
    state.hintsThisScene += 1;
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
      if (pointInsideButton({ x: VIEW_W / 2 - 300, y: 624, w: 600, h: 52 }, x, y)) {
        startMarathon();
        return;
      }
      for (let wi = 0; wi < 6; wi++) {
        for (let s = 0; s < 3; s++) {
          const rect = { x: 24 + wi * 206, y: 238 + s * 124, w: 190, h: 106 };
          if (pointInsideButton(rect, x, y)) {
            state.marathon = false;
            startScene(wi * 3 + s, true);
            return;
          }
        }
      }
      return;
    }
    if (state.screen === 'win') {
      if (state.completed.size >= 18) {
        state.completed = new Set();
        state.perfectScenes = new Set();
        startScene(0, false);
      } else {
        startScene((state.sceneIndex + 1) % 18, true);
      }
      return;
    }
    if (state.screen === 'timeout') {
      state.marathon = false;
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
      if (key === 't' || key === 'T') { startMarathon(); return; }
      const order = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'q', 'w', 'e', 'r', 'y', 'u'];
      const index = order.indexOf(key);
      if (index >= 0) { state.marathon = false; startScene(index, true); }
      return;
    }
    if (state.screen === 'win' && key === 'Enter') {
      handleClick(VIEW_W / 2, 420);
      return;
    }
    if (state.screen === 'timeout' && key === 'Enter') {
      state.marathon = false;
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
        announce(state.marathon
          ? `Marathon over at scene ${state.sceneIndex + 1} of 18.`
          : 'Time up.');
        state.marathon = false;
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

  // Deterministic staging for screenshots: ?shot=cover|world6|urgent|hint
  function stageShot(name) {
    state.frozen = true;
    const stage = (index, score, doneCount, foundCount, combo, timeLeft, message) => {
      startScene(index, true);
      state.score = score;
      state.completed = new Set(Array.from({ length: doneCount }, (_, i) => i));
      state.perfectScenes = new Set([0, 3, 6, 9].filter((i) => i < doneCount));
      const scene = SCENES[index];
      for (const diff of scene.diffs.slice(0, foundCount)) {
        state.found.add(diff.id);
        state.foundAt.set(diff.id, state.now - 2);
      }
      state.combo = combo;
      state.timeLeft = timeLeft;
      state.screen = 'play';
      showMessage(message, 999);
    };
    if (name === 'cover') {
      // The Heart of the Mountain mid-Marathon: streak flame lit,
      // Marathon pill on, six gold rings down, eight drifts hiding.
      stage(17, 21450, 17, 6, 6, 132, 'Found — the phoenix has flown. +1,050 · 8 to go');
      state.marathon = true;
      state.marathonClock = 132;
      state.perfectScenes = new Set([0, 1, 2, 3, 6, 7, 9, 12, 15]);
    } else if (name === 'world6') {
      stage(15, 15230, 15, 5, 4, 96, 'Found — the hammer has left the anvil. +570 · 7 to go');
      state.perfectScenes = new Set([0, 1, 2, 3, 6, 9, 12]);
    } else if (name === 'urgent') {
      stage(16, 18940, 16, 10, 2, 9, 'Three drifts left and the dragon is stirring…');
      state.perfectScenes = new Set([0, 1, 2, 3, 6, 7, 9, 12]);
    } else if (name === 'hint') {
      stage(16, 16780, 16, 6, 3, 88, '');
      const scene = SCENES[16];
      state.hintDiff = scene.diffs[6];
      state.hintUntil = state.now + 999;
      state.hintReadyAt = state.now + 12;
      state.perfectScenes = new Set([0, 1, 2, 3, 6, 7, 9, 12]);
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
  window.__atlas = { state, startScene, startMarathon, guessAt, useHint, SCENES };
  return state;
}
