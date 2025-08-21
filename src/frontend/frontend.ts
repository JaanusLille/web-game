import type { menuPlayerEntity } from "../utils/menuPlayerEntity";
import type { roomEntity } from "../utils/roomEntity";
import type { serverEntity } from "../utils/serverEntity";
import { startGame } from "./client/game/state/startGame";


const app = document.getElementById('app') as HTMLDivElement;

const pageHistory: string[] = [];

let activeSessions: serverEntity;
let gameRooms: Record<string, roomEntity>
let preparedPlayers: Record<number, menuPlayerEntity> = {};

async function renderPage(pageName: string, addToHistory: boolean = true) {
    app.innerHTML = '';

    //Check if the requested page is already written in history, if it isn't, record it
    if (addToHistory && pageHistory[pageHistory.length - 1] !== pageName) {
        pageHistory.push(pageName);
    }

    let newPageElement: HTMLDivElement;

    switch (pageName) {
        case 'front-page':
            newPageElement = await createFrontPage();
            break;
        case 'singleplayer-lobby':
            newPageElement = await createSingleplayerLobby();
            break;
        case 'session-browser':
            newPageElement = await createSessionBrowser()
            break;
        case 'multiplayer-lobby':
            newPageElement = await createMultiplayerLobby()
            break;
        case 'game':
            newPageElement = await prepareGameHTML();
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
        loadGame();
    }
}

async function fetchHTML(componentName: string) {
  let response: Response = await fetch(`/src/frontend/components/${componentName}.html`);
  let responseText: string = await response.text();

  return responseText
}

function goBack() {
    if (pageHistory.length > 1) {
        pageHistory.pop();

        const previousPage = pageHistory[pageHistory.length-1];
        renderPage(previousPage, false);
    } else {
        renderPage('front-page', false);
    }
}
async function createFrontPage(): Promise<HTMLDivElement> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const testButton = tempDiv.querySelector('.test-game-btn') as HTMLButtonElement;
    testButton.addEventListener('click', async  () => {
        await renderPage('game');
        loadGame();
    });

    const singleplayerButton = tempDiv.querySelector('.singleplayer-lobby-btn') as HTMLButtonElement;
    singleplayerButton.addEventListener('click', () => {
        renderPage('singleplayer-lobby');
    });

    const multiplayerButton = tempDiv.querySelector('.multiplayer-lobby-btn') as HTMLButtonElement;
    multiplayerButton.addEventListener('click', () => {
        renderPage('session-browser');
    });

    const tutorialButton = tempDiv.querySelector('.tutorial-btn') as HTMLButtonElement;
    tutorialButton.addEventListener('click', () => {
        renderPage('tutorial');
    });

    return tempDiv
}

async function createSingleplayerLobby(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');

    return tempDiv;
}

async function createMultiplayerLobby(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');

    return tempDiv;
}

async function createSessionBrowser(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('session-browser');
    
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

async function prepareGameHTML(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('game');

    return tempDiv;
}

async function loadGame() {
    startGame();
}

function pauseGame() {
    console.log("Game is now paused.");
}

function resumeGame() {
    console.log("Game is now resumed.");
}

function quitGame() {
    console.log("Player quit the game")
}

// Initial load + Global buttons

app.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('back-btn')) {
        // Call a function to navigate back
        goBack();
    }
});
// This will probably be have to be made local to avoid rendering in-game or otherwise another settings btn would need to be made
app.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('settings-btn')) {
        renderPage('settings')
    }
});
// It is probably best not to have a global game start, since we will be adding modifiers and other constraints
app.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('start-btn')) {
        await renderPage('game');
        startGame();
    }
});

document.addEventListener('keydown', (event) => {
    const pauseModal = document.getElementById('pause-modal');
    const winscreenModal = document.getElementById('winscreen-modal');

    if (event.key === 'Escape' && pauseModal) {
        event.preventDefault();
        event.stopPropagation();

        pauseModal.classList.toggle('hidden');
        if (pauseModal.classList.contains('hidden')) {
            resumeGame();
        } else {
            pauseGame();
        }
    }

    // if (event.ctrlKey && winscreenModal) {
    //     event.preventDefault();
    //     event.stopPropagation();

    //     winscreenModal.classList.toggle('hidden');
    //     if (winscreenModal.classList.contains('hidden')) {
    //         resumeGame();
    //     } else {
    //         pauseGame();
    //     }
    // }
});

renderPage('front-page');
