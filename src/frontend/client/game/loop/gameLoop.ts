import { getCurrentState } from "../state/gameState";
import { frontendPlayers } from "../game";


import { updatePlayerControls } from "../controls";

let lastTimeStamp = performance.now();

function gameLoop(timestamp: number) {
    const delta = (timestamp - lastTimeStamp) / 1000;
    lastTimeStamp = timestamp;

    updatePlayerControls();
    updateCollisions();

    if (getCurrentState() === "playing") {
        requestAnimationFrame(gameLoop);
    }
    
    window.addEventListener("resize", () => {
        Object.values(frontendPlayers).forEach(p => p.onResize());
    });
}

function updateCollisions() {
    const playersArray = Object.values(frontendPlayers);

    for (const player of playersArray) {
        player.checkArenaCollision(); 
    }

    for (let i = 0; i < playersArray.length; i++) {
        for (let j = i + 1; j < playersArray.length; j++) {
            playersArray[i].resolveCollisionWith(playersArray[j]);
        }
    }
}



// function updatePlayers(delta: number) {
//     const playersArray = Object.values(frontendPlayers);

//     for (const player of playersArray) {
//         player.updatePosition(delta);

//         const state = controlStates[player.id];
//         if (state) {
//             const rect = player.element.getBoundingClientRect();
//             const centerX = rect.left + rect.width / 2;
//             const centerY = rect.top + rect.height / 2;
//             const angle = Math.atan2(state.mouseY - centerY, state.mouseX - centerX);
//             // player.setRotation(angle);
//         }
//     }
// }

export function startGameLoop() {
    requestAnimationFrame(gameLoop);
}

