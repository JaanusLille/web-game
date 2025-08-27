import { PlayerEntity } from "../utils/playerEntity";
import { getCurrentState } from "./gameManager";
import { getPlayerStructureCollision } from "./structureManager";

export const players: Record<string, PlayerEntity> = {};


const positions = [
  { x: 0.50, y: 0.25 }, // normalized positions
  { x: 0.75, y: 0.50 },
  { x: 0.50, y: 0.75 },
  { x: 0.25, y: 0.50 },
];

export function addPlayer(id: string) {
    if (players[id]) {
        console.warn(`Player ${id} already exists`);
        return players[id];
    }

    const usedPositions = Object.values(players).map(p => ({ x: p.x, y: p.y }));
        let position = positions.find(pos => 
            !usedPositions.some(up => up.x === pos.x && up.y === pos.y)
    );

    //if full
    if (!position) {
        position = positions[0];
        console.warn("All starting positions are taken, assigning default position.");
    }

    // Create the new player
    const player = new PlayerEntity(id, position.x, position.y);
    players[id] = player;

    console.log(`Player ${id} added at position (${position.x}, ${position.y})`);
    return player;
}

export function removePlayer(id: string) {      
}

export function handleInput(id: string, input: any) {
  const player = players[id];
  if (!player) return;

  // Always track mouse
  player.lastMouseX = input.mouseX;
  player.lastMouseY = input.mouseY;

  // Compute angle to mouse
  const dx = input.mouseX - player.x;
  const dy = input.mouseY - player.y;
  const angle = Math.atan2(dy, dx);

  // Always update rotation
  if(!player.hasBurstApplied) {
     player.setRotation(angle);
  }
 

  // Handle movement (left click hold)
  if (input.isMoving && !input.isCharging && !player.hasBurstApplied) {
    player.vx = Math.cos(angle) * player.speed;
    player.vy = Math.sin(angle) * player.speed;
  }

if (input.isBursting) {
  if (!player.hasBurstApplied) {
    player.hasBurstApplied = true;
    player.isCharging = false;

    const chargeDuration = input.chargeDuration;
    player.startBurst(angle, chargeDuration);
    setTimeout(() => {
      player.hasBurstApplied = false;
    }, 700);
  }
} else if (input.isCharging) {
  if (!player.isCharging) {
    player.isCharging = true;
  }
} else {
  player.isCharging = false;
}
}



export function update(delta: number) {
  if(getCurrentState() === 'running'){
    const ids = Object.keys(players);

    // 1. Update each player's position
    for (const id of ids) {
        players[id].updatePosition(delta);
    }

    // 2. Resolve collisions between all pairs
    for (let i = 0; i < ids.length; i++) {
        for (let j = i + 1; j < ids.length; j++) {
            players[ids[i]].resolveCollisionWith(players[ids[j]]);
        }
    }

    // 3. Resolve collisions with structures
    for (const id of ids) {
        const player = players[id];

        // Check for structure collision
        const normalData = getPlayerStructureCollision(id);

        if (normalData) {
            const { nx, ny, penetration } = normalData;

            // Reflect velocity along the normal
            const dot = player.vx * nx + player.vy * ny;
            player.vx = player.vx - 2 * dot * nx;
            player.vy = player.vy - 2 * dot * ny;

            // Push player outside the structure
            if (penetration > 0) {
                player.x += nx * penetration;
                player.y += ny * penetration;
            }
        }
    }
  }  
}
