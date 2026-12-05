// Boot for the Blend Lab: one engine, one renderer, one input wiring, and
// a clock that ticks the round timer. A ?shot= URL stages a deterministic
// screenshot scene instead of the title screen and sets window.__shotReady
// once the frame is drawn, which is what the screenshot tool waits for.
import { BlendLab, SCREEN_FEEDBACK } from './engine.js';
import { attachInput } from './input.js';
import { clockSeed } from './random.js';
import { render } from './render.js';
import { stageShot } from './shots.js';

const engine = new BlendLab();
let feedbackTimer = null;
let lastTick = performance.now();

function clearFeedbackTimer() {
  if (feedbackTimer !== null) {
    clearTimeout(feedbackTimer);
    feedbackTimer = null;
  }
}

function onStart() {
  clearFeedbackTimer();
  engine.newGame(clockSeed());
  render(engine);
}

function onPick(index) {
  const result = engine.answer(index);
  if (result === null) return;
  render(engine);
  clearFeedbackTimer();
  feedbackTimer = setTimeout(() => {
    feedbackTimer = null;
    engine.advance();
    render(engine);
  }, engine.feedbackMs);
}

attachInput(engine, { onStart, onPick });

function tick(now) {
  const dt = Math.min(0.25, (now - lastTick) / 1000);
  lastTick = now;
  if (engine.tick(dt) === 'timeout') {
    render(engine);
    clearFeedbackTimer();
    feedbackTimer = setTimeout(() => {
      feedbackTimer = null;
      engine.advance();
      render(engine);
    }, engine.feedbackMs);
  } else if (engine.screen === 'play') {
    render(engine);
  }
  requestAnimationFrame(tick);
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) {
  const seed = Number.parseInt(params.get('seed') || '7', 10) || 7;
  stageShot(shot, engine, seed);
  render(engine);
  window.__shotReady = true;
} else {
  render(engine);
  requestAnimationFrame(tick);
}
