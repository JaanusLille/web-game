import { Server, Socket } from "socket.io"
import type { RoomEntity } from "../../utils/serverStatus";
import { type PlayerNetData } from "../../utils/playerEntity";
import type { GameState } from "../../frontend/client/game/state/gameState";
import { isNameTaken } from "../../frontend/components/utils/isNameTaken";

export default function menuSockets(io: Server, gameRooms: Map<string, RoomEntity>, sessionCounter: { value: number }) {
    io.on("connection", (socket: Socket) => {

        socket.on("name-validation-request", (enteredName: string) => {
            enteredName = enteredName.trim();
            if (isNameTaken(gameRooms, enteredName) || enteredName.length < 3 || enteredName.length >= 20) {
                let success:boolean = false;
                socket.emit("name-validation-response", { success });
            } else {
                let success:boolean = true;
                socket.emit("name-validation-response", { success, enteredName });
            }
        })

        //socket.emit('create-room-request', socket.id, currentName) in createSessionBrowser.ts @105
        socket.on("create-room-request", (creatorId, playerName?) => {
            const hostPlayer = {
                id: creatorId,
                name: playerName || "Player " + 1,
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
            console.log(`Room created, rooms available: ${gameRooms.size}[2 default lobbies]`);
            console.log(`roomId is: ${createdRoom.id}`)
            socket.join(createdRoom.id);
            const roomId = createdRoom.id;
            console.log(`Socket ${socket.id} (player: ${playerName}) joined room ${roomId}`);
            socket.emit("create-room-response", {roomId, playerName});

            const serializableGameRooms = Object.fromEntries(gameRooms);
            io.emit("sessions-list-update", serializableGameRooms)
        })
        
        socket.on("join-room-request", (roomId:string, playerName:string) => {
            const currentRoom = gameRooms.get(roomId);
            if (currentRoom?.players.length == 4) {
                return;
            } else if (currentRoom) {
                const newPlayer: PlayerNetData = {
                    id: socket.id,
                    name: playerName || "Player " + (currentRoom.players.length+1),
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

            socket.emit("join-room-response", { roomId, playerName });
            socket.join(roomId);
            console.log(`Socket ${socket.id} (player: ${playerName}) joined room ${roomId}`);

            io.to(roomId).emit('room-update', currentRoom);

            const serializableGameRooms = Object.fromEntries(gameRooms);
            io.emit("sessions-list-update",(serializableGameRooms))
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
            console.log(`Room deleted, rooms available: ${gameRooms.size}`);
            io.to(roomId).emit('room-delete-response', roomId);

            const serializableGameRooms = Object.fromEntries(gameRooms);
            io.emit("sessions-list-update",(serializableGameRooms))
        })

        socket.on("remove-player-request", (currentRoomId: string, playerId: string) => {
            removePlayerFromRoom(currentRoomId, playerId);
        })

        socket.on("start-game-request", (roomId: string) => {
            const currentRoom = gameRooms.get(roomId);
            if (!currentRoom) return;

            if (socket.id !== currentRoom.hostId) {
                socket.emit("error", "Only host can start the game");
                return;
            }

            currentRoom.status = "playing";

            /**current room status update to every client */
            io.to(roomId).emit("room-update", currentRoom);

            /**GameSockets initalize the players of current room */
            io.to(roomId).emit("start-game", { roomId, players: currentRoom.players });

            console.log(`Game started in room ${roomId} with ${currentRoom.players.length} players`);
        });
    })

    function removePlayerFromRoom (roomId: string, playerId: string) {
        const currentRoom = gameRooms.get(roomId)
        const removedPlayer = currentRoom?.players.find(player => player.id === playerId)
        if (currentRoom) {

            const removedPlayerSocket = io.sockets.sockets.get(playerId);
            if (removedPlayerSocket) {
                removedPlayerSocket.leave(roomId);
                removedPlayerSocket.emit('player-removed');
            }

            currentRoom.players = currentRoom.players.filter(player => player.id !== playerId);
            console.log(`Socket ${playerId} (player: ${removedPlayer?.name}) has left the room ${roomId}`);
            io.to(roomId).emit('room-update', currentRoom);

            const serializableGameRooms = Object.fromEntries(gameRooms);
            io.emit("sessions-list-update",(serializableGameRooms))

        } else {
            console.log("Couldn't find a room to remove a player from (menuSockets)")
        }
        
    }
}
