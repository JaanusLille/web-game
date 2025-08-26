import { Server, Socket } from "socket.io"
import type { RoomEntity } from "../../utils/serverStatus";
import { type PlayerNetData } from "../../utils/playerEntity";
import type { GameState } from "../../frontend/client/game/state/gameState";

export default function menuSockets(io: Server, gameRooms: Map<string, RoomEntity>, sessionCounter: { value: number }) {
    io.on("connection", (socket: Socket) => {

        socket.on("create-room-request", (creatorId) => {
            const hostPlayer = {
                id: creatorId,
                name: "Player " + 1,
                x: 0,
                y: 0,
                vx: 0,
                vy: 0,
                speed: 0,
                defaultSpeed: 0,
                size: 0,
                score: 0,
                isOut: false,
                lastMouseX: 0,
                lastMouseY: 0,
                }
            const createdRoom = {id: "session" + sessionCounter.value, roomName: "Session " + sessionCounter.value, hostId: hostPlayer.id, players: [hostPlayer], status: "menu" as GameState}
            gameRooms.set(createdRoom.id, createdRoom);
            sessionCounter.value++;
            console.log("Room created, rooms available: " + (gameRooms.size) + " [2 default lobbies]");
            console.log("roomId is: " + createdRoom.id)
            socket.emit("create-room-response", (createdRoom.id));
            socket.join(createdRoom.id);
            console.log(`Socket ${socket.id} joined room ${createdRoom.id}`);
            
            io.emit("sessions-list-update", gameRooms)
        })
        
        socket.on("join-room-request", (roomId:string, username:string) => {
            const currentRoom = gameRooms.get(roomId);
            if (currentRoom?.players.length == 4) {
                return;
            } else if (currentRoom) {
                const newPlayer: PlayerNetData = {
                    id: "Fake user" + (currentRoom.players.length+1),
                    name: username || "Player " + (currentRoom.players.length+1),
                    x: 0,
                    y: 0,
                    vx: 0,
                    vy: 0,
                    speed: 0,
                    defaultSpeed: 0,
                    size: 0,
                    score: 0,
                    isOut: false,
                    lastMouseX: 0,
                    lastMouseY: 0,
                }
                currentRoom?.players.push(newPlayer);
            }

            socket.emit("join-room-response", (roomId));
            socket.join(roomId);
            console.log(`Socket ${socket.id} joined room ${roomId}`);

            io.to(roomId).emit('room-update', currentRoom);
        })

        socket.on("sessions-list-request", () => {
            const serializableGameRooms = Object.fromEntries(gameRooms);
            socket.emit("sessions-list-update",(serializableGameRooms))
        })

        socket.on("current-room-data-request", (roomId:string) => {
            const currentRoom = gameRooms.get(roomId);
            if (currentRoom) {
                socket.emit("current-room-data-response", currentRoom);
            } else {
                console.log("Currentroom is undefined in server menuSockets @142")
            }
        });

        socket.on("room-delete-request", (roomId:string) => {
            gameRooms.delete(roomId);
        })

        socket.on("remove-player-request", (currentRoomId: string, playerId: string) => {
            removePlayerFromRoom(currentRoomId, playerId);
        })

        socket.on('start-game-request', (roomId) => {
            //insert method to start game here by giving the roomId that needs to be inserted
            //from gameRooms in backend
        });
    })

    function removePlayerFromRoom (roomId: string, playerId: string) {
        const currentRoom = gameRooms.get(roomId)
        if (currentRoom) {
            currentRoom.players = currentRoom.players.filter(player => {
            return player.id !== playerId;
            })
            io.to(roomId).emit('room-update', currentRoom);
        } else {
            console.log("Couldn't find a room to remove a player from (menuSockets)")
        }
        
    }
}
