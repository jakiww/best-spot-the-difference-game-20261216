# The Clockmaker's Atlas

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/reward.svg)

A spot-the-difference hunt across **twelve scenes in four worlds** — the
Observatory, the Clockmaker's Workshop, the Map Library and the Glasshouse —
with **101 hidden differences** ("drifts") to find, from 5 in the first
scene to 12 in the twilight conservatory.

Every scene is painted procedurally on canvas (layered gradients, seeded
starfields with four-point sparkles, brass gears, orchids, fireflies, and
dust motes turning in lamplight, hearth-light and dawn pollen) and rendered
twice from the same recipe: the original on the left, the drifted copy on
the right. Decoration is seeded, so both panels share every speck — only
the declared drifts differ.
Click a difference in either panel — or steer the reticle with the arrow
keys and press Enter. Finds ring both panels with a dark-haloed golden
marker that stays readable over bright art, build a combo, and feed the
score; wrong guesses steal five seconds from a clock that always runs,
reddens under pressure, and ticks like an escapement in its last seconds.
The hint lens glows on one hidden drift for 150 points, then needs 18
seconds to refocus. A twelve-node
progress map tracks the whole Atlas; Esc opens the scene picker.

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Plain static files, no dependencies, no network: open `game/index.html`
through any static server and play. `main.ts` hands the entry in
(`MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`).

Source layout, one job per file: `game/src/scenes-*.js` paint the four
worlds, `render.js` holds the shared painting helpers, `differences.js` is
the scene/difference registry, `ui.js` draws the chrome (counter medallion,
timer bar, progress map), `game.js` owns state and rules, `audio.js`
synthesizes the chimes, `main.js` boots the stage.
