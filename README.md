# BLEND LAB

[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/shusay12/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/shusay12/makefun-u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

An original word game for make.fun's **Build a Word Game People Want to Play** bounty.

You run the Blend Lab, where two ordinary words are fused into one brand-new
word. Each round the lab hands you two ingredient words — SMOKE and FOG, say —
and four candidate blends. Pick the real fusion before the timer runs out.
A correct fuse scores points, builds your streak and adds a time bonus; a
wrong pick or a timeout costs one of your three flasks. Fuse all 10 rounds
with at least one flask left and the lab is yours.

## The twist

The wordplay is **fusion, not guessing**: every answer is a real portmanteau,
a word born by welding two words together (brunch, smog, motel, glamping).
The wrong options are not random words — they are plausible near-fusions of
the same two ingredients, so each round is a small judgement call about how
words really weld: which half survives, where the seam falls, what sounds
right. Knowing the trick does not hand you the answer; you still have to
hear the blend.

## How to play

- **Goal:** finish all 10 rounds with at least one flask left.
- **Pick a blend:** click one of the four options, or press **1–4**.
- **Score:** 100 points per correct fuse, +10 per streak step, +5 per second
  left on the clock.
- **Lives:** 3 flasks. A wrong pick or a timeout breaks one.
- **Timer:** 15 seconds per round. The bar turns red under 5 seconds.
- **Start / replay:** click the button, or press **Enter** / **R**.

## Play it

Serve `game/` with any static server and open `index.html` — no install, no
network, no build step. For local play: `node serve.ts`, then open
http://localhost:8080.

## Layout

- `game/index.html` — the page shell (loads the modules, no external refs)
- `game/src/style.css` — all of the lab's look
- `game/src/config.js` — rounds, lives, timer and scoring constants
- `game/src/words.js` — the blend bank: 36 real portmanteaus with decoys
- `game/src/random.js` — seeded shuffle, so a seed replays the same lab
- `game/src/engine.js` — the game state machine: rounds, score, streaks, flasks
- `game/src/input.js` — keyboard and mouse controls
- `game/src/render.js` — draws every screen from the engine state
- `game/src/shots.js` — deterministic screenshot scenes (real rules, staged)
- `game/src/main.js` — boot: wires engine, input and render together
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the vendored house library
- `vendor/makefun-game.ts` — the dossier house's library, unchanged from the kit

## License

MIT — see [LICENSE](LICENSE).
