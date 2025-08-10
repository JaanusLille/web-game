import type { Player } from "../players";

export function checkCircleArenaCollision(player: Player, arena: HTMLElement) {

    const arenaRect = arena.getBoundingClientRect()
    const arenaCenter = {
        x: arenaRect.width / 2,
        y: arenaRect.height / 2
    }
    const arenaRadius = arenaRect.width / 2 //perfect circle

    const playerRadius = player.size / 2

    const dx = player.x - arenaCenter.x
    const dy = player.y - arenaCenter.y
    const distance = Math.sqrt(dx * dx + dy * dy)

    const maxDistance = arenaRadius - playerRadius

    if (distance > maxDistance) {

        const angle = Math.atan2(dy, dx)
        player.x = arenaCenter.x + Math.cos(angle) * maxDistance
        player.y = arenaCenter.y + Math.sin(angle) * maxDistance

        // Stop player velocity pushing them outside
        player.vx = 0
        player.vy = 0

        player.setPosition(player.x, player.y)
    }




}

    export function checkCircleCircleCollision(p1: Player, p2: Player) {
        const dx = p2.x - p1.x
        const dy = p2.y - p1.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const minDistance = (p1.size / 2) + (p2.size / 2)

        if (distance < minDistance && distance > 0) {
            const overlap = minDistance - distance
            const nx = dx / distance
            const ny = dy / distance

            const pushX = nx * overlap / 2
            const pushY = ny * overlap / 2

            p1.x -= pushX
            p1.y -= pushY
             p2.x -= pushX
            p2.y -= pushY

            // velocity swap

            const tempVx = p1.vx
            const tempVy = p1.vy
            p1.vx = p2.vx
            p1.vy = p2.vy
            p2.vx = tempVx
            p2.vy = tempVy


            const friction = 0.95; // 1 = no friction, 0.9 = lose 10% per collision
            p1.vx *= friction;
            p1.vy *= friction;
            p2.vx *= friction;
            p2.vy *= friction;
        }
    }