import { getCurrentState } from "../state/gameState";
import { players } from "../game";
import { movementControl } from "../game";

let lastTimeStamp = performance.now()

function gameLoop(timestamp: number) {
    
    const delta =(timestamp - lastTimeStamp) / 1000
    lastTimeStamp = timestamp

    updatePlayers(delta)
    if (movementControl) {
      movementControl.updateVelocity();
    }
    // updatePhysics();
    // checkCollisions();
    // renderGame();

   if (getCurrentState() === "playing") {
    requestAnimationFrame(gameLoop);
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
