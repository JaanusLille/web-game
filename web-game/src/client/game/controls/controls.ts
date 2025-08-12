// Keyboard and mouse controls

import type { Player } from "../players"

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

    document.addEventListener("mousemove", (e) => {
        state.mouseX = e.clientX
        state.mouseY = e.clientY
    })

    document.addEventListener("mousedown", (e) => {
        if (e.button === 0) state.isMoving = true
    })

    document.addEventListener("mouseup", (e) => {
        if (e.button === 0) {
            state.isMoving = false
        }
    })

    document.addEventListener("keydown", (e) => {
        if (e.code === "Space" && !state.isCharging) {
            state.isCharging = true
            state.chargeStart = Date.now()
        }
    })

    document.addEventListener("keyup", (e) => {
        if (e.code === "Space" && state.isCharging) {
            state.isCharging = false
            state.isBursting = true

            const chargeDuration = Date.now() - state.chargeStart
            const chargeRatio = Math.min(chargeDuration / maxPowerDuration, 1)
            const distance = chargeRatio * maxDistance

            const center = {
                x: playerRect().left + playerRect().width / 2,
                y: playerRect().top + playerRect().height / 2
            }
            const angle = Math.atan2(state.mouseY - center.y, state.mouseX - center.x)

            player.vx = Math.cos(angle) * (distance / 0.3)
            player.vy = Math.sin(angle) * (distance / 0.3)

            setTimeout(() => {
                state.isBursting = false
            }, 600) // Player can't move right after burst
        }
    })

    return state
}