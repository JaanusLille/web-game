import { fetchHTML } from "../utils/fetchHTML";
import { renderPage } from "../utils/renderPage";
import { socket } from "../../client/network/socket";
import type { PageSetup } from "../utils/pageSetup";
import { getPlayerName, setPlayerName } from "../utils/nameManager";

let currentName: string = "Player";

export async function createFrontPage(): Promise<PageSetup> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const onNameResponse = (data: {success:boolean, enteredName?: string}) => handleNameResponse(data, tempDiv);
    socket.on("name-validation-response", onNameResponse);

    const cleanup = () => {
        socket.off("name-validation-response", onNameResponse);
    };

    const storedName = getPlayerName();
    if (storedName) {
        currentName = storedName;
        enableInputField(false, tempDiv);
    }

    const nameForm = tempDiv.querySelector('#name-form') as HTMLFormElement;
    nameForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const nameInput = tempDiv.querySelector('#name-input') as HTMLInputElement;
        const enteredName = nameInput.value.trim();
        if (enteredName.length >= 3 || enteredName.length <= 20) {
            socket.emit("name-validation-request", enteredName);
        }
    });

    const nameInput = tempDiv.querySelector('#name-input') as HTMLInputElement;

    const confirmButton = tempDiv.querySelector("#confirm-btn") as HTMLButtonElement;
    confirmButton.addEventListener('click', (event) => {
        event.preventDefault();
        const enteredName = nameInput.value.trim();
        if (enteredName.length >= 3 || enteredName.length <= 20) {
            socket.emit("name-validation-request", enteredName);
        }
    })
    const cancelButton = tempDiv.querySelector("#cancel-btn") as HTMLButtonElement;
    cancelButton.addEventListener('click', () => {
        nameInput.value = ``;
        enableInputField(false, tempDiv);
    })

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


function enableInputField(enable:boolean, tempDiv: HTMLDivElement) {
    if (enable) {
        const nameInput = tempDiv?.querySelector('#name-input') as HTMLInputElement;
        nameInput.value = `${currentName}`;

        const nameForm = tempDiv?.querySelector('#name-form') as HTMLFormElement;
        nameForm.style.display = 'block';

        const playerNameContainer = tempDiv?.querySelector("#player-name-container") as HTMLDivElement;
        playerNameContainer.style.display = 'none';
        
    } else {
        const nameInput = tempDiv?.querySelector('#name-input') as HTMLInputElement;
        nameInput.value = '';

        const nameForm = tempDiv?.querySelector('#name-form') as HTMLFormElement;
        nameForm.style.display = 'none';

        const playerNameContainer = tempDiv?.querySelector("#player-name-container") as HTMLDivElement;
        playerNameContainer.style.display = 'block';

        const playerNameElement = tempDiv?.querySelector("#player-name") as HTMLDivElement;
        playerNameElement.textContent = `You are playing as: ${currentName}`

        const editButton = tempDiv?.querySelector("#edit-name-btn") as HTMLButtonElement;
        editButton.addEventListener('click', () => {
            enableInputField(true, tempDiv);
        })
    }
}

function handleNameResponse(data: {success: boolean, enteredName?: string}, tempDiv: HTMLDivElement) {
    if (!data.success) {
        console.log(`Name is invalid, must be [3 - 20] characters)`)
    } else if (data.success && data.enteredName) {
        currentName = data.enteredName;
        console.log(`Current name is: ${currentName}`)

        setPlayerName(currentName);
        enableInputField(false, tempDiv);
    }
}