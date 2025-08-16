// Keyboard and mouse controls

import type { Player } from "../players"
import { socket } from "../network/socket"

export type ControlState = {
    mouseX: number
    mouseY: number
    isCharging: boolean
    isBursting: boolean
    chargeStart: number
    isMoving: boolean
}

export const controlStates: Record<string, ControlState> = {};

export function setupControls(player: Player, {
    maxPowerDuration = 1000,
    maxDistance = 800
} = {}) {
    const state: ControlState = {
        mouseX: 0,
        mouseY: 0,
        isCharging: false,
        isBursting: false,
        chargeStart: 0,
        isMoving: false
    }
    //saving state for gameloop to use it
    controlStates[player.id] = state;

    const playerRect = () => player.element.getBoundingClientRect()
    let inputSeq = 0;

function emitState() {
    const container = document.getElementById("game-container")
    if (!container) return
    const rect = container.getBoundingClientRect()
    const centerX = playerRect().left + playerRect().width / 2
    const centerY = playerRect().top + playerRect().height / 2

    const angle = Math.atan2(
        state.mouseY - centerY,
        state.mouseX - centerX
    )

    // speed normalized to arena width
    const arenaWidth = rect.width
    const speed = 0.01 // or whatever normalized speed you want

    socket.emit("playerInput", {
        id: player.id,
        mouseX: state.mouseX,
        mouseY: state.mouseY,
        isMoving: state.isMoving,
        isCharging: state.isCharging,
        isBursting: state.isBursting,
        angle,
        speed,
        distanceNorm: state.isBursting ? 0.2 : 0,  // example
        duration: 0.3,
        seq: inputSeq++,
        timestamp: Date.now(),
    })
}


    document.addEventListener("mousemove", (e) => {
        const arena = document.getElementById("game-container");
        if (!arena) return;
        const rect = arena.getBoundingClientRect();

        // normalize mouse position (0–1 within arena)
        state.mouseX = (e.clientX - rect.left) / rect.width;
        state.mouseY = (e.clientY - rect.top) / rect.height;
        emitState()
    })

    document.addEventListener("mousedown", (e) => {
        if (e.button === 0) state.isMoving = true
        emitState()
    })

    document.addEventListener("mouseup", (e) => {
        if (e.button === 0) {
            state.isMoving = false
            emitState()
        }
    })

    document.addEventListener("keydown", (e) => {
        if (e.code === "Space" && !state.isCharging) {
            state.isCharging = true
            state.chargeStart = Date.now()
            emitState()
        }
    })

    document.addEventListener("keyup", (e) => {
        if (e.code === "Space" && state.isCharging) {
        state.isCharging = false
        state.isBursting = true

        const container = document.getElementById("game-container")
        if (!container) return

        const arenaWidth = container.getBoundingClientRect().width
        const chargeDuration = Date.now() - state.chargeStart
        const chargeRatio = Math.min(chargeDuration / maxPowerDuration, 1)

        const maxDistanceNorm = maxDistance / arenaWidth
        const distanceNorm = chargeRatio * maxDistanceNorm

        const center = {
            x: playerRect().left + playerRect().width / 2,
            y: playerRect().top + playerRect().height / 2,
        }
        const angle = Math.atan2(
            state.mouseY - center.y,
            state.mouseX - center.x
        )

        const burstDuration = 0.3
        player.applyImpulse(angle, distanceNorm, burstDuration)

        emitState()

        setTimeout(() => {
            state.isBursting = false
        }, 600)
        }
    })

    return state
}