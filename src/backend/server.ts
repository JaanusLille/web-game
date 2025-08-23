import { Server } from "socket.io";
import { createServer } from "http";
import gameSockets from "./sockets/gameSockets";
import menuSockets from "./sockets/menuSockets";
import type { PlayerEntity } from "../utils/playerEntity";
import type { RoomEntity } from "../utils/serverStatus";


///////////////////////////////////////////////////////////////////////// INITIAL DATA AND VARIABLES
let sessionCounter = { value: 3 };

export const gameRooms: RoomEntity[] = [{
    id: "session" + 1,
    roomName: "session" + 1,
    hostId: "Mike",
    players: [{
        id: "Mike",
        name: "Mike",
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
    //This string goes into a GameState class with a value of "menu"
    status: "menu"
    },
    {
        id: "session" + 2,
        roomName: "session" + 2,
        hostId: "Joe",
        players: [{
            id: "Joe",
            name: "Joe",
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
}];

    console.log("\nGame sessions being hosted by backend: " + gameRooms.length, sessionCounter)
    console.log("This { sessionCounter } value needs to be fixed when defaults are removed \n")
/////////////////////////////////////////////////////////////////////////////////////SERVER CREATION

const PORT = 3000;
const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow all origins
    }
});

/////////////////////////////////////////////////////////////////////////////////////////////SOCKETS

menuSockets(io, gameRooms, sessionCounter);
gameSockets(io);
//aiSockets(io);

async function loadGame() {
    //startGame();
}

function pauseGame() {
    console.log("Game is now paused.");
}

function resumeGame() {
    console.log("Game is now resumed.");
}

function quitGame() {
    console.log("Player quit the game")
}

///////////////////////////////////////////////////////////////////////////////////SERVER ACTIVATION

httpServer.listen(PORT, () => {
    console.log(`Socket.IO server running on http://localhost:${PORT}`);
});
    