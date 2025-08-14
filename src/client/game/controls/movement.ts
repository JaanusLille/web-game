// velocity updates

import type { Player } from "../players"
import type { ControlState } from "./controls"

export function updateVelocity(
    player: Player,
    controls: ControlState,
    maxDistance: number
) {
    if (controls.isBursting) return;

    const arena = document.getElementById('game-container');
    if (!arena) return;

    const arenaWidth = arena.getBoundingClientRect().width;
    const defaultArenaWidth = 800; // base size for consistent feel
    const speedNorm = maxDistance / defaultArenaWidth;
    const scaledSpeed = speedNorm * arenaWidth;

    if (controls.isMoving) {
        const playerRect = player.element.getBoundingClientRect();
        const center = {
            x: playerRect.left + playerRect.width / 2,
            y: playerRect.top + playerRect.height / 2
        };

        const angle = Math.atan2(
            controls.mouseY - center.y,
            controls.mouseX - center.x
        );

        player.vx = Math.cos(angle) * (scaledSpeed / arenaWidth); // normalized velocity
        player.vy = Math.sin(angle) * (scaledSpeed / arenaWidth);
    } else if (!controls.isCharging) {
        player.vx = 0;
        player.vy = 0;
    }
}