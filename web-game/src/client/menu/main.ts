import { initGame } from "../game/game";
import { startTimer } from "../game/utils/timer";
import { playSong, stopSong } from "../game/sound";

const app = document.getElementById('app') as HTMLDivElement;

async function loadPage(pageName: string) {
  let response: Response = await fetch(`/src/client/menu/${pageName}.html`);
  let responseText: string = await response.text();

  app.innerHTML = responseText;
  attachEventListeners(pageName);
}

function attachEventListeners(pageName: string) {
    switch (pageName) {
        case 'front-page-menu':
            const singleplayerButton = document.getElementById('singleplayer-lobby-btn') as HTMLButtonElement;
            singleplayerButton.addEventListener('click', () => {
                loadPage('singleplayer-lobby');
            });

            const multiplayerButton = document.getElementById('multiplayer-lobby-btn') as HTMLButtonElement;
            multiplayerButton.addEventListener('click', () => {
                loadPage('game-page');
            });

            const settingsButton = document.getElementById('settings-btn') as HTMLButtonElement;
            settingsButton.addEventListener('click', () => {
                loadPage('settings');
            });

            const tutorialButton = document.getElementById('tutorial-btn') as HTMLButtonElement;
            tutorialButton.addEventListener('click', () => {
                loadPage('tutorial');
            });
            break;
        case 'singleplayer-lobby':
            const startButton = document.getElementById('start-solo-game-btn') as HTMLButtonElement;
            startButton.addEventListener('click', () => {
                initGame();
            });
            break;
        case 'game-page':
          initGame();
          startTimer()
          document.addEventListener("click", () => {
            playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 })
          }, { once: true })
    }
}

loadPage('front-page-menu');