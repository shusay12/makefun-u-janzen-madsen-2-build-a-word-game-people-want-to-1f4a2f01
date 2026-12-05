// The Blend Lab's state machine: title, one round at a time, a feedback
// beat after every pick, then the end screen. It knows nothing about the
// DOM — render.js draws whatever state this holds — so the same rules run
// for a player, for a test and for the screenshot scenes.
import {
  FEEDBACK_MS,
  FLASKS_PER_GAME,
  OPTIONS_PER_ROUND,
  POINTS_PER_FUSE,
  POINTS_PER_SECOND_LEFT,
  POINTS_PER_STREAK_STEP,
  ROUNDS_PER_GAME,
  SECONDS_PER_ROUND,
} from './config.js';
import { makeRandom } from './random.js';
import { BLENDS } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_FEEDBACK = 'feedback';
export const SCREEN_OVER = 'over';

/** Read the session best score without ever throwing (private mode, file://, Node tests). */
function loadBest() {
  try {
    if (typeof window === 'undefined') return 0;
    return Number(window.localStorage.getItem('blendlab-best') || 0) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('blendlab-best', String(score));
  } catch {
    // A best score is a nicety, never a reason to break the game.
  }
}

export class BlendLab {
  constructor() {
    this.screen = SCREEN_TITLE;
    this.seed = 0;
    this.deck = [];
    this.round = 0;
    this.options = [];
    this.correctIndex = -1;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.flasks = FLASKS_PER_GAME;
    this.timeLeft = SECONDS_PER_ROUND;
    this.correctCount = 0;
    this.lastResult = null;
    this.won = false;
    this.newBest = false;
    this.fused = [];
    this.best = loadBest();
    /** When true the clock never ticks: the screenshot scenes set this. */
    this.frozen = false;
  }

  get blend() {
    return this.deck[this.round];
  }

  /** Start a fresh game from a seed: deal 10 blends, open round 1. */
  newGame(seed) {
    this.seed = seed >>> 0;
    const random = makeRandom(this.seed);
    this.deck = random.shuffle(BLENDS).slice(0, ROUNDS_PER_GAME);
    this.round = 0;
    this.score = 0;
    this.streak = 0;
    this.bestStreak = 0;
    this.flasks = FLASKS_PER_GAME;
    this.correctCount = 0;
    this.lastResult = null;
    this.won = false;
    this.newBest = false;
    this.fused = [];
    this.dealRound(random);
    this.screen = SCREEN_PLAY;
  }

  /** Lay out the current round's four options, the real blend among them. */
  dealRound(random) {
    const blend = this.blend;
    const choices = [blend.blend, ...blend.wrong];
    this.options = random.shuffle(choices);
    this.correctIndex = this.options.indexOf(blend.blend);
    this.timeLeft = SECONDS_PER_ROUND;
  }

  /** The clock's tick; returns 'timeout' when a round runs out. */
  tick(dtSeconds) {
    if (this.screen !== SCREEN_PLAY || this.frozen) return null;
    this.timeLeft -= dtSeconds;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.resolvePick(-1, true);
      return 'timeout';
    }
    return null;
  }

  /** Pick option `index` (0-3), or -1 for a timeout. Returns the result. */
  answer(index) {
    if (this.screen !== SCREEN_PLAY) return null;
    return this.resolvePick(index, false);
  }

  resolvePick(index, timedOut) {
    const correct = index === this.correctIndex;
    let points = 0;
    if (correct) {
      this.streak += 1;
      this.bestStreak = Math.max(this.bestStreak, this.streak);
      points =
        POINTS_PER_FUSE +
        POINTS_PER_STREAK_STEP * (this.streak - 1) +
        POINTS_PER_SECOND_LEFT * Math.ceil(this.timeLeft);
      this.score += points;
      this.correctCount += 1;
      this.fused.push(this.blend.blend);
    } else {
      this.streak = 0;
      this.flasks -= 1;
    }
    this.lastResult = {
      picked: index,
      timedOut,
      correct,
      points,
      blend: this.blend.blend,
      formula: `${this.blend.a} + ${this.blend.b}`,
    };
    this.screen = SCREEN_FEEDBACK;
    return this.lastResult;
  }

  /** Move on from the feedback beat: next round, or the end screen. */
  advance() {
    if (this.screen !== SCREEN_FEEDBACK) return;
    if (this.flasks <= 0) {
      this.finish(false);
      return;
    }
    if (this.round >= ROUNDS_PER_GAME - 1) {
      this.finish(true);
      return;
    }
    this.round += 1;
    this.dealRound(makeRandom((this.seed + this.round * 7919) >>> 0));
    this.screen = SCREEN_PLAY;
  }

  finish(won) {
    this.won = won;
    this.screen = SCREEN_OVER;
    this.newBest = this.score > this.best && this.score > 0;
    if (this.newBest) {
      this.best = this.score;
      saveBest(this.score);
    }
  }

  /** How long the feedback beat shows before the game moves on. */
  get feedbackMs() {
    return FEEDBACK_MS;
  }

  get optionsCount() {
    return OPTIONS_PER_ROUND;
  }
}
