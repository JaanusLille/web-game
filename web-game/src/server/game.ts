import { PlayerCore } from "../playercore";

const players: Record<string, PlayerCore> = {};

export function addPlayer(id: string, x: number, y: number) {
  players[id] = new PlayerCore(id, x, y, 0.1, "red");
}

export function removePlayer(id: string) {
  delete players[id];
}

export function handleInput(id: string, input: any) {
  const player = players[id];
  if (!player) return;

  // Update mouse position for facing
  if (typeof input.mouseX === "number" && typeof input.mouseY === "number") {
    player.lastMouseX = input.mouseX;
    player.lastMouseY = input.mouseY;
  }

  // Burst movement
  if (input.isBursting && input.distanceNorm > 0) {
    player.applyImpulse(input.angle, input.distanceNorm, input.duration);
  }

  // Normal movement
  if (input.isMoving || input.speed > 0) {
    const vx = Math.cos(input.angle) * input.speed;
    const vy = Math.sin(input.angle) * input.speed;
    player.setVelocity(vx, vy);
    player.setRotation(input.angle);
  }

  // Otherwise stop
  if (!input.isMoving && (!input.isBursting || input.distanceNorm === 0)) {
    player.stopMovement();
  }
}

export function update(delta: number) {
  for (const id in players) {
    players[id].updatePosition(delta);
  }
  return Object.values(players).map(p => p.toNetData());
}
