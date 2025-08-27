import { connectSocket } from "./client/network/socket";
import { createFrontPage } from "./components/pageRenderers/createFrontPage";
import { createMultiplayerLobby } from "./components/pageRenderers/createMultiplayerLobby";
import { createSessionBrowser } from "./components/pageRenderers/createSessionBrowser";
import { createSettings } from "./components/pageRenderers/createSettings";
import { createSingleplayerLobby } from "./components/pageRenderers/createSingleplayerLobby";
import { createTutorial } from "./components/pageRenderers/createTutorial";
import { pageHistory } from "./components/utils/pageHistory";
import { prepareGameHTML } from "./components/pageRenderers/createGameHTML";
import { initModalListeners } from "./components/utils/screenModals";
import { initGlobalListeners } from "./components/events/globalListeners";
import type { PageSetup } from "./components/utils/pageSetup";
import { startGame } from "./client/game/game";

const app = document.getElementById('app') as HTMLDivElement;

connectSocket()

let currentPageCleanup: (() => void) | null = null;

export async function renderPage(pageName: string, addToHistory: boolean = true, roomId?: string, playerName?: string) {
    
    app.innerHTML = '';

    if (currentPageCleanup) {
        currentPageCleanup();
    }
    

    //Check if the requested page is already written in history, if it isn't, record it
    if (addToHistory && pageHistory[pageHistory.length - 1] !== pageName) {
        pageHistory.push(pageName);
    }

    let newPageElement: HTMLDivElement;
    let newPageCleanup: (() => void) | null = null;
    let pageSetup: PageSetup;

    app.innerHTML = '<h1>Loading...</h1>';

    switch (pageName) {
        case 'front-page':
            pageSetup = await createFrontPage();
            newPageElement = pageSetup.element;
            newPageCleanup = pageSetup.cleanup;
            break;
        case 'singleplayer-lobby':
            newPageElement = await createSingleplayerLobby();
            break;
        case 'session-browser':
            pageSetup = await createSessionBrowser();
            newPageElement = pageSetup.element;
            newPageCleanup = pageSetup.cleanup;
            break;
        case 'multiplayer-lobby':
            if (!roomId) {
                throw new Error("Cannot render multiplayer lobby without a roomId.");
            }
            pageSetup = await createMultiplayerLobby(roomId);
            newPageElement = pageSetup.element;
            newPageCleanup = pageSetup.cleanup;
            break;
        case 'game':
            newPageElement = await prepareGameHTML();
            newPageCleanup = null;
            break;
        case 'tutorial':
            newPageElement = await createTutorial();
            break;
        case 'settings':
            newPageElement = await createSettings();
            break;
        default:
            pageSetup = await createFrontPage();
            newPageElement = pageSetup.element;
            newPageCleanup = pageSetup.cleanup;
    }

    if (newPageElement) {
        app.innerHTML = '';
        app.appendChild(newPageElement);
        currentPageCleanup = newPageCleanup;
    }
    
    if (pageName === 'game') {
        console.log("Page game called")
        startGame();
    }
    console.log("Page history: " + pageHistory)
}

initGlobalListeners();
initModalListeners();
renderPage('front-page', true);
