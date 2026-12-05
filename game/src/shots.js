// The screenshot scenes behind ?shot=title|play|fused|end&seed=N. Each one
// plays the real rules forward from a fresh game — real picks through
// engine.answer, real scoring, real feedback — so a frame is what a short
// game really looks like, and the same seed always gives the same frame.
// The clock is frozen while a scene is staged, so the timer bar never
// moves between staging and the shutter.
import { SCREEN_OVER, SCREEN_PLAY } from './engine.js';

/** The autopilot's picks for a scene: 'right' fuses correctly, 'wrong' breaks a flask. */
function playPicks(engine, picks) {
  for (const pick of picks) {
    if (engine.screen !== SCREEN_PLAY) break;
    if (pick === 'right') engine.answer(engine.correctIndex);
    else {
      const wrong = (engine.correctIndex + 1) % engine.options.length;
      engine.answer(wrong);
    }
    if (engine.screen === 'feedback') engine.advance();
  }
}

/**
 * Set the engine to the named scene and freeze its clock. Returns the
 * screen the page should show. Unknown names stage the title screen.
 */
export function stageShot(name, engine, seed) {
  engine.frozen = true;
  if (name === 'play') {
    engine.newGame(seed);
    // Round 4, mid-game: two fuses banked, one flask already broken, so the
    // HUD shows score, streak and loss at once, with time still on the clock.
    playPicks(engine, ['right', 'right', 'wrong']);
    engine.timeLeft = 9;
    return SCREEN_PLAY;
  }
  if (name === 'fused') {
    engine.newGame(seed);
    playPicks(engine, ['right', 'right']);
    // Answer round 3 correctly and hold the feedback beat: the green
    // banner, the right option lit, the fuse spelled out.
    engine.answer(engine.correctIndex);
    engine.timeLeft = 11;
    return 'feedback';
  }
  if (name === 'end') {
    engine.newGame(seed);
    // A full winning game: nine correct fuses, one broken flask on round 6,
    // so the end screen shows a real score, a real streak and a kept flask.
    playPicks(engine, ['right', 'right', 'right', 'right', 'right', 'wrong', 'right', 'right', 'right', 'right']);
    if (engine.screen !== SCREEN_OVER) engine.advance();
    return SCREEN_OVER;
  }
  engine.screen = 'title';
  return 'title';
}
