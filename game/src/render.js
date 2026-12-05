// Draws every screen of the Blend Lab from the engine state. The page's
// skeleton lives in index.html; this file only fills it in, so what a
// player sees is always exactly what the rules just did.
import { SCREEN_FEEDBACK, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './engine.js';
import { LOW_TIME_SECONDS, ROUNDS_PER_GAME, SECONDS_PER_ROUND } from './config.js';

const $ = (id) => document.getElementById(id);

function flaskRow(flasks, total) {
  let row = '';
  for (let i = 0; i < total; i += 1) row += i < flasks ? '●' : '○';
  return row;
}

/** Show exactly one screen section; the others hide. */
function showScreen(name) {
  for (const section of ['title', 'play', 'over']) {
    $(`screen-${section}`).classList.toggle('hidden', section !== name);
  }
}

/** The header strip: round, score, flasks, streak, best — always from the engine. */
function renderHud(engine) {
  $('hud-round').textContent = `ROUND ${Math.min(engine.round + 1, ROUNDS_PER_GAME)} / ${ROUNDS_PER_GAME}`;
  $('hud-score').textContent = `SCORE ${engine.score}`;
  $('hud-flasks').textContent = `FLASKS ${flaskRow(engine.flasks, 3)}`;
  $('hud-streak').textContent = engine.streak > 1 ? `STREAK ×${engine.streak}` : 'STREAK —';
  $('hud-best').textContent = `BEST ${Math.max(engine.best, engine.score)}`;
}

/** The running list of blends fused so far this game. */
function renderFusedLine(engine) {
  $('fused-line').textContent = engine.fused.length > 0
    ? `FUSED SO FAR: ${engine.fused.join(' · ')}`
    : 'Nothing fused yet — the bench is clean.';
}

function renderTitle(engine) {
  showScreen('title');
  renderHud(engine);
  $('title-best').textContent = engine.best > 0 ? `Best score so far: ${engine.best}` : 'No lab record yet — set the first one.';
}

function renderPlay(engine) {
  showScreen('play');
  renderHud(engine);

  const blend = engine.blend;
  $('word-a').textContent = blend.a;
  $('word-b').textContent = blend.b;
  const pct = Math.max(0, (engine.timeLeft / SECONDS_PER_ROUND) * 100);
  $('timer-fill').style.width = `${pct}%`;
  $('timer-fill').classList.toggle('low', engine.timeLeft <= LOW_TIME_SECONDS);
  $('timer-text').textContent = `${Math.ceil(engine.timeLeft)}s`;

  const options = $('options');
  options.querySelectorAll('button').forEach((button, index) => {
    button.textContent = engine.options[index];
    button.disabled = false;
    button.classList.remove('picked', 'right', 'wrong');
    button.dataset.key = String(index + 1);
  });
  renderFusedLine(engine);
  $('feedback').classList.add('hidden');
  $('feedback').className = 'feedback hidden';
}

function renderFeedback(engine) {
  // Keep the play screen visible underneath: the player sees which option
  // they picked, which one was right, and the fuse spelled out. This render
  // fills in the whole round itself, so it never depends on an earlier
  // play render having run.
  showScreen('play');
  renderHud(engine);
  const blend = engine.blend;
  $('word-a').textContent = blend.a;
  $('word-b').textContent = blend.b;
  const result = engine.lastResult;
  const pct = Math.max(0, (engine.timeLeft / SECONDS_PER_ROUND) * 100);
  $('timer-fill').style.width = `${pct}%`;
  $('timer-fill').classList.toggle('low', engine.timeLeft <= LOW_TIME_SECONDS);
  $('timer-text').textContent = `${Math.ceil(engine.timeLeft)}s`;
  const options = $('options');
  options.querySelectorAll('button').forEach((button, index) => {
    button.textContent = engine.options[index];
    button.disabled = true;
    if (index === engine.correctIndex) button.classList.add('right');
    if (index === result.picked && !result.correct) button.classList.add('wrong');
    if (index === result.picked) button.classList.add('picked');
  });
  renderFusedLine(engine);
  const banner = $('feedback');
  banner.classList.remove('hidden');
  if (result.correct) {
    banner.className = 'feedback good';
    banner.innerHTML = `<strong>FUSED! +${result.points} pts</strong><span>${result.formula} = ${result.blend}</span>`;
  } else if (result.timedOut) {
    banner.className = 'feedback late';
    banner.innerHTML = `<strong>TIME RAN OUT!</strong><span>The real fuse was ${result.formula} = ${result.blend}</span>`;
  } else {
    banner.className = 'feedback bad';
    banner.innerHTML = `<strong>THAT WELD BROKE.</strong><span>The real fuse was ${result.formula} = ${result.blend}</span>`;
  }
}

function renderOver(engine) {
  showScreen('over');
  renderHud(engine);
  $('over-title').textContent = engine.won ? 'LAB COMPLETE!' : 'THE LAB CLOSES…';
  $('over-sub').textContent = engine.won
    ? `You fused ${engine.correctCount} of ${ROUNDS_PER_GAME} blends and kept a flask standing.`
    : `You fused ${engine.correctCount} of ${ROUNDS_PER_GAME} blends before the flasks ran dry.`;
  $('over-score').textContent = `${engine.score}`;
  $('over-stats').textContent =
    `Correct ${engine.correctCount}/${ROUNDS_PER_GAME} · Best streak ×${engine.bestStreak} · Best score ${engine.best}`;
  $('over-newbest').classList.toggle('hidden', !engine.newBest);
}

/** Redraw the whole page from the engine. Called after every state change. */
export function render(engine) {
  if (engine.screen === SCREEN_TITLE) renderTitle(engine);
  else if (engine.screen === SCREEN_PLAY) renderPlay(engine);
  else if (engine.screen === SCREEN_FEEDBACK) renderFeedback(engine);
  else if (engine.screen === SCREEN_OVER) renderOver(engine);
}
