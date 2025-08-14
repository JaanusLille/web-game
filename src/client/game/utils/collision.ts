import type { Player } from "../players";
import { playBounceSound } from "../sound";
import { playPlayerOutSound } from "../sound";

export function checkCircleArenaCollision(player: Player, arena: HTMLElement) {
    const container = document.getElementById('game-container');
    if (!container) return;

    const arenaRect = arena.getBoundingClientRect();
    const containerRect = arena.parentElement!.getBoundingClientRect();

    const arenaCenter = {
        x: (arenaRect.left - containerRect.left) + arenaRect.width / 2,
        y: (arenaRect.top - containerRect.top) + arenaRect.height / 2
    };

    const arenaRadius = arenaRect.width / 2;
 
    const playerPx = player.nx * containerRect.width;
    const playerPy = player.ny * containerRect.height;
    const playerRadius = (player.nsize * containerRect.width) / 2;

    const dx = playerPx - arenaCenter.x;
    const dy = playerPy - arenaCenter.y;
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
        const container = document.getElementById('game-container');
        if (!container) return;
        const rect = container.getBoundingClientRect();

            // Convert normalized to pixel positions
        const p1x = p1.nx * rect.width;
        const p1y = p1.ny * rect.height;
        const p2x = p2.nx * rect.width;
        const p2y = p2.ny * rect.height;

        const p1r = (p1.nsize * rect.width) / 2;
        const p2r = (p2.nsize * rect.width) / 2;

        const dx = p2x - p1x;
        const dy = p2y - p1y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const minDistance = p1r + p2r;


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

            const pushNormX = pushX / rect.width;
            const pushNormY = pushY / rect.height;

            p1.nx -= pushNormX;
            p1.ny -= pushNormY;
            p2.nx += pushNormX;
            p2.ny += pushNormY;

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