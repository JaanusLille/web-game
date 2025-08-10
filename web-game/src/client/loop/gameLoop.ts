import { getCurrentState } from "../state/gameState";
import { players } from "../game";
import { updatePlayerControls } from "../controls";
import { checkCircleArenaCollision, checkCircleCircleCollision } from "../utils/collision";

let lastTimeStamp = performance.now()

function gameLoop(timestamp: number) {
    
    const delta =(timestamp - lastTimeStamp) / 1000
    lastTimeStamp = timestamp

  
    updatePlayerControls()
    updatePlayers(delta)
    updateCollisions()

    
    // updatePhysics(); // not needed atm
    // checkCollisions();
    // renderGame(); //not needed 

   if (getCurrentState() === "playing") {
    requestAnimationFrame(gameLoop);
  }
  
}

function updateCollisions() {
    // const arena = document.getElementById("game-container")!
    
    // for (const player of players) {
    //     checkCircleArenaCollision(player, arena)
    // }

    // Player-to-player collisions
    for (let i = 0; i < players.length; i++) {
        for (let j = i + 1; j < players.length; j++) {
            checkCircleCircleCollision(players[i], players[j])
        }
    }
}

function updatePlayers(delta: number) {
    for(const player of players) {
        player.updatePosition(delta)
    }
}

export function startGameLoop() {
    requestAnimationFrame(gameLoop);
}
