import { Player } from "../player-client";
import { frontendPlayers } from "../game";

const aiTargetMap: Record<string, string> = {};

export function runAI_Level3(ai: Player, delta: number) {
  if (ai.isOut) return;

  const allTargets = Object.entries(frontendPlayers)
    .filter(([id, p]) => id !== ai.id && !p.isOut);

  if (allTargets.length === 0) return;

  const currentTargetId = aiTargetMap[ai.id];
  let target: Player | null = null;

  // If existing target is valid, use it
  if (currentTargetId && frontendPlayers[currentTargetId] && !frontendPlayers[currentTargetId].isOut) {
    target = frontendPlayers[currentTargetId];
  } else {
    // Pick new target: closest player
    let minDist = Infinity;
    for (const [id, p] of allTargets) {
      const dx = p.x - ai.x;
      const dy = p.y - ai.y;
      const dist = dx * dx + dy * dy;

      if (dist < minDist) {
        minDist = dist;
        aiTargetMap[ai.id] = id;
        target = p;
      }
    }
  }

  if (!target) return;

  // Move toward target
  const dx = target.x - ai.x;
  const dy = target.y - ai.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  if (dist < 0.001) return;

  const dirX = dx / dist;
  const dirY = dy / dist;

  const speed = ai.defaultSpeed * 0.6; // faster than level 1,2
  const vx = dirX * speed;
  const vy = dirY * speed;

  const angle = Math.atan2(dy, dx);
  ai.setRotation(angle);
  ai.vx += vx * delta;
  ai.vy += vy * delta;
}
