// Core game logic (DOM elements, collisions, animation)

import { Player } from "./players";
import { getPlayerStartingPosition } from "../../utils/getPlayerStartingPos";

import { initPlayerControls } from "./controls";

import { setCurrentState } from "./state/gameState";
import { startGameLoop } from "./loop/gameLoop";
import { startTimer } from "./utils/timer";
import { playSong } from "./sound";
import { connectSocket } from "./network/socket";
import { socket } from "./network/socket";


export let players: Player[] = []

let arena: HTMLDivElement
// let playerSize: number



export function initGame() {
    arena = document.getElementById('game-container')! as HTMLDivElement
    if (!arena) throw new Error('Arena not found in DOM')
    

    playSong("/src/assets/sounds/Asian Drums.mp3", { loop: true, volume: 1 })


    setUpPlayers() 
    setCurrentState("playing");
    startGameLoop();
    if (players[0]) {
        startTimer(players[0].size);
    }

    socket.on("state", (snapshot) => {
        console.log("Got server state:", snapshot);
        // Later: update Player.fromNetData(snapshot)
    });
}



function setUpPlayers() {
    const arenaRect = arena.getBoundingClientRect();
    const arenaSize = arenaRect.width; 
    const playerColors = ['red', 'blue', 'green', 'yellow'];
    

    
    players.forEach(p => p.element.remove());
    players = [];

    for (let i = 0; i < 4; i++) {
        
        const player = new Player(
            /* id    */     `player${i + 1}`,
            /* x     */     0,
            /* y     */     0,
            /* size  */     0.05,
            /* color */     playerColors[i],
            /*container */  arena
        );
        

        const playerPixelSize = player.size * arenaSize;

        const pos = getPlayerStartingPosition({
            index: i,
            arenaSize: arenaSize,
            playerSize: playerPixelSize
        });

        // players are divided into their own corners 
        const x = pos.x / arenaSize;
        const y = pos.y / arenaSize;
        player.setPositionNormalized(x, y);

        // controls for first player atm
        if (i === 0) {
            socket.emit("spawnPlayer", { id: player.id, x, y });
            initPlayerControls(player, arena, { maxPowerDuration: 1000, maxDistance: 200 });
            connectSocket()
        }

        players.push(player);
    }
}
