import { initGame } from "../game/game";
import { startTimer } from "../game/utils/timer";
import { playSong, stopSong } from "../game/sound";

const app = document.getElementById('app') as HTMLDivElement;

const pageHistory: string[] = [];

async function renderPage(pageName: string, addToHistory: boolean = true) {
    app.innerHTML = ''; // Clear the previous content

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
        startGame();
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

async function prepareGame(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('game');
    return tempDiv
}

function startGame() {
    initGame();
    document.addEventListener("click", () => {
        playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 })
    }, { once: true })
}

// Initial load + Global buttons

app.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('back-btn')) {
        // Call a function to navigate back
        goBack();
    }
});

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

renderPage('front-page');
