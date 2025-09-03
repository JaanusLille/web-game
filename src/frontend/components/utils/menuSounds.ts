import { appState } from "../listeners/stateManager";

export function playSound(audioFilePath: string, volume: number = 1.0): void {
  try {
    const audio = new Audio(audioFilePath);
    const finalVolume = appState.soundVolume * volume;
    audio.volume = Math.min(1.0, Math.max(0.0, finalVolume));
    audio.play().catch(e => console.error("Error playing sound:", e));
  } catch (e) {
    console.error("Failed to create Audio object:", e);
  }
}

export const SOUND_PATHS = {
  menuClick: 'src/assets/sounds/mixkit-stapling-paper-2995.wav',
  startGame: `src/assets/sounds/yooooooooooooooooooooooooo_4.mp3`,
  defaultMusic: `src/assets/sounds/Asian Drums.mp3`
  // You can add more sounds here for other events
  // gameStart: '../assets/sounds/game-start.mp3',
};