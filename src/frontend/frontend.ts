import { connectSocket, socket } from "./client/network/socket";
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

const app = document.getElementById('app') as HTMLDivElement;

connectSocket()

export async function renderPage(pageName: string, addToHistory: boolean = true, roomId?: string) {

    socket.off()
    
    app.innerHTML = '';

    //Check if the requested page is already written in history, if it isn't, record it
    if (addToHistory && pageHistory[pageHistory.length - 1] !== pageName) {
        pageHistory.push(pageName);
    }

    let newPageElement: HTMLDivElement;

    app.innerHTML = '<h1>Loading...</h1>';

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
            if (!roomId) {
                throw new Error("Cannot render multiplayer lobby without a roomId.");
            }
            newPageElement = await createMultiplayerLobby(roomId);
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

    if (newPageElement) {
        app.innerHTML = '';
        app.appendChild(newPageElement);
    }
    
    if (pageName === 'game') {
        console.log("Page game called")
    }
}

initGlobalListeners();
initModalListeners();
renderPage('front-page');
