// differences.js — the Atlas registry: six worlds, eighteen scenes, 176
// hidden differences. Each scene declares its differences with a centre and
// a forgiving radius; the right panel paints with every id applied, the
// left panel with none.

import { observatoryScenes } from './scenes-observatory.js';
import { workshopScenes } from './scenes-workshop.js';
import { libraryScenes } from './scenes-library.js';
import { glasshouseScenes } from './scenes-glasshouse.js';
import { archiveScenes } from './scenes-archive.js';
import { emberScenes } from './scenes-ember.js';

export const WORLDS = [
  { name: 'The Observatory', motto: 'Stars, brass and one sleepy owl', accent: '#8fb8e8' },
  { name: "The Clockmaker's Workshop", motto: 'Every wall keeps a different hour', accent: '#e8c98a' },
  { name: 'The Map Library', motto: 'Coastlines drift when nobody watches', accent: '#c9a2d9' },
  { name: 'The Glasshouse', motto: 'Twelve drifts hide in the twilight', accent: '#8ad9a8' },
  { name: 'The Sunken Archive', motto: 'The last pages slipped beneath the sea', accent: '#6ad9d2' },
  { name: 'The Ember Forge', motto: 'Where the spare gears sleep in fire', accent: '#ff9a5a' },
];

export const SCENES = [
  ...observatoryScenes,
  ...workshopScenes,
  ...libraryScenes,
  ...glasshouseScenes,
  ...archiveScenes,
  ...emberScenes,
];

export const TOTAL_DIFFERENCES = SCENES.reduce((sum, scene) => sum + scene.diffs.length, 0);

/** Seconds on the clock for a scene: generous early, tightest in the Ember Forge. */
export function sceneTimeLimit(sceneIndex) {
  const scene = SCENES[sceneIndex];
  const world = Math.floor(sceneIndex / 3);
  return 55 + scene.diffs.length * 11 - world * 6;
}

/** Hit-test a panel-space point against a scene's unfound differences. */
export function differenceAt(scene, foundIds, x, y) {
  let best = null;
  let bestDistance = Infinity;
  for (const diff of scene.diffs) {
    if (foundIds.has(diff.id)) continue;
    const distance = Math.hypot(x - diff.x, y - diff.y);
    if (distance <= diff.r && distance < bestDistance) {
      best = diff;
      bestDistance = distance;
    }
  }
  return best;
}

/** How much of the Atlas is charted, 0..100 — shown on map and header. */
export function atlasCompletePercent(completed) {
  return Math.round((completed.size / SCENES.length) * 100);
}

/**
 * A world's medal from its perfect scenes: bronze for one, silver for
 * two, gold for all three. Null while the world is still unperfected.
 */
export function worldMedal(perfectScenes, worldIndex) {
  let perfect = 0;
  for (let s = 0; s < 3; s++) {
    if (perfectScenes.has(worldIndex * 3 + s)) perfect++;
  }
  if (perfect === 3) return { tier: 'gold', label: 'GOLD', color: '#ffd98a' };
  if (perfect === 2) return { tier: 'silver', label: 'SILVER', color: '#d8deea' };
  if (perfect === 1) return { tier: 'bronze', label: 'BRONZE', color: '#e09a5a' };
  return null;
}

/** Structural self-check used by the staging shots and the console. */
export function validateAtlas() {
  const problems = [];
  if (SCENES.length !== 18) problems.push(`expected 18 scenes, found ${SCENES.length}`);
  if (TOTAL_DIFFERENCES !== 176) {
    problems.push(`expected 176 differences, found ${TOTAL_DIFFERENCES}`);
  }
  const seen = new Set();
  for (const scene of SCENES) {
    if (seen.has(scene.id)) problems.push(`duplicate scene id ${scene.id}`);
    seen.add(scene.id);
    const ids = new Set();
    for (const diff of scene.diffs) {
      if (ids.has(diff.id)) problems.push(`${scene.id}: duplicate diff ${diff.id}`);
      ids.add(diff.id);
      if (diff.x < 0 || diff.x > 560 || diff.y < 0 || diff.y > 470) {
        problems.push(`${scene.id}/${diff.id}: centre outside panel`);
      }
      if (diff.r < 30) problems.push(`${scene.id}/${diff.id}: radius too tight`);
      // 62 is the great gear's honest size; beyond that a radius would
      // start swallowing neighbouring drifts' clicks.
      if (diff.r > 66) problems.push(`${scene.id}/${diff.id}: radius swallows neighbours`);
      if (!diff.label) problems.push(`${scene.id}/${diff.id}: missing found-message label`);
    }
  }
  return problems;
}
