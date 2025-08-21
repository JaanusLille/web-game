
import type { Player } from "../utils/player-client"
import { setupControls } from "./controls"
import { updateVelocity } from "./movement"

let controlsState: ReturnType<typeof setupControls> | null = null
let controlledPlayer: Player | null = null


export function initPlayerControls(player: Player ) {
    
    controlsState = setupControls(player)
    controlledPlayer = player
}

export function updatePlayerControls() {
    if (controlsState && controlledPlayer) {
        updateVelocity(controlledPlayer, controlsState)
    }
}