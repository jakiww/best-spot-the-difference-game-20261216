// main.js — boot The Clockmaker's Atlas: fit the 1280x720 stage to the
// window (letterboxed, crisp on retina) and hand control to game.js.

import { createGame } from './game.js';
import { VIEW_W, VIEW_H } from './ui.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
canvas.width = VIEW_W;
canvas.height = VIEW_H;

function fitStageToWindow() {
  // Letterbox the fixed 1280x720 stage; the canvas backing store never
  // changes, so panel coordinates stay exact at every window size.
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  canvas.style.width = `${Math.floor(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
}

window.addEventListener('resize', fitStageToWindow);
fitStageToWindow();
createGame(canvas, status);
