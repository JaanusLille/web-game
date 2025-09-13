import { Player } from "../player-client";
import { frontendPlayers } from "../game";


// Predefined rivalries
const fixedRivalries: Record<string, string> = {
    ai2: "human",
    ai3: "ai4",
    ai4: "ai3"
};

const aiTargetMap: Record<string, string> = {};

export function runAI_Level2(ai: Player, delta: number) {
    if (ai.isOut) return;

    // STEP 1: Get current target
    let targetId = aiTargetMap[ai.id];

    const isTargetValid = targetId &&
        frontendPlayers[targetId] &&
        !frontendPlayers[targetId].isOut;

    if (!isTargetValid) {
        // STEP 2: Assign new target

        // Check for rival first
        const rival = fixedRivalries[ai.id];
        if (rival && frontendPlayers[rival] && !frontendPlayers[rival].isOut) {
            aiTargetMap[ai.id] = rival;
            targetId = rival;
        } else {
            // STEP 3: Fallback to player with lowest ID who is not self and not out
            const candidates = Object.entries(frontendPlayers)
                .filter(([id, p]) => id !== ai.id && !p.isOut)
                .sort(([idA], [idB]) => idA.localeCompare(idB));

            if (candidates.length > 0) {
                aiTargetMap[ai.id] = candidates[0][0];
                targetId = candidates[0][0];
            } else {
                return; // No one to attack
            }
        }
    }

    const target = frontendPlayers[targetId];
    if (!target) return;

    const dx = target.x - ai.x;
    const dy = target.y - ai.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 0.001) return;

    const dirX = dx / dist;
    const dirY = dy / dist;

    const speed = ai.defaultSpeed * 0.75; // faster now
    const vx = dirX * speed;
    const vy = dirY * speed;

    const angle = Math.atan2(dy, dx);
    ai.setRotation(angle);
    ai.vx += vx * delta;
    ai.vy += vy * delta;
}
