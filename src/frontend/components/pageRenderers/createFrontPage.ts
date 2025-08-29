import { fetchHTML } from "../utils/fetchHTML";
import { renderPage } from "../utils/renderPage";
import { socket } from "../../client/network/socket";
import type { PageSetup } from "../utils/pageSetup";
import { subscribe, appState } from "../events/stateManager";

export async function createFrontPage(): Promise<PageSetup> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const playerNameContainer = tempDiv.querySelector("#player-name-container") as HTMLDivElement;
    const playerNameElement = tempDiv.querySelector("#player-name") as HTMLDivElement;

    const unsubscribe = subscribe(state => {
            if (state.currentPage === 'front-page') {
            if (state.currentUsername) {
                // If a username exists, show the name and hide the input field
                nameForm.style.display = 'none';
                playerNameContainer.style.display = 'block';
                playerNameElement.textContent = `You are playing as: ${state.currentUsername}`;
            } else {
                // If no username exists, show the input field and hide the name
                nameForm.style.display = 'block';
                playerNameContainer.style.display = 'none';
            }
        }
    });
    const nameInput = tempDiv.querySelector('#name-input') as HTMLInputElement;
    const nameForm = tempDiv.querySelector('#name-form') as HTMLFormElement;
    function onFormSubmit(event: Event) {
        event.preventDefault();
        const enteredName = nameInput.value.trim();
        if (enteredName.length >= 3 || enteredName.length <= 20) {
            socket.emit("name-validation-request", enteredName);
        }
    }

    const confirmButton = tempDiv.querySelector("#confirm-btn") as HTMLButtonElement;
    function onConfirm(event: MouseEvent) {
        event.preventDefault();
        const enteredName = nameInput.value.trim();
        if (enteredName.length >= 3 || enteredName.length <= 20) {
            socket.emit("name-validation-request", enteredName);
        }
    }

    const cancelButton = tempDiv.querySelector("#cancel-btn") as HTMLButtonElement;
    function onCancel() {
        nameInput.value = appState.currentUsername || '';
        nameForm.style.display = 'block';
        playerNameContainer.style.display = 'none';
    }

    
    const editButton = tempDiv?.querySelector("#edit-name-btn") as HTMLButtonElement;
    function onEdit() {
        nameInput.value = appState.currentUsername || '';
        nameForm.style.display = 'block';
        playerNameContainer.style.display = 'none';
    }

    const testButton = tempDiv.querySelector('.test-game-btn') as HTMLButtonElement;
    async function onTest() {
        await renderPage('game', true);
        console.log("Test button pressed, disabled for the time being")
    }

    const singleplayerButton = tempDiv.querySelector('.singleplayer-lobby-btn') as HTMLButtonElement;
    function onSinglePlayer() {
        renderPage('singleplayer-lobby', true);
    }

    const multiplayerButton = tempDiv.querySelector('.multiplayer-lobby-btn') as HTMLButtonElement;
    function onMultiPlayer() {
        renderPage('session-browser', true);
    }

    const settingsButton = tempDiv.querySelector('.settings-btn') as HTMLButtonElement;
    function onSettings() {
        renderPage('settings', true);
    }

    const tutorialButton = tempDiv.querySelector('.tutorial-btn') as HTMLButtonElement;
    function onTutorial() {
        renderPage('tutorial', true);
    }
    nameForm.addEventListener('submit', onFormSubmit);
    confirmButton.addEventListener('click', onConfirm);
    cancelButton.addEventListener('click', onCancel)
    editButton.addEventListener('click', onEdit);
    testButton.addEventListener('click', onTest )
    singleplayerButton.addEventListener('click', onSinglePlayer)
    multiplayerButton.addEventListener('click', onMultiPlayer);
    settingsButton.addEventListener('click', onSettings);
    tutorialButton.addEventListener('click', onTutorial);


    const cleanup = () => {
        unsubscribe();

        nameForm.removeEventListener('submit', onFormSubmit);
        confirmButton.removeEventListener('click', onConfirm);
        cancelButton.removeEventListener('click', onCancel)
        editButton.removeEventListener('click', onEdit);
        testButton.removeEventListener('click', onTest )
        singleplayerButton.removeEventListener('click', onSinglePlayer)
        multiplayerButton.removeEventListener('click', onMultiPlayer);
        settingsButton.removeEventListener('click', onSettings);
        tutorialButton.removeEventListener('click', onTutorial);
    };

    return { element: tempDiv, cleanup }
}
