// Core game logic (DOM elements, collisions, animation)


import { listenForPlayersUpdate } from "../network/network";
import { connectSocket } from "../network/socket";
// import { Player } from "./players";
import { socket } from "../network/socket"; // if using socket.id later



import { Player } from "./players";
import { getPlayerStartingPosition } from "../../utils/getPlayerStartingPos";

import { initPlayerControls } from "./controls";

import { setCurrentState } from "./state/gameState";
import { startGameLoop } from "./loop/gameLoop";
import { startTimer } from "./utils/timer";
import { playSong } from "./sound";


export let players: Player[] = []

let arena: HTMLElement
// let playerSize: number



export function initGame() {
    connectSocket();
    arena = document.getElementById('game-container')!
    if (!arena) throw new Error('Arena not found in DOM')


    playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 })


    setUpPlayers()
    setCurrentState("playing");
    startGameLoop();
    if (players[0]) {
        startTimer(players[0].nsize);
    }
    // window.addEventListener('resize', handleResize)
    // TEMP: Hardcoded local player ID
    const localId = "player1"; // Replace with socket.id later

    listenForPlayersUpdate((dataArray) => {
        console.log("Received update from server:", dataArray);

        dataArray.forEach((data) => {
            if (data.id === localId) return;

            let player = players.find(p => p.id === data.id);

            if (!player) {
                player = new Player(data.id, data.x, data.y, data.color);
                player.setSizeNormalized(data.size);
                players.push(player);
            }

            player.fromNetData(data);
        });
    });


    socket.on("connect", () => {
        console.log("Connected to server with ID:", socket.id);
    });




}



function setUpPlayers() {
    const arenaRect = arena.getBoundingClientRect();
    const arenaSize = arenaRect.width;
    const playerColors = ['red', 'blue', 'green', 'yellow'];
    const defaultNSize = 0.05; // normalized size (0–1)


    players.forEach(p => p.element.remove());
    players = [];

    for (let i = 0; i < 4; i++) {

        const player = new Player(`player${i + 1}`, 0, 0, playerColors[i]);
        player.setSizeNormalized(defaultNSize);

        const playerPixelSize = player.nsize * arenaSize;

        const pos = getPlayerStartingPosition(i, arenaSize, playerPixelSize);

        // players are divided into their own corners 
        const nx = pos.x / arenaSize;
        const ny = pos.y / arenaSize;
        player.setPositionNormalized(nx, ny);

        // controls for first player atm
        if (i === 0) {
            initPlayerControls(player, arena, { maxPowerDuration: 1000, maxDistance: 200 });
        }

        players.push(player);
    }
}


// commented out because resizing actually complicates
// stuff and really is not needed if i make fixed game area size
// for all screens on pc.

// function handleResize() {
//   setUpPlayers();
// }