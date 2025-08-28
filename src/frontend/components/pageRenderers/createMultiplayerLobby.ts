import { renderPage } from "../utils/renderPage";
import type { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { addFakePlayerToRoom } from "../utils/fakePlayerAdder";
import { fetchHTML } from "../utils/fetchHTML";
import { getPlayerName } from "../utils/nameManager";
import { goBack } from "../utils/pageHistory";
import type { PageSetup } from "../utils/pageSetup";

let currentRoom: RoomEntity | null = null;
let currentName: string | null = null;

function handleRoomUpdate(room: RoomEntity, tempDiv: HTMLDivElement) {
    
    console.log("Room data updated - rendering")
    if (currentRoom && room.players.length < currentRoom.players.length) {
        if (!room.players.some(player => player.id === socket.id)) {
            console.log("Player not in room, navigating back.");
            goBack();
        }
    }
    renderPlayers(room, tempDiv);
    currentRoom = room;
}

function handleRoomDataResponse(room:RoomEntity, tempDiv:HTMLDivElement) {
    currentRoom = room;
    renderPlayers(room, tempDiv);
}
function handleRoomDeleteResponse (roomId:string) {
    if (roomId === currentRoom?.id) {
        console.log("Room successfully deleted. Navigating back.");
        goBack();
    } else {
        console.log("Room deletion failed.");
    }
}

function handlePlayerRemoved() {
    console.log("Player has been removed from the room.");
    goBack()
}

function handleStartGame() {
    console.log("Game start has been confirmed by server")
    renderPage("game", false);
}

export async function createMultiplayerLobby(roomId: string): Promise<PageSetup> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');
    
    const storedName = getPlayerName();
    if (storedName) {
        currentName = storedName;
    }
    
    const onDataResponse = (room: RoomEntity) => handleRoomDataResponse(room, tempDiv);
    const onRoomUpdate = (room: RoomEntity) => handleRoomUpdate(room, tempDiv);
    const onRoomDeleteResponse = (roomId:string) => handleRoomDeleteResponse(roomId);
    const onPlayerRemoved = () => handlePlayerRemoved();
    const onStartGame = () => handleStartGame();

    socket.on("current-room-data-response", onDataResponse);
    socket.on("room-update", onRoomUpdate);
    socket.on("room-delete-response", onRoomDeleteResponse);
    socket.on("player-removed", onPlayerRemoved);
    socket.on("start-game", onStartGame);

    socket.emit("current-room-data-request", (roomId));

    const addButton = document.createElement('button')
    addButton.textContent = "Add test player"
    const onAddButtonCLicked = () => {
        const fakePlayerName = `TestPlayer${Math.floor(Math.random() * 10)}`;
        addFakePlayerToRoom(roomId, fakePlayerName);
    }
    
    const lobbyTopSection = tempDiv.querySelector(".top-section");
    lobbyTopSection?.appendChild(addButton);

    const confirmModal = tempDiv.querySelector("#confirmation-modal") as HTMLDivElement;
    const yesButton = tempDiv.querySelector("#yes-button") as HTMLButtonElement;
    const onYesButtonClicked = () => {
        socket.emit("room-delete-request", roomId)
        confirmModal.classList.add('hidden');
        goBack();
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
        let isCurrentPlayerHost = currentRoom?.hostId === socket.id;

        const confirmModal = tempDiv.querySelector("#confirmation-modal") as HTMLDivElement;
        if(isCurrentPlayerHost) {
            confirmModal.classList.remove('hidden');
        } else {
            confirmModal.classList.add('hidden');
            socket.emit('remove-player-request', roomId, socket.id);
            goBack()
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

    const cleanup = () => {
        socket.off("current-room-data-response", onDataResponse);
        socket.off("room-update", onRoomUpdate);
        socket.off("room-delete-response", onRoomDeleteResponse);
        socket.off("player-removed", onPlayerRemoved);
        socket.off("start-game", onStartGame)

        addButton.removeEventListener('click', onAddButtonCLicked);
        yesButton.removeEventListener('click', onYesButtonClicked);
        noButton.removeEventListener('click', onNoButtonClicked);
        backButton.removeEventListener('click', onBackButtonClicked);
        startButton?.removeEventListener('click', onStartButtonClicked);
    };
    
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
                        removePlayer.classList.add("remove-player");
                        removePlayer.addEventListener('click', () => {
                            console.log("Remove player called in RoomId: " + room.id + " for playerId: " + player.id)
                            socket.emit('remove-player-request', room.id, player.id);
                        })

                        playerCard.appendChild(removePlayer);
                    }
                }
                playerCard.appendChild(playerName);

            playerList.appendChild(playerCard);
        })
}

