import { initGame } from "./game";
import { startTimer } from "./utils/timer";

window.addEventListener('DOMContentLoaded', () => {
  initGame();
  startTimer()
});