import { animateMovement } from "./animateMovement"

type MovementOptions = {
    playerElement: HTMLDivElement
    arena: HTMLElement
    maxPowerDuration?: number
    maxDistance?: number
}

export function setupPlayerMovement({playerElement, arena, maxPowerDuration=4000,maxDistance=200}: MovementOptions) {
    let isCharging = false
    let chargeStart = 0

    const playerRect = () => playerElement.getBoundingClientRect()
    // const arenaRect = () => arena.getBoundingClientRect()

    let mouseX = 0                         
    let mouseY = 0

    arena.addEventListener('mousemove', (e) => {
        mouseX = e.clientX
        mouseY = e.clientY
    })

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !isCharging) {
            isCharging = true
            chargeStart = Date.now()
        }
    })

    document.addEventListener('keyup', (e)=> {
        if(e.code === "Space" && isCharging) {
            isCharging = false
            const chargeDuration = Date.now() - chargeStart
            const chargeRatio = Math.min(chargeDuration / maxPowerDuration, 1)
            const distance = chargeRatio * maxDistance;

            const playerCenter = {
                x: playerRect().left + playerRect().width / 2,
                y: playerRect().top + playerRect().height / 2
            }

            const angle = Math.atan2(mouseY - playerCenter.y, mouseX - playerCenter.x)
            const dx = Math.cos(angle) * distance
            const dy = Math.sin(angle) * distance

            const currentLeft = parseFloat(playerElement.style.left || '0')
            const currentTop = parseFloat(playerElement.style.top || '0')
            

            animateMovement( //wont work later on
                playerElement,
                currentLeft,
                currentTop,
                currentLeft + dx,
                currentTop + dy,
                400
            );
        }

    })

}