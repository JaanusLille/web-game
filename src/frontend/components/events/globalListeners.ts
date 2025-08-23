import { socket } from "../../client/network/socket";
import { renderPage } from "../../frontend";
import { goBack } from "../utils/pageHistory";

// Initial load + Global buttons
export function initGlobalListeners() {
    console.log("Initializing global listeners...")
    const app = document.getElementById('app') as HTMLDivElement;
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

    app.addEventListener('click', async (event) => {
        const target = event.target as HTMLElement;
        if (target.classList.contains('start-btn')) {
            await renderPage('game');
            //startGame();
        }
    });

    
    socket.on("join-room-response", (roomId: string) => {
        renderPage("multiplayer-lobby", true, roomId)
    })

    document.addEventListener('keydown', (event) => {
        const pauseModal = document.getElementById('pause-modal');
        const winscreenModal = document.getElementById('winscreen-modal');

        if (event.key === 'Escape' && pauseModal) {
            event.preventDefault();
            event.stopPropagation();

            pauseModal.classList.toggle('hidden');
            if (pauseModal.classList.contains('hidden')) {
                console.log("Resume game")
            } else {
                console.log("Pause game")
            }
        }

        // if (event.ctrlKey && winscreenModal) {
        //     event.preventDefault();
        //     event.stopPropagation();

        //     winscreenModal.classList.toggle('hidden');
        //     if (winscreenModal.classList.contains('hidden')) {
        //         console.log("Resume game")
        //     } else {
        //         console.log("Pause game")
        //     }
        // }
    });
}