import { Server } from "socket.io";
import { createServer } from "http";
import gameSockets from "./sockets/gameSockets";
import menuSockets from "./sockets/menuSockets";
import type { RoomEntity } from "../utils/serverStatus";
import type { GameState } from "../frontend/client/game/state/gameState";


///////////////////////////////////////////////////////////////////////// INITIAL DATA AND VARIABLES
let sessionCounter = { value: 3 };

const player1Data = {
    id: "Mike",
    name: "Mike Bike",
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

const player2Data = {
    id: "Joe",
    name: "Joe Doe",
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

const defaultLobby1 = {id:"session1", roomName: "Mike's room", hostId: "Mike", players: [player1Data], status: "menu" as GameState};
const defaultLobby2 = {id:"session2", roomName: "Joe's room", hostId: "Joe", players: [player2Data], status: "menu" as GameState};

export const gameRooms: Map<string, RoomEntity> = new Map ([
    [defaultLobby1.id, defaultLobby1],
    [defaultLobby2.id, defaultLobby2],
]);

    console.log("\nGame sessions being hosted by backend: " + gameRooms.size, sessionCounter)
    console.log("This { sessionCounter } value needs to be checked when defaults are removed \n")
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
    

