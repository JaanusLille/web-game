// Mouse directional movement logic and rotation applied

import type { Player } from "../players"
import type { ControlState } from "./controls"

export function updateVelocity(
    player: Player,
    controls: ControlState,
    maxDistance: number
    ) {
    if (controls.isBursting) return;
        
    const arena = document.getElementById("game-container");
    if (!arena) return;

    const arenaWidth = arena.getBoundingClientRect().width;
    const defaultArenaWidth = 800;
    const speedNorm = maxDistance / defaultArenaWidth;
    const scaledSpeed = speedNorm * arenaWidth;
    const angle = Math.atan2(
      controls.mouseY - player.y,
      controls.mouseX - player.x
    );
    player.setRotation(angle)

    if (controls.isMoving) {



        // tell the PlayerCore what direction it should move
        const vx = Math.cos(angle) * (scaledSpeed / arenaWidth);
        const vy = Math.sin(angle) * (scaledSpeed / arenaWidth);

        player.setVelocity(vx, vy);
    } else if (!controls.isCharging) {
        player.stopMovement();
    }
}