
import type { Player } from "../players"
import { setupControls } from "./controls"
import { updateVelocity } from "./movement"

let controlsState: ReturnType<typeof setupControls> | null = null
let controlledPlayer: Player | null = null
let maxDistance = 200

export function initPlayerControls(player: Player, arena: HTMLElement, options?: {
    maxPowerDuration?: number
    maxDistance?: number
}) {
    maxDistance = options?.maxDistance ?? 200
    controlsState = setupControls(player, options)
    controlledPlayer = player
}

export function updatePlayerControls() {
    if (controlsState && controlledPlayer) {
        updateVelocity(controlledPlayer, controlsState, maxDistance)
    }
}