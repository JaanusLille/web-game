// Core game logic (DOM elements, collisions, animation)

import { Player } from "./players";
import { getPlayerStartingPosition } from "../utils/getPlayerStartingPos";
import { setupPlayerMovement } from "../utils/playerMovement";


let players: Player[] = []
let arena: HTMLElement
let playerSize: number

export function initGame() {
    arena = document.getElementById('game-container')!
    if (!arena) throw new Error('Arena not found in DOM')

    setUpPlayers()
    
    window.addEventListener('resize', handleResize)

}



function setUpPlayers() {
    const arenaRect = arena.getBoundingClientRect()
    const arenaSize = arenaRect.width
    playerSize = arenaSize * 0.08
    const playerColors = ['red', 'blue', 'green', 'yellow']

    players.forEach(p => p.element.remove())
    players = []

    for (let i = 0; i < 4; i++) {
    const pos = getPlayerStartingPosition(i, arenaSize, playerSize)
    const player = new Player(`player${i + 1}`, pos.x, pos.y, playerColors[i])
    player.setSize(playerSize)

    setupPlayerMovement({
        playerElement: player.element,
        arena: arena,
    });

    players.push(player)
    }
}

function handleResize() {
  setUpPlayers();
}