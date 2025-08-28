
import type { Player } from "../player-client"
import { setupControls } from "./controls"
import { updateVelocity } from "./movement"

let controlsState: ReturnType<typeof setupControls> | null = null
let controlledPlayer: Player | null = null


export function initPlayerControls(player: Player ) {
    console.log("InitPlayerControls called for");
    controlsState = setupControls(player)
    controlledPlayer = player
}

export function updatePlayerControls() {
    if (controlsState && controlledPlayer) {
        updateVelocity(controlledPlayer, controlsState)
    }
}