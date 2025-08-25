import { Server, Socket } from "socket.io"
import type { RoomEntity } from "../../utils/serverStatus";
import type { PlayerEntity } from "../../utils/playerEntity";

export default function menuSockets(io: Server, gameRooms: RoomEntity[], sessionCounter: { value: number }) {
    io.on("connection", (socket: Socket) => {

        socket.on("sessions-list-data-request", () => {
            socket.emit("sessions-list-update",(gameRooms))
        })
        socket.on("create-room-request", (creatorId) => {
            const createdRoom: RoomEntity = {
                id: "Session_" + sessionCounter.value,
                roomName: "Session " + sessionCounter.value,
                hostId: creatorId,
                players: [{
                    id: socket.id,
                    name: "Jonathan " + sessionCounter.value,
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
                    lastAngleRad: 0,
                    hasBurstApplied: false,
                    burstTimer: 0,
                    setVelocity: function (vx: number, vy: number): void {
                        throw new Error("Function not implemented.");
                    },
                    stopMovement: function (): void {
                        throw new Error("Function not implemented.");
                    },
                    applyImpulse: function (angleRad: number, strength: number): void {
                        throw new Error("Function not implemented.");
                    },
                    startBurst: function (angleRad: number, chargeDurationMs: number): void {
                        throw new Error("Function not implemented.");
                    },
                    setPosition: function (x: number, y: number): void {
                        throw new Error("Function not implemented.");
                    },
                    move: function (dx: number, dy: number): void {
                        throw new Error("Function not implemented.");
                    },
                    setRotation: function (angleRad: number): void {
                        throw new Error("Function not implemented.");
                    },
                    checkArenaCollision: function (): void {
                        throw new Error("Function not implemented.");
                    },
                    resolveCollisionWith: function (other: PlayerEntity): void {
                        throw new Error("Function not implemented.");
                    },
                    updatePosition: function (delta: number): void {
                        throw new Error("Function not implemented.");
                    }
                }],
                status: "menu",
            }
            gameRooms.push(createdRoom);
            sessionCounter.value++;
            console.log("Room created, rooms available: " + (gameRooms.length - 2) + " [+ 2 default lobbies]");
            console.log("roomId is: " + createdRoom.id)
            socket.emit("create-room-response", (createdRoom.id));
            socket.join(createdRoom.id);
            console.log(`Socket ${socket.id} joined room ${createdRoom.id}`);
            
            io.emit("sessions-list-update", gameRooms)
        })
        
        socket.on("join-room-request", (roomId:string, username:string) => {
            const currentRoom = gameRooms.find(room => room.id === roomId)
            if (currentRoom?.players.length == 4) {
                return;
            } else if (currentRoom) {
                const newPlayer: PlayerEntity = {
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
                    lastAngleRad: 0,
                    hasBurstApplied: false,
                    burstTimer: 0,
                    setVelocity: function (vx: number, vy: number): void {
                        throw new Error("Function not implemented.");
                    },
                    stopMovement: function (): void {
                        throw new Error("Function not implemented.");
                    },
                    applyImpulse: function (angleRad: number, strength: number): void {
                        throw new Error("Function not implemented.");
                    },
                    startBurst: function (angleRad: number, chargeDurationMs: number): void {
                        throw new Error("Function not implemented.");
                    },
                    setPosition: function (x: number, y: number): void {
                        throw new Error("Function not implemented.");
                    },
                    move: function (dx: number, dy: number): void {
                        throw new Error("Function not implemented.");
                    },
                    setRotation: function (angleRad: number): void {
                        throw new Error("Function not implemented.");
                    },
                    checkArenaCollision: function (): void {
                        throw new Error("Function not implemented.");
                    },
                    resolveCollisionWith: function (other: PlayerEntity): void {
                        throw new Error("Function not implemented.");
                    },
                    updatePosition: function (delta: number): void {
                        throw new Error("Function not implemented.");
                    }
                }
                currentRoom?.players.push(newPlayer);
            }

            socket.emit("join-room-response", (roomId));
            socket.join(roomId);
            console.log(`Socket ${socket.id} joined room ${roomId}`);

            io.to(roomId).emit('room-update', currentRoom);
        })

        socket.on("current-room-data-request", (roomId:string) => {
            const currentRoom = gameRooms.find(room => room.id === roomId);
            if (currentRoom) {
                socket.emit("current-room-data-response", currentRoom);
            } else {
                console.log("Currentroom is undefined in server menuSockets @142")
            }
        });

        socket.on("room-delete-request", (roomId:string) => {
            gameRooms = gameRooms.filter( room => roomId != room.id);
        })

        socket.on("session-list-request", () => {
            socket.emit("session-browser-data-response",(gameRooms))
        })
    })
}
