import { initGame } from "../game/game";
import { startTimer } from "../game/utils/timer";
import { playSong, stopSong } from "../game/sound";

const app = document.getElementById('app') as HTMLDivElement;

async function renderPage(pageName: string) {
    app.innerHTML = ''; // Clear the previous content
    let newPageElement: HTMLDivElement;

    switch (pageName) {
        case 'front-page':
            newPageElement = await createFrontPage();
            break;
        case 'singleplayer-lobby':
            newPageElement = await createSingleplayerLobby();
            break;
        // case 'multiplayer-lobby':
        //     newPageElement = await
        //     //newPageElement = await createMultiplayerBrowser();
        //     //Multiplayer goes to browser which then either creates or joins a session
        //     break;
        case 'game':
            newPageElement = await prepareGame();
            break;
        case 'tutorial':
            newPageElement = await createTutorial();
            break;
        case 'settings':
            newPageElement = await createSettings();
            break;
        default:
            newPageElement = await createFrontPage();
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

async function createFrontPage(): Promise<HTMLDivElement> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

const testButton = tempDiv.querySelector('#test-game-btn') as HTMLButtonElement;
    testButton.addEventListener('click', () => {
        renderPage('game');
    });

    const singleplayerButton = tempDiv.querySelector('#singleplayer-lobby-btn') as HTMLButtonElement;
    singleplayerButton.addEventListener('click', () => {
        renderPage('singleplayer-lobby');
    });

    const multiplayerButton = tempDiv.querySelector('#multiplayer-lobby-btn') as HTMLButtonElement;
    multiplayerButton.addEventListener('click', () => {
        renderPage('multiplayer-lobby');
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
    tempDiv.innerHTML = await fetchHTML('singleplayer-lobby');

    const startButton = tempDiv.querySelector('#start-game-btn') as HTMLButtonElement;
    startButton.addEventListener('click', () => {
        // This button's job is to start the game
        initGame();
    });

    return tempDiv;
}

async function createTutorial(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('tutorial');

    return tempDiv;
}

async function createSettings(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('settings');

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
