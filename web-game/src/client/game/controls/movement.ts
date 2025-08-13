// velocity updates

import type { Player } from "../players"
import type { ControlState } from "./controls"

export function updateVelocity(
    player: Player,
    controls: ControlState,
    maxDistance: number
) {
    if (controls.isBursting) return

    const arena = document.getElementById('game-container');
    if (!arena) return;

    const arenaWidth = arena.getBoundingClientRect().width;
    const speedNorm = maxDistance / arenaWidth;

    if (controls.isMoving) {
        const playerRect = player.element.getBoundingClientRect()
        const center = {
            x: playerRect.left + playerRect.width / 2,
            y: playerRect.top + playerRect.height / 2
        }

        const angle = Math.atan2(controls.mouseY - center.y, controls.mouseX - center.x)
        
        player.vx = Math.cos(angle) * speedNorm
        player.vy = Math.sin(angle) * speedNorm
    } else if (!controls.isCharging) {
        player.vx = 0
        player.vy = 0
    }
}