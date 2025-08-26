import type { RoomEntity } from "../../../utils/serverStatus";
import { socket } from "../../client/network/socket";
import { renderPage } from "../../frontend";
import { fetchHTML } from "../utils/fetchHTML";
import type { PageSetup } from "../utils/pageSetup";

function handleSessionListUpdate(plainGameRoomsObject: Record<string, RoomEntity>, tempDiv:HTMLDivElement) {
    const sessionList = tempDiv.querySelector("#session-list");

    console.log("Received data:", plainGameRoomsObject);
    if (sessionList) {
        sessionList.innerHTML = '';
    }
    //Since websockets do not have "Map" type data structure,
    //it gets converted into a plain Java object (during JSON serialization).
    //This means we have to rebuild the map to get all the nice features it has, or adapt to the plain object.
    const gameRooms = new Map(Object.entries(plainGameRoomsObject));

    console.log("gameRooms inside list update after mapping: " + gameRooms.size)


    //gameRooms.values() gives the values of each key inside  the map
    for (const room of gameRooms.values()) {
        const sessionCard = document.createElement('div')
        sessionCard.id = room.id
        sessionCard.classList.add("session");

            const sessionName = document.createElement('div');
            sessionName.textContent = room.roomName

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
    }
}

function handleJoinRoomResponse(roomId:string) {
    renderPage("multiplayer-lobby", false, roomId);
}

function handleCreateRoomResponse(roomId:string){
    renderPage("multiplayer-lobby", false, roomId);
}

export async function createSessionBrowser(): Promise<PageSetup> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('session-browser');

    const onCreateRoomResponse = (roomId:string) => handleCreateRoomResponse(roomId);
    const onJoinRoomResponse = (roomId:string) => handleJoinRoomResponse(roomId);
    const onSessionListUpdate = (data: Record<string, RoomEntity>) => handleSessionListUpdate(data, tempDiv);

    socket.on("join-room-response", onJoinRoomResponse);
    socket.on("sessions-list-update", onSessionListUpdate);
    socket.on("create-room-response", onCreateRoomResponse);

    const cleanup = () => {
        socket.off("join-room-response", onJoinRoomResponse);
        socket.off("sessions-list-update", onSessionListUpdate);
        socket.off("create-room-response", onCreateRoomResponse);
    };

    socket.emit("sessions-list-request");

    const createButton = tempDiv.querySelector('#create-session-btn') as HTMLButtonElement;
    createButton.addEventListener('click', () => {
        if (!socket.connected) {
            return
        }
        console.log("Create clicked")
        socket.emit('create-room-request', socket.id)
    });


    const refreshButton = tempDiv.querySelector('#refresh-session-list-btn') as HTMLButtonElement;
    refreshButton.addEventListener('click',  () => {
        socket.emit('sessions-list-request');
        console.log("Refresh button clicked, data requested")
    });

    return { element: tempDiv, cleanup };
}