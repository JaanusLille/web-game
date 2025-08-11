import type { Player } from "../players";
import { playBounceSound } from "../sound";
import { playPlayerOutSound } from "../sound";

export function checkCircleArenaCollision(player: Player, arena: HTMLElement) {
    const arenaRect = arena.getBoundingClientRect();
    const containerRect = arena.parentElement!.getBoundingClientRect();

    const arenaCenter = {
        x: (arenaRect.left - containerRect.left) + arenaRect.width / 2,
        y: (arenaRect.top - containerRect.top) + arenaRect.height / 2
    };

    const arenaRadius = arenaRect.width / 2;
    const playerRadius = player.size / 2;

    const playerCenterX = player.x + playerRadius;
    const playerCenterY = player.y + playerRadius;

    const dx = playerCenterX - arenaCenter.x;
    const dy = playerCenterY - arenaCenter.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    const maxDistance = arenaRadius - playerRadius;

    if (distance > maxDistance) {
        if (!player.isOut) {
            playPlayerOutSound();
            player.isOut = true;
        }
    } else {
        player.isOut = false;
    }
}

    let lastBounceTime = 0
    const bounceCooldown = 500

    export function checkCircleCircleCollision(p1: Player, p2: Player) {
        const dx = p2.x - p1.x
        const dy = p2.y - p1.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        const minDistance = (p1.size / 2) + (p2.size / 2)



        if (distance < minDistance && distance > 0) {
            //--------------bounce
            const now = Date.now();

            if (now - lastBounceTime >= bounceCooldown) {
                playBounceSound();
                lastBounceTime = now;
            }
            //-----------------------------------

            const overlap = minDistance - distance

            const nx = dx / distance
            const ny = dy / distance

            const pushX = nx * overlap / 2
            const pushY = ny * overlap / 2

            p1.x -= pushX
            p1.y -= pushY
            p2.x += pushX
            p2.y += pushY

            const rvx = p2.vx - p1.vx;
            const rvy = p2.vy - p1.vy;

            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal > 0) return;

            const restitution = 0.8;
            const friction = 0.98;

            const j = -(1 + restitution) * velAlongNormal / 2

            const impulseX = j * nx
            const impulseY = j * ny

            

            //impulse apply
            p1.vx -= impulseX
            p1.vy -= impulseY
            p2.vx += impulseX
            p2.vy += impulseY


             // 1 = no friction, 0.9 = lose 10% per collision
            p1.vx *= friction;
            p1.vy *= friction;
            p2.vx *= friction;
            p2.vy *= friction;
        }
    }