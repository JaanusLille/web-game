import { players } from "../client/game"
import type { Player } from "../client/players"

type MovementOptions = {
    player: Player
    arena: HTMLElement
    maxPowerDuration?: number
    maxDistance?: number
}

export function setupPlayerMovement({player, arena, maxPowerDuration=1000,maxDistance=200}: MovementOptions) {
    let isCharging = false
    let isBursting = false;
    let chargeStart = 0
    let isMoving = false;
                   
    const playerRect = () => player.element.getBoundingClientRect()
    // const arenaRect = () => arena.getBoundingClientRect()

    let mouseX = 0                         
    let mouseY = 0

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX
        mouseY = e.clientY
    })

    document.addEventListener('mousedown', (e) => {
        if (e.button === 0) { // Left mouse button
            isMoving = true;
        }
    });

    document.addEventListener('mouseup', (e) => {
        if (e.button === 0) {
            isMoving = false;
            player.vx = 0;
            player.vy = 0;
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && !isCharging) {
            isCharging = true
            chargeStart = Date.now()
        }
    })

    document.addEventListener('keyup', (e)=> {
        if(e.code === "Space" && isCharging) {
            isCharging = false
            isBursting = true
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
                isBursting = false;
                player.vx = 0
                player.vy = 0
            }, 300)
        }

    })



    function updateVelocity() {
        if (isBursting) return;     
        if (isMoving) {
            const playerRect = player.element.getBoundingClientRect();
            const playerCenter = {
                x: playerRect.left + playerRect.width / 2,
                y: playerRect.top + playerRect.height / 2,
            };

            const angle = Math.atan2(mouseY - playerCenter.y, mouseX - playerCenter.x);
            const speed = maxDistance; 

            player.vx = Math.cos(angle) * speed;
            player.vy = Math.sin(angle) * speed;
        } else if (!isCharging) {
            
            player.vx = 0;
            player.vy = 0;
        }
        // If charging burst is active, don't overwrite vx/vy here — let burst run
    }

    return { updateVelocity };
}