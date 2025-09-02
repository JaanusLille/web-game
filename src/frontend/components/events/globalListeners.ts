import type { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { goBack } from "../utils/pageHistory";
import { renderPage } from "../utils/renderPage";
import { appState, updateState } from "./stateManager";

export function initGlobalListeners() {

    const app = document.getElementById('app');

    app?.addEventListener('click', (event) => {
        const target = event.target as HTMLElement;

        if (target.classList.contains('back-btn')) {
            goBack();
        }
        
    });

    //////////////////////////////////// Frontpage
    socket.on("player-connected", (defaultName: string) => {
        updateState({currentUsername: defaultName});
    })

    socket.on("name-validation-and-join-response", ({ success,  enteredName = 'Player', roomId = null }) => {
        if (!success) {
            console.log(`Name is already taken.`)
            if (appState.currentPage === "session-browser") {
                const errorBox = document.getElementById("error-modal");
                errorBox?.classList.remove("hidden");
            }
        } else if (success && enteredName && roomId) {
            renderPage('multiplayer-lobby', false, roomId);
            updateState({ currentRoom: roomId });
        }
    });
    //////////////////////////////////// Browser

    socket.on("sessions-list-update", (gameRoomsRecord: Record<string, RoomEntity>) => {
        // Convert the received plain object back into a Map

        //Since websockets do not have "Map" type data structure,
        //it gets converted into a plain Java object (during JSON serialization).
        //This means we have to rebuild the map to get all the nice features it has, or adapt to the plain object.

        const gameRoomsMap = new Map(Object.entries(gameRoomsRecord));
        
        // Update the appState with the new Map
        updateState({ gameRooms: gameRoomsMap });
    });

    socket.on("current-room-data-response",  (gameRoomsRecord: Record<string, RoomEntity>) => {
        const gameRoomsMap = new Map(Object.entries(gameRoomsRecord));
        updateState({ gameRooms: gameRoomsMap });
    });

    socket.on("create-room-response", ( createdRoom: RoomEntity) => {
        renderPage('multiplayer-lobby', false, createdRoom.id);
        updateState({ currentRoom: createdRoom  });
    });

    //////////////////////////////////// Lobby

    socket.on('room-update', updatedRoom => {
        console.log('Room data received, updating state.');
        const currentRooms = appState.gameRooms;
        const updatedGameRooms = new Map(currentRooms);
        updatedGameRooms.set(updatedRoom.id, updatedRoom);
        updateState({ gameRooms: updatedGameRooms, currentRoom: updatedRoom });
    });

    socket.on('player-removed', () => {
        console.log('Player removed from room, updating state.');
        // Example of updating multiple state properties at once.
         updateState({ currentRoom: null });
         renderPage('session-browser', true);
    });


    socket.on('room-delete-response', () => {
        console.log('Room deleted, navigating back.');
        updateState({ currentRoom: null  });
        renderPage('session-browser', true);
    });

    socket.on('start-game', () => {
        renderPage("game", false);
    })

    socket.on("pause", () => {
        const pauseModal = document.getElementById('pause-modal');
        if (pauseModal){
            pauseModal.classList.toggle('hidden');
            if (pauseModal.classList.contains('hidden')) {
                console.log("Resume game")
            } else {
                console.log("Pause game")
            }
        }
    })

    socket.on("gameover", (leaderboardData) => {
        console.log("gameover ",leaderboardData)
        const winscreenModal = document.getElementById('winscreen-modal');
        if (winscreenModal){
            winscreenModal.classList.toggle('hidden');
            if (winscreenModal.classList.contains('hidden')) {
                console.log("Resume game")
            } else {
                console.log("Pause game")
            }
        }
    })
    ////////////////////////////////////
}