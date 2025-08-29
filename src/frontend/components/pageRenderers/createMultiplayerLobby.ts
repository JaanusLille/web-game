import type { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { addFakePlayerToRoom } from "../utils/fakePlayerAdder";
import { fetchHTML } from "../utils/fetchHTML";
import { goBack } from "../utils/pageHistory";
import type { PageSetup } from "../utils/pageSetup";
import { subscribe, appState  } from "../events/stateManager";

export async function createMultiplayerLobby(roomId: string): Promise<PageSetup> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');
    

    const unsubscribe = subscribe(state => {
        if (state.currentPage === 'multiplayer-lobby') {
            if (state.currentRoom) {
                renderPlayers(state.currentRoom, tempDiv);
            }
        }

        // function handleRoomUpdate(room: RoomEntity, tempDiv: HTMLDivElement) {
            
        //     console.log("Room data updated - rendering")
        //     if (currentRoom && room.players.length < currentRoom.players.length) {
        //         if (!room.players.some(player => player.id === socket.id)) {
        //             console.log("Player not in room, navigating back.");
        //             goBack();
        //         }
        //     }
        //     renderPlayers(room, tempDiv);
        //     currentRoom = room;
        // }

        // function handleRoomDataResponse(room:RoomEntity, tempDiv:HTMLDivElement) {
        //     currentRoom = room;
        //     renderPlayers(room, tempDiv);
        // }

    });

    const onRemovePlayerClick = (event: MouseEvent) => {
        const target = event.target as HTMLElement;
        if (target.classList.contains('remove-player-btn') && appState.currentUsername) {
            const playerId = target.parentElement?.id;
            if (playerId) {
                socket.emit("remove-player-request", appState.currentRoom?.id, playerId);
            }
        }
    }

    const addButton = document.createElement('button')
    addButton.textContent = "Add test player"
    const onAddButtonCLicked = () => {
        const fakePlayerName = `TestPlayer${Math.floor(Math.random() * 10)}`;
        addFakePlayerToRoom(roomId, fakePlayerName);
    }
    
    const lobbyTopSection = tempDiv.querySelector(".top-section");
    lobbyTopSection?.appendChild(addButton);

    const playerList = tempDiv.querySelector('#player-list') as HTMLButtonElement;

    const confirmModal = tempDiv.querySelector("#confirmation-modal") as HTMLDivElement;
    const yesButton = tempDiv.querySelector("#yes-button") as HTMLButtonElement;
    const onYesButtonClicked = () => {
        socket.emit("room-delete-request", roomId)
        confirmModal.classList.add('hidden');
    }


    const noButton = tempDiv.querySelector("#no-button") as HTMLButtonElement;
    const onNoButtonClicked = () => {
       confirmModal.classList.add('hidden');
    }

    //Additional check for the back button to ensure a better user experience
    //This will be added if you are the host, otherwise the global back button is used
    const backButton = tempDiv.querySelector('.back-btn') as HTMLButtonElement;
    const onBackButtonClicked = (event:MouseEvent) => {
        event.stopPropagation();
        console.log("back button clicked")
        let isCurrentPlayerHost = appState.currentRoom?.hostId === socket.id;

        const confirmModal = tempDiv.querySelector("#confirmation-modal") as HTMLDivElement;
        if(isCurrentPlayerHost) {
            confirmModal.classList.remove('hidden');
        } else {
            confirmModal.classList.add('hidden');
            socket.emit('remove-player-request', roomId, socket.id);
        }
    };

    const startButton = tempDiv.querySelector(".start-btn");
    const onStartButtonClicked = () => {
        socket.emit('start-game-request', (roomId));
    }

    
    addButton.addEventListener('click', onAddButtonCLicked);
    yesButton.addEventListener('click', onYesButtonClicked);
    noButton.addEventListener('click', onNoButtonClicked);
    backButton.addEventListener('click', onBackButtonClicked);
    startButton?.addEventListener('click', onStartButtonClicked);
    playerList.addEventListener('click', onRemovePlayerClick)

    const cleanup = () => {
        unsubscribe();

        addButton.removeEventListener('click', onAddButtonCLicked);
        yesButton.removeEventListener('click', onYesButtonClicked);
        noButton.removeEventListener('click', onNoButtonClicked);
        backButton.removeEventListener('click', onBackButtonClicked);
        startButton?.removeEventListener('click', onStartButtonClicked);
        playerList.removeEventListener('click', onRemovePlayerClick)
    };
        socket.emit("current-room-data-request", (roomId));
    
    //Return div and its socket cleaners
    return { element: tempDiv, cleanup };
}

function renderPlayers (room: RoomEntity, tempDiv: HTMLDivElement) {

    let isHost = room?.hostId === socket.id;

    const playerCountDiv = tempDiv.querySelector('#player-count') as HTMLButtonElement;
        console.log(room?.players);
        playerCountDiv.textContent = room?.players.length + "/4 players";
        const playerList = tempDiv.querySelector('#player-list') as HTMLButtonElement;
        playerList.innerHTML = '';
        room?.players.forEach(player => {

            const playerCard = document.createElement("div")
            playerCard.classList.add("player")
            
                const playerName = document.createElement("div")
                playerName.textContent = player.name;
                if(isHost) {
                    if (player.id !== socket.id) {
                        const removePlayer = document.createElement("button")
                        removePlayer.innerHTML = "X";
                        removePlayer.classList.add("remove-player-btn");
                        playerCard.appendChild(removePlayer);
                    }
                }
                playerCard.appendChild(playerName);

            playerList.appendChild(playerCard);
        })
}

