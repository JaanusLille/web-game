// calls setupPlayerMovement for human player

import { initPlayerControls } from "."
import type { Player } from "../players"


export function setupLocalPlayerControls(player: Player, arena: HTMLElement) {
    initPlayerControls(player, arena)
}

// This file is optional now
// It’s only useful if you want a semantic name for “local” human player setup vs AI or remote players.