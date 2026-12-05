# BUILD REPORT — Blend Lab (u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

## The game

**Blend Lab** — an original word-fusion game. Each round the lab hands the
player two ingredient words (SMOKE + FOG) and four candidate blends. One is
the real fusion — a portmanteau. Pick it before the 15-second timer runs out.
10 rounds, 3 flasks (lives), 100 pts per fuse + 10 per streak step + 5 per
second left. A wrong pick or a timeout breaks a flask. Finish all 10 rounds
with a flask left and the lab is yours.

The twist is **fusion, not guessing**: every answer is a real portmanteau
(brunch, smog, motel, glamping — 36 in the bank) and every wrong option is a
plausible near-fusion of the *same two ingredients* (wrong seam, doubled
half, flipped order), so each round asks the player to judge how words really
weld. Rules, controls and the twist are all shown on the title screen, and
every round shows score, round, flasks, streak, best, a timer bar and a
"FUSED SO FAR" list; every pick gets an immediate green/red banner spelling
out the real fuse.

## Gates (from competition.yaml / RULES.txt)

- Harness program/v1, Node 22 main.ts at the repo root; copies game/ and
  screenshots/ to /output and writes /output/dossier.json with
  buildDossier from the vendored house library (vendor/makefun-game.ts,
  copied byte-identical from the kit, sha256
  dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129).
- game/: plain files only, ≤993 entries, ≤48 MiB, every path ≤1,000 bytes,
  game/index.html ≤1 MiB. Actual: 11 files+dirs, 31,836 bytes, 0 symlinks,
  index.html 3,913 bytes.
- references: every reference a data: URI or a file inside game/, nothing
  over the network. Actual: no http/https string anywhere in game/; only
  local module imports and one local stylesheet; favicon is a data: URI.
- screenshots/: 3–4 images, each ≤256 KiB, long side ≤1280, short side
  ≥480, PNG or JPEG. Actual: 4 JPEGs, 1280×800, 42,638–84,151 bytes.
- dossier_matches: dossier.json byte-for-byte what buildDossier writes,
  ≤1.5 MiB. Actual: 362,652 bytes; two local main.ts runs produced
  byte-identical dossiers (sha256
  b4b4cffed90b3c63de022198c7550c4cb4dd13d1492ccefbc6f6d2bc4713e391).
- js_parses: every .js/.mjs parses as an ES module (shown, never decisive).
- LICENSE at root is MIT (SPDX line included). README carries the 3
  make.fun badges. Repo created after the competition opened
  (2026-12-02T19:40:12Z); this session started after the opening.
- Deadline: 2026-12-06T20:00:00Z (03:00 WIB Mon 7 Dec 2026). Entry fee: none.

## Test evidence

### Engine self-checks — /tmp/blendlab-test.mjs, Node, no DOM
30 passed, 0 failed, including: deterministic deck/options per seed;
10 unique blends per game; options hold the blend exactly once; first
correct answer at full time scores 175 (100 + 0 streak + 5×15); second
correct scores 185 (streak bonus); wrong answer scores 0, loses a flask,
resets the streak; answers during feedback ignored; 15.1s tick fires a
timeout costing a flask; all-correct game wins 10/10 with score 2200 and
best streak 10; all-wrong game loses at 0 flasks; mixed game wins 9/10;
late correct answer (5s left) scores 125; different seeds give different
decks; fused list gains only correct blends.

### Live interactive test — headless Chromium, real clicks and keys
14 passed, 0 failed: title screen + how-to-play + twist visible; Enter
starts the game; round 1 shown; the timer ticks live; a mouse click on an
option shows the feedback banner naming a fuse; options disable during
feedback; feedback auto-advances to round 2; keyboard pick (key 2) works;
no network requests on load (only 127.0.0.1); zero page errors.

### Screenshots — real renders, headless Chromium 1280×800
4 JPEGs from the deterministic ?shot= scenes (seed 7, real rules played
forward through engine.answer, frozen clock). Re-taken a second time:
byte-identical hashes (deterministic). Each file was viewed and checked:
1-title shows the rules, controls and twist; 2-play shows round 4/10,
score 360, flasks ●●○, 9s timer, SPAM + ROBOT with 4 options;
3-fused shows the correct option lit green, the FUSED! +195 banner and
ANIMATION + ELECTRONIC = ANIMATRONIC; 4-end shows LAB COMPLETE!, NEW BEST,
score 1735, 9/10 correct, best streak ×5.

Two real bugs were found by viewing the first renders and fixed: the
feedback render never filled in the option text, ingredient tiles or HUD
(blank buttons, placeholder SMOKE + FOG, stale ROUND 1/10) — renderFeedback
now fills the whole round itself. The end screen HUD was likewise stale
and now renders from the engine. The first title shot also logged one
favicon 404; a data: favicon was added and the re-take logged no errors.

### Screenshot rubric (judge criteria, scored honestly from the renders)
1. Complete game shown end to end — yes: title/rules, mid-round, feedback,
   end screen, all real renders of the same code.
2. Fun and original wordplay — the fusion twist is original (not a reskin
   of a familiar word game) and every guess gets readable feedback.
3. Feel and polish — clean lab-bench look, readable at a glance, timer,
   streak, fused-so-far list; no motion or sound is visible to the judge
   (judge sees stills only — noted, not claimed).
4. Look and originality — own idea, own words, own art (CSS only, no
   borrowed assets); nothing copied from a commercial game.
5. Structure — 10 source files, one clear job each, named for what they do
   (config, words, random, engine, input, render, shots, main, style,
   index.html); dossier text 32,553 bytes, under the 160 KiB cap.

## What is NOT done (blocked by design, parent handles later)
- No GitHub repo created, no submit command run, no transcripts bundled —
  submission is blocked pending the user's go-ahead.
- No `makefun record` run (program/v1 bounties refuse recording with
  HTTP 400 — proven). No wallet, signing, or credentials touched.
