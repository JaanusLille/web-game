import type { Player } from "../client/players"

type MovementOptions = {
    player: Player
    arena: HTMLElement
    maxPowerDuration?: number
    maxDistance?: number
}

export function setupPlayerMovement({player, arena, maxPowerDuration=1000,maxDistance=200}: MovementOptions) {
    let isCharging = false
    let chargeStart = 0
                   
    const playerRect = () => player.element.getBoundingClientRect()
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
            
            player.vx = Math.cos(angle) * (distance / 0.3); // pixels per second
            player.vy = Math.sin(angle) * (distance / 0.3);
            
            setTimeout(() => {
                player.vx = 0
                player.vy = 0
            }, 300)
        }

    })

}