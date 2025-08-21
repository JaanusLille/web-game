import { PlayerEntity } from "../utils/playerEntity";

export const players: Record<string, PlayerEntity> = {};

const positions = [
  { x: 0.25, y: 0.25 }, // normalized positions
  { x: 0.75, y: 0.25 },
  { x: 0.25, y: 0.75 },
  { x: 0.75, y: 0.75 },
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
  player.setRotation(angle);

  // Handle movement (left click hold)
  if (input.isMoving) {
    player.vx = Math.cos(angle) * player.speed;
    player.vy = Math.sin(angle) * player.speed;
  } else {
    player.stopMovement();
  }

  // Handle burst (spacebar)
  if (input.isBursting) {
    const chargeDuration = input.chargeDuration ?? 500; // default
    player.startBurst(angle, chargeDuration);
  }
}


export function update(delta: number) {
  for (const id in players) {
    const player = players[id];
    player.updatePosition(delta);
  }
}
