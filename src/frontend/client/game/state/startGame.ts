import { initPlayerControls } from "../controls";
import { setCurrentState } from "./gameState";
import { startGameLoop } from "../loop/gameLoop";
import { playSong } from "../utils/sound";
import { connectSocket, socket } from "../../network/socket";
import { Player } from "../utils/player-client";


export let frontendPlayers: Record<string, Player> = {};

let arena: HTMLDivElement;

const startingPositions = [
    { x: 0.25, y: 0.25 }, // Top-left
    { x: 0.25, y: 0.75 }, // Bottom-left
    { x: 0.75, y: 0.25 }, // Top-right
    { x: 0.75, y: 0.75 }, // Bottom-right
];

export function startGame() {
    arena = document.getElementById('game-container')! as HTMLDivElement;
        if (!arena) throw new Error('Arena not found in DOM');
    console.log("Start game called")
    // createLocalPlayer();
    createMultiplayerPlayer()
    setCurrentState("playing");
    startGameLoop();
    playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 });
}

// // Create a single local player
// function createLocalPlayer() {

//     const player = new Player("local", 0, 0, arena);

//     const position = startingPositions[0];

//     player.setPosition(position.x, position.y);
//     frontendPlayers[player.id] = player;

//     initPlayerControls(player);
//     // startTimer(player.size);
// }


function createMultiplayerPlayer() {
    connectSocket();
    
    socket.once("connect", () => {
        if (!socket.id) return;
        if (frontendPlayers[socket.id]) return;

        console.log("Connected as:", socket.id);

        // 1. Handle your own player
        socket.on("current-player", (data) => {
            const player = new Player(data.id, data.x, data.y, arena);
            player.setPosition(data.x, data.y);
            frontendPlayers[player.id] = player;

            initPlayerControls(player); // only for local player
        });

        // 2. Handle already existing players
        socket.on("existing-players", (players) => {
            players.forEach((player: any) => {
                if (frontendPlayers[player.id]) return; // don’t duplicate
                const otherPlayers = new Player(player.id, player.x, player.y, arena);
                otherPlayers.setPosition(player.x, player.y);
                frontendPlayers[otherPlayers.id] = otherPlayers;
            });
        });

        // 3. Handle new players joining
        socket.on("player-joined", (p) => {
            if (frontendPlayers[p.id]) return;
            console.log("Player joined:", p.id);

            const otherPlayers = new Player(p.id, p.x, p.y, arena);
            otherPlayers.setPosition(p.x, p.y);
            frontendPlayers[otherPlayers.id] = otherPlayers;
        });

        // 4. Handle players leaving
        socket.on("player-left", ({ id }) => {
            console.log("Player left:", id);
            if (frontendPlayers[id]) {
                // frontendPlayers[id].destroy?.(); // cleanup if you have a destroy method
                delete frontendPlayers[id];
            }
        });
    });
}

socket.on("state-update", (serverPlayers) => {
  for (const sp of serverPlayers) {
    let player = frontendPlayers[sp.id];

    if (!player) {
      // Player doesn't exist yet, create them
      player = new Player(sp.id, sp.x, sp.y, arena);
      frontendPlayers[sp.id] = player;
      if (sp.id !== socket.id) {
        // initialize controls only for local player
      }
    }

    // Sync all players, including local
    player.syncFromServer(sp);
  }
});


// function createRemoteMultiPlayer(data: { id: string, x: number, y: number }) {
//     if (frontendPlayers[data.id]) return; // don’t duplicate

//     const player = new Player(data.id, data.x, data.y, arena);
//     frontendPlayers[player.id] = player;
// }

// socket.on("existing-players", (players) => {
//     players.forEach((p: any) => createRemoteMultiPlayer(p));
// });

// socket.on("player-joined", (data) => {
//     createRemoteMultiPlayer(data);
// });