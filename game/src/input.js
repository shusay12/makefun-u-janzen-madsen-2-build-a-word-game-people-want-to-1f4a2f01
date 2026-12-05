// Keyboard and mouse controls for the Blend Lab. Every control goes through
// the same two callbacks main.js owns — `onStart` and `onPick` — so a click
// and a keypress can never disagree about what a move means.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './engine.js';

export function attachInput(engine, callbacks) {
  const { onStart, onPick } = callbacks;

  document.getElementById('start-btn').addEventListener('click', onStart);
  document.getElementById('again-btn').addEventListener('click', onStart);

  document.querySelectorAll('#options button').forEach((button, index) => {
    button.addEventListener('click', () => {
      if (engine.screen === SCREEN_PLAY) onPick(index);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (engine.screen === SCREEN_TITLE || engine.screen === SCREEN_OVER) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        onStart();
      }
      return;
    }
    if (engine.screen !== SCREEN_PLAY) return;
    const digit = Number.parseInt(event.key, 10);
    if (digit >= 1 && digit <= 4) onPick(digit - 1);
  });
}
