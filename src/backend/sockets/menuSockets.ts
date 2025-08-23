import { Server, Socket } from "socket.io"
import type { RoomEntity } from "../../utils/serverStatus";

export default function menuSockets(io: Server, gameRooms: RoomEntity[], sessionCounter: number) {
    io.on("connection", (socket: Socket) => {
        socket.on("createRoom", () => {

        })
    })

    // Backend can also only send small slices of the player entity to provide just enough data for frontend to render correctly
    // Need to implement this with sockets
    function handleRoomCreated(hostId: string) {
        gameRooms.push({
            roomId: "Session " + sessionCounter,
            hostId: hostId,
            players: [{
                id: hostId,
                name: "Joe",
            }],
            status:"waiting",
        });
        renderPage('multiplayer-lobby', false , "Session " + sessionCounter);
        sessionCounter++;
        console.log("Room created, rooms available: " + gameRooms.length);
        gameRooms.forEach(room => {
            console.log(room)
    });
}

function handleRoomDeletion(roomId: string) {
    gameRooms = gameRooms.filter( room => roomId != room.roomId);
}

function handleJoinRoom(roomId: string) {
    const currentRoom = gameRooms.find(room => room.roomId === roomId)
    if (currentRoom?.players.length == 4) {
        return;
    } else {
        currentRoom?.players.push({
        id: "Fake user" + currentRoom.players.length,
        name: "User " + currentRoom.players.length
        })
        renderPage('multiplayer-lobby', false, roomId)
    }
    
    console.log(currentRoom?.players)
}
}

