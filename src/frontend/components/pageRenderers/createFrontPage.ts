import { fetchHTML } from "../utils/fetchHTML";
import { renderPage } from "../../frontend";
import { socket } from "../../client/network/socket";
import type { PageSetup } from "../utils/pageSetup";

let currentName: string;

function handleNameResponse(data: {success: boolean, enteredName?: string}) {
    if (!data.success) {
        console.log(`Name is too short (less than 3 characters)`)
    } else if (data.success && data.enteredName) {
        currentName = data.enteredName;
        console.log(`Current name is: ${currentName}`)
        const nameInput = document?.querySelector('#name-input') as HTMLInputElement;
        nameInput.value = '';
    }
}


export async function createFrontPage(): Promise<PageSetup> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const onNameResponse = (data: {success:boolean, enteredName?: string}) => handleNameResponse(data);

    socket.on("name-validation-response", onNameResponse);

    const cleanup = () => {
        socket.off("name-validation-response", onNameResponse);
    };

    const nameForm = tempDiv.querySelector('#name-form') as HTMLFormElement;
    nameForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameInput = tempDiv.querySelector('#name-input') as HTMLInputElement;
        const enteredName = nameInput.value.trim();
        socket.emit("name-validation-request", enteredName);
    });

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

    return { element: tempDiv, cleanup }
}