import { initGame } from "../game/game";
import { startTimer } from "../game/utils/timer";
import { playSong, stopSong } from "../game/sound";

const app = document.getElementById('app') as HTMLDivElement;

async function renderPage(pageName: string) {
    app.innerHTML = ''; // Clear the previous content
    let newPageElement: HTMLDivElement;

    switch (pageName) {
        case 'front-page-menu':
            newPageElement = await createFrontPageMenu();
            break;
        case 'singleplayer-lobby':
            newPageElement = await createSingleplayerLobby();
            break;
        case 'game':
            newPageElement = await prepareGame();
            break;
        default:
            newPageElement = await createFrontPageMenu();
    }

    app.appendChild(newPageElement);
    if (pageName === 'game') {
        startGame();
    }
}

async function fetchHTML(componentName: string) {
  let response: Response = await fetch(`/src/client/menu/components/${componentName}.html`);
  let responseText: string = await response.text();

  return responseText
}

async function createFrontPageMenu(): Promise<HTMLDivElement> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const singleplayerButton = tempDiv.querySelector('#singleplayer-lobby-btn') as HTMLButtonElement;
    singleplayerButton.addEventListener('click', () => {
        renderPage('singleplayer-lobby');
    });

    const multiplayerButton = tempDiv.querySelector('#multiplayer-lobby-btn') as HTMLButtonElement;
    multiplayerButton.addEventListener('click', () => {
        renderPage('game');
    });

    const settingsButton = tempDiv.querySelector('#settings-btn') as HTMLButtonElement;
    settingsButton.addEventListener('click', () => {
        renderPage('settings');
    });

    const tutorialButton = tempDiv.querySelector('#tutorial-btn') as HTMLButtonElement;
    tutorialButton.addEventListener('click', () => {
        renderPage('tutorial');
    });

    return tempDiv
}

async function createSingleplayerLobby(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('single-player-lobby');

    const startButton = tempDiv.querySelector('#start-solo-game-btn') as HTMLButtonElement;
    startButton.addEventListener('click', () => {
        // This button's job is to start the game
        initGame();
    });

    return tempDiv;
}

async function prepareGame(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('game');

    return tempDiv
}

function startGame() {
    initGame();
    startTimer()
    document.addEventListener("click", () => {
        playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 })
    }, { once: true })
}

// Initial load
renderPage('front-page');
