import { startGame } from "../frontend/client/game/game";
import { createFrontPage } from "../frontend/components/pageRenderers/createFrontPage";
import { prepareGameHTML } from "../frontend/components/pageRenderers/createGameHTML";
import { createMultiplayerLobby } from "../frontend/components/pageRenderers/createMultiplayerLobby";
import { createSessionBrowser } from "../frontend/components/pageRenderers/createSessionBrowser";
import { createSettings } from "../frontend/components/pageRenderers/createSettings";
import { createSingleplayerLobby } from "../frontend/components/pageRenderers/createSingleplayerLobby";
import { createTutorial } from "../frontend/components/pageRenderers/createTutorial";
import { pageHistory } from "../frontend/components/utils/pageHistory";
import type { PageSetup } from "../frontend/components/utils/pageSetup";

let currentPageCleanup: (() => void) | null = null;
const app = document.getElementById('app') as HTMLDivElement;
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
        await startGame();
    }
    console.log("Page history: " + pageHistory)
}