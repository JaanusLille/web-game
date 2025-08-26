import type { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { addFakePlayerToRoom } from "../utils/fakePlayerAdder";
import { fetchHTML } from "../utils/fetchHTML";
import { goBack } from "../utils/pageHistory";
export async function createMultiplayerLobby(roomId: string): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');
    
    socket.on("current-room-data-response", async (room:RoomEntity) =>  {

        renderPlayers(room, tempDiv);
        
        
        const addButton = document.createElement('button')
        addButton.textContent = "Add test player"
        addButton.addEventListener('click', () => {
            const fakePlayerName = `TestPlayer${Math.floor(Math.random() * 10)}`;
            addFakePlayerToRoom(room.id, fakePlayerName);
        })
        
        const lobbyTopSection = tempDiv.querySelector(".top-section");
        lobbyTopSection?.appendChild(addButton);

        let isCurrentPlayerHost = room?.hostId === socket.id;
        //Additional check for the back button to ensure a better user experience
        //This will be added if you are the host, otherwise the global back button is used
        const backButton = tempDiv.querySelector('.back-btn') as HTMLButtonElement;
        backButton.addEventListener('click', () => {
            if(isCurrentPlayerHost) {
                const confirmLeave = confirm("Are you sure you want to leave? This will delete the room.")
                if (confirmLeave) {
                    socket.on("room-delete-response", (success:boolean) => {
                        if (success) {
                            console.log("Room successfully deleted. Navigating back.");
                            goBack()
                        } else {
                            console.log("Room deletion failed.");
                        }
                    })
                    socket.emit("room-delete-request", room.id)
                }
            }
        });

        const startButton = tempDiv.querySelector(".start-btn");
        startButton?.addEventListener('click', () => {
            socket.emit('start-game-request', (roomId));
        })
    })

    socket.emit("current-room-data-request", (roomId));

    socket.on("room-update", (room) => {
        renderPlayers(room, tempDiv);
    });
    return tempDiv;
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
