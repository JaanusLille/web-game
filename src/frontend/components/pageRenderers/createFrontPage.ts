import { fetchHTML } from "../utils/fetchHTML";
import { renderPage } from "../../frontend";


export async function createFrontPage(): Promise<HTMLDivElement> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const testButton = tempDiv.querySelector('.test-game-btn') as HTMLButtonElement;
    testButton.addEventListener('click', async  () => {
        await renderPage('game', true);
        console.log("Test button pressed, disabled for the time being")
    });

    const singleplayerButton = tempDiv.querySelector('.singleplayer-lobby-btn') as HTMLButtonElement;
    singleplayerButton.addEventListener('click', () => {
        renderPage('singleplayer-lobby', true);
    });

    const multiplayerButton = tempDiv.querySelector('.multiplayer-lobby-btn') as HTMLButtonElement;
    multiplayerButton.addEventListener('click', () => {
        renderPage('session-browser', true);
    });

    const settingsButton = tempDiv.querySelector('.settings-btn') as HTMLButtonElement;
    settingsButton.addEventListener('click', () => {
        renderPage('settings', true);
    });

    const tutorialButton = tempDiv.querySelector('.tutorial-btn') as HTMLButtonElement;
    tutorialButton.addEventListener('click', () => {
        renderPage('tutorial', true);
    });

    return tempDiv
}