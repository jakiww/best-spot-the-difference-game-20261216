# The Clockmaker's Atlas

![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)
![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/rank.svg)
![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jakiww/best-spot-the-difference-game-20261216/reward.svg)

A spot-the-difference hunt across **eighteen scenes in six worlds** — the
Observatory, the Clockmaker's Workshop, the Map Library, the Glasshouse,
the Sunken Archive beneath the sea and the Ember Forge beneath the
mountain — with **176 hidden differences** ("drifts") to find, from 5 in
the first scene to 14 in the Heart of the Mountain, where the first clock
beats inside a crystal and a phoenix circles the lava fall.

Every scene is painted procedurally on canvas (layered gradients, seeded
starfields with four-point sparkles, brass gears, orchids, fireflies,
jellyfish, a sleeping dragon on its hoard, rising ember sparks, lava
rivers and basalt columns, all peered at through dark foreground framing)
and rendered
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
points — perfect a whole world for its **bronze, silver or gold medal** —
and hunt today's date-seeded **Daily Drift** scene for double points. The
hint lens glows on one hidden drift for 150 points, then needs 18 seconds
to refocus. An eighteen-node progress map tracks the whole Atlas with its
**Atlas-complete percentage**; Esc opens the scene picker, where
**Marathon mode** runs all eighteen scenes on one shared clock at score
and a half, banking 55 seconds per scene charted.

Built for the make.fun bounty
[Make the best spot the difference game](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
Plain static files, no dependencies, no network: open `game/index.html`
through any static server and play. `main.ts` hands the entry in
(`MAKEFUN_OUTPUT_DIR=out node main.ts` writes `out/dossier.json`).

Source layout, one job per file: `game/src/scenes-*.js` paint the six
worlds, `render.js` holds the shared painting helpers, `differences.js` is
the scene/difference registry, `ui.js` draws the chrome (counter medallion,
timer bar, progress map), `game.js` owns state and rules, `audio.js`
synthesizes the chimes, `main.js` boots the stage.
