import type { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { renderPage } from "../../frontend";
import { fetchHTML } from "../utils/fetchHTML";

export async function createSessionBrowser(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('session-browser');
    const sessionList = tempDiv.querySelector("#session-list");

    socket.emit("sessions-list-data-request");
    socket.on("sessions-list-update", (gameRooms:RoomEntity[]) => {
        if (sessionList) {
            sessionList.innerHTML = '';
        }
        console.log("List update received, updating")
        gameRooms.forEach(room => {
            const sessionCard = document.createElement('div')
            sessionCard.id = room.id
            sessionCard.classList.add("session");

                const sessionName = document.createElement('div');
                sessionName.textContent = room.id

                const playerAmount = document.createElement('div');
                playerAmount.classList.add("players-in-session");
                playerAmount.textContent = room.players.length + "/4 players";

                const roomStatus = document.createElement('div');
                roomStatus.classList.add('session-status');
                roomStatus.textContent = room.status;

                const joinButton = document.createElement('button');
                joinButton.classList.add('join-session-btn');
                joinButton.textContent = "Join";
                if (room.players.length === 4) {
                    joinButton.classList.add('disabled');
                    joinButton.disabled = true;
                } else {
                    joinButton.classList.remove('disabled');
                    joinButton.disabled = false;
                }

                joinButton.addEventListener('click',  () => {
                    socket.emit("join-room-request", room.id);
                })

            sessionCard.appendChild(sessionName);
            sessionCard.appendChild(playerAmount);
            sessionCard.appendChild(roomStatus);
            sessionCard.appendChild(joinButton);

            sessionList?.appendChild(sessionCard);
        })
    })
    

    const createButton = tempDiv.querySelector('#create-session-btn') as HTMLButtonElement;
    createButton.addEventListener('click', () => {
        if (!socket.connected) {
            return
        }
        console.log("Create clicked")
        socket.emit('create-room-request', socket.id)
        let hostId: string;

        if (socket.id) {
            hostId = socket.id;
        } else {
            console.error('Socket not connected yet, cannot get host ID.');
        }
        socket.on("create-room-response", (roomId:string) => {
            renderPage("multiplayer-lobby", false, roomId)
        })
        
    });

    const refreshButton = tempDiv.querySelector('#refresh-session-list-btn') as HTMLButtonElement;
    refreshButton.addEventListener('click',  () => {
        socket.emit('sessions-list-data-request');
        console.log("Refresh button clicked, data requested")
    });

    return tempDiv;
}