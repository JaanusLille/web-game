import { Player } from "../player-client";
import { frontendPlayers } from "../game";

export function runAI_Level2(ai: Player, delta: number) {
  const target = frontendPlayers["human"];
  if (!target || ai.isOut) return;

  const dx = target.x - ai.x;
  const dy = target.y - ai.y;
  const distance = Math.sqrt(dx * dx + dy * dy);
  if (distance < 0.001) return; // avoid division by zero

  const directionX = dx / distance;
  const directionY = dy / distance;

  const vx = directionX * ai.speed;
  const vy = directionY * ai.speed;

  const angle = Math.atan2(dy, dx);
  ai.setRotation(angle);
  ai.vx += vx * delta;
  ai.vy += vy * delta;
}