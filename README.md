# The Clockmaker's Atlas

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/reward.svg)

A spot-the-difference hunt across **twenty-one scenes in seven worlds** —
the Observatory, the Clockmaker's Workshop, the Map Library, the
Glasshouse, the Sunken Archive beneath the sea, the Ember Forge beneath
the mountain and the bright Frostbound Station under the aurora — with
**218 hidden differences** ("drifts") to find, from 5 in the first scene
to 15 in the Midnight Express, where a fox, a rabbit, a penguin and a
bear ride the last train through the snow.

Every scene is painted procedurally on canvas (layered gradients, seeded
starfields with four-point sparkles, brass gears, orchids, fireflies,
jellyfish, a sleeping dragon on its hoard, rising ember sparks, lava
rivers and basalt columns, then aurora ribbons, snowfall, icicles, a
clockwork steam train and a reindeer in a knitted scarf) and rendered
twice from the same recipe: the original on the left, the drifted copy on
the right. Decoration is seeded, so both panels share every speck — only
the declared drifts differ.
Click a difference in either panel — or steer the reticle with the arrow
keys and press Enter. Finds ring both panels with a dark-haloed golden
marker that stays readable over bright art and feed a **streak flame** in
the header that grows (and arpeggiates) with every quick find; wrong
guesses steal five seconds from a clock that always runs, reddens under
pressure, and ticks like an escapement in its last seconds. Finish a
scene with half its clock to spare for **three time stars** (two for a
quarter, one for charting it at all), shown on the win screen, the map
cards and the progress nodes. Chart a scene with no wrong guess and no
hint for a gold **perfect badge** and 1,000 points — perfect a whole
world for its **bronze, silver or gold medal** — and hunt today's
date-seeded **Daily Drift** scene for double points. The hint lens glows
on one hidden drift for 150 points, then needs 18 seconds to refocus. A
twenty-one-node progress map tracks the whole Atlas with its
**Atlas-complete percentage**; Esc opens the scene picker, where
**Marathon mode** runs all twenty-one scenes on one shared clock at score
and a half, banking 55 seconds per scene charted.

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Plain static files, no dependencies, no network: open `game/index.html`
through any static server and play. `main.ts` hands the entry in
(`MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`).

Source layout, one job per file: `game/src/scenes-*.js` paint the seven
worlds, `render.js` holds the shared painting helpers, `differences.js` is
the scene/difference registry, `ui.js` draws the chrome (counter medallion,
timer bar, progress map), `game.js` owns state and rules, `audio.js`
synthesizes the chimes, `main.js` boots the stage.
