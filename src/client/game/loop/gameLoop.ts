import { getCurrentState } from "../state/gameState";
import { players } from "../game";
import { updatePlayerControls } from "../controls";
import { checkCircleArenaCollision, checkCircleCircleCollision } from "../utils/collision";
import { controlStates } from "../controls/controls";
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
    const arena = document.getElementById("arena-circle")!
    
    for (const player of players) {
        checkCircleArenaCollision(player, arena)
    }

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

        const state = controlStates[player.id];
        if (state) {
            const rect = player.element.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const angle = Math.atan2(state.mouseY - centerY, state.mouseX - centerX);
            player.setRotation(angle);
        }
    }
}

export function startGameLoop() {
    requestAnimationFrame(gameLoop);
}
