import { Player } from "../player-client";
import { frontendPlayers } from "../game";
import { getSingleplayerDifficulty } from "../mode/difficulty";

export function runAI_Level10(ai: Player, delta: number) {
    const difficulty = getSingleplayerDifficulty();

    const target = frontendPlayers["human"];
    if (!target || ai.isOut) return;

    const dx = target.x - ai.x;
    const dy = target.y - ai.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    if (distance < 0.001) return; // avoid division by zeros

    const directionX = dx / distance;
    const directionY = dy / distance;

    // Difficulty can scale speed
    let speedMultiplier = 0.25;
    if (difficulty === 2) speedMultiplier = 0.5;
    if (difficulty === 3) speedMultiplier = 1;

    const speed = ai.defaultSpeed * 0.5 * speedMultiplier;

    const vx = directionX * speed;
    const vy = directionY * speed;

    const angle = Math.atan2(dy, dx);
    ai.setRotation(angle);
    ai.vx += vx * delta;
    ai.vy += vy * delta;
}
