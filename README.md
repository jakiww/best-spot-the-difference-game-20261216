# The Clockmaker's Atlas

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/reward.svg)

A spot-the-difference hunt across **fifteen scenes in five worlds** — the
Observatory, the Clockmaker's Workshop, the Map Library, the Glasshouse and
the Sunken Archive beneath the sea — with **137 hidden differences**
("drifts") to find, from 5 in the first scene to 13 in the abyssal vault,
where the first clock still ticks beside its treasure chest.

Every scene is painted procedurally on canvas (layered gradients, seeded
starfields with four-point sparkles, brass gears, orchids, fireflies, and
dust motes turning in lamplight, hearth-light and dawn pollen) and rendered
twice from the same recipe: the original on the left, the drifted copy on
the right. Decoration is seeded, so both panels share every speck — only
the declared drifts differ.
Click a difference in either panel — or steer the reticle with the arrow
keys and press Enter. Finds ring both panels with a dark-haloed golden
marker that stays readable over bright art and feed a **streak flame** in
the header that grows (and arpeggiates) with every quick find; wrong
guesses steal five seconds from a clock that always runs, reddens under
pressure, and ticks like an escapement in its last seconds. Chart a scene
with no wrong guess and no hint for a gold **perfect badge** and 1,000
points, and hunt today's date-seeded **Daily Drift** scene for double
points. The hint lens glows on one hidden drift for 150 points, then needs
18 seconds to refocus. A fifteen-node progress map tracks the whole Atlas;
Esc opens the scene picker.

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Plain static files, no dependencies, no network: open `game/index.html`
through any static server and play. `main.ts` hands the entry in
(`MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`).

Source layout, one job per file: `game/src/scenes-*.js` paint the five
worlds, `render.js` holds the shared painting helpers, `differences.js` is
the scene/difference registry, `ui.js` draws the chrome (counter medallion,
timer bar, progress map), `game.js` owns state and rules, `audio.js`
synthesizes the chimes, `main.js` boots the stage.
