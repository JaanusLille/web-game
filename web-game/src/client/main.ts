import { initGame } from "./game";
import { startTimer } from "./utils/timer";
import { playSong, stopSong } from "./sound";

window.addEventListener('DOMContentLoaded', () => {
  initGame();
  startTimer()
  document.addEventListener("click", () => {
    playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 })
}, { once: true })
});