// velocity updates

import type { Player } from "../players"
import type { ControlState } from "./controls"

export function updateVelocity(
    player: Player,
    controls: ControlState,
    maxDistance: number
) {
    if (controls.isBursting) return

    if (controls.isMoving) {
        const playerRect = player.element.getBoundingClientRect()
        const center = {
            x: playerRect.left + playerRect.width / 2,
            y: playerRect.top + playerRect.height / 2
        }

        const angle = Math.atan2(controls.mouseY - center.y, controls.mouseX - center.x)
        const speed = maxDistance

        player.vx = Math.cos(angle) * speed
        player.vy = Math.sin(angle) * speed
    } else if (!controls.isCharging) {
        player.vx = 0
        player.vy = 0
    }
}