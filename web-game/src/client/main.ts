import { initGame } from "./game";
import { startTimer } from "./utils/timer";
import { playSong, stopSong } from "./sound";

window.addEventListener('DOMContentLoaded', () => {
  initGame();
  startTimer()
  playSong("/src/assets/sounds/Asian Drums.mp3")

});