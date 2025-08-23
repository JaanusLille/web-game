import { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { fetchHTML } from "../utils/fetchHTML";
import { goBack } from "../utils/pageHistory";
export async function createMultiplayerLobby(roomId: string): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');
    console.log("RoomID inside createMultiplayerLobby before emit: " + roomId)
    socket.emit("current-room-data-request", (roomId));

    socket.on("current-room-data-response", (room:RoomEntity) => {
            renderLobbyUI(room);
    })
    function renderLobbyUI(room:RoomEntity) {
        let isCurrentPlayerHost = room?.hostId === socket.id;

        const playerCountDiv = tempDiv.querySelector('#player-count') as HTMLButtonElement;
        console.log(room?.players);
        playerCountDiv.textContent = room?.players.length + "/4 players";
        const playerList = tempDiv.querySelector('#player-list') as HTMLButtonElement;

        room?.players.forEach(player => {
            const playerCard = document.createElement("div")
            playerCard.classList.add("player")
            
                const playerName = document.createElement("div")
                playerName.textContent = player.name;
                if(isCurrentPlayerHost) {
                    const removePlayer = document.createElement("button")
                    removePlayer.innerHTML = "X";
                    removePlayer.classList.add("remove-player");
                }
                playerCard.appendChild(playerName);

            playerList.appendChild(playerCard);
        })

        const addButton = document.createElement('button')
        addButton.textContent = "Add test player"
        addButton.addEventListener('click', () => {
            socket.emit("join-room-request", room.id);
        })
        const lobbyTopSection = tempDiv.querySelector(".top-section");
        lobbyTopSection?.appendChild(addButton);

            //Additional check for the back button to ensure a better user experience
        const backButton = tempDiv.querySelector('.back-btn') as HTMLButtonElement;
        backButton.addEventListener('click', (event) => {
            event.stopPropagation();
            
            if(isCurrentPlayerHost) {
                const confirmLeave = confirm("Are you sure you want to leave? This will delete the room.")
                if (confirmLeave) {
                    socket.emit("room-delete-request", room.id)
                    goBack()
                }
            } else {
                goBack()
            }
        });
    }
    return tempDiv;
}
