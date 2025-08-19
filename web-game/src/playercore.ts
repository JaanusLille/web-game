// PlayerCore.ts (shared server/client logic)
export type PlayerNetData = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  defaultSpeed: number;
  size: number;
  isOut: boolean;
  lastMouseX: number;
  lastMouseY: number;
};

export class PlayerCore {
  public id: string;
  public x: number;
  public y: number;
  public vx = 0;
  public vy = 0;
  public speed = 0;
  public defaultSpeed = 0.2
  public size = 0.07;
  
  public isOut = false;

  public lastMouseX = 0;
  public lastMouseY = 0;

  public lastAngleRad = 0; 

  constructor(id: string, x = 0, y = 0,) {
      this.id = id;
      this.x = x;
      this.y = y;
      
      this.speed = this.defaultSpeed;
  }

  setVelocity(vx: number, vy: number) {
      this.vx = vx;
      this.vy = vy;
  }

  stopMovement() {
      this.vx = 0;
      this.vy = 0;
  }

  applyImpulse(angleRad: number, distanceNorm: number, duration: number) {
      const vx = Math.cos(angleRad) * (distanceNorm / duration);
      const vy = Math.sin(angleRad) * (distanceNorm / duration);
      this.setVelocity(vx, vy);
      this.setRotation(angleRad);
  }

  startBurst(angleRad: number, chargeDurationMs: number) {
    const maxDistanceNorm = 2;     // shared constant
    const maxChargeTime = 2000;    // ms
    const burstDuration = 1.5;     // seconds

    const chargeRatio = Math.min(chargeDurationMs / maxChargeTime, 1);
    const distanceNorm = chargeRatio * maxDistanceNorm;

    this.applyImpulse(angleRad, distanceNorm, burstDuration);
  }

  setPosition(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  move(dx: number, dy: number) { //units this frame
    this.x += dx; 
    this.y += dy;
  }

  setRotation(angleRad: number) {
      // adjust for sprite orientation
    const adjusted = angleRad + Math.PI / 2;

      // just store the normalized absolute angle
    this.lastAngleRad = normalizeAngle(adjusted);
  }

    checkArenaCollision() {
    const dx = this.x - 0.5;
    const dy = this.y - 0.5;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const arenaRadius = 0.4; // normalized
    const maxDistance = arenaRadius - this.size / 2;

    if (distance > maxDistance) {
      this.isOut = true;
    } else {
      this.isOut = false;
    }
  }

   resolveCollisionWith(other: PlayerCore) {
    const dx = other.x - this.x;
    const dy = other.y - this.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    const minDistance = (this.size + other.size) / 2;

    if (distance < minDistance && distance > 0) {
      const overlap = minDistance - distance;

      // normal vector
      const nx = dx / distance;
      const ny = dy / distance;

      // push apart
      const push = overlap / 2;
      this.x -= nx * push;
      this.y -= ny * push;
      other.x += nx * push;
      other.y += ny * push;

      // relative velocity
      const rvx = other.vx - this.vx;
      const rvy = other.vy - this.vy;
      const velAlongNormal = rvx * nx + rvy * ny;

      if (velAlongNormal > 0) return; // moving apart

      const restitution = 0.8;  // bounciness
      const friction = 0.98;

      const j = -(1 + restitution) * velAlongNormal / 2;

      const impulseX = j * nx;
      const impulseY = j * ny;

      this.vx -= impulseX;
      this.vy -= impulseY;
      other.vx += impulseX;
      other.vy += impulseY;

      // friction
      this.vx *= friction;
      this.vy *= friction;
      other.vx *= friction;
      other.vy *= friction;
    }
  }

  // delta is in seconds
    updatePosition(delta: number) {
    // choose damping per second (0.9 means keep 90% each second)
    const dampingPerSecond = 0.3 ;
    this.vx *= Math.pow(dampingPerSecond, delta);
    this.vy *= Math.pow(dampingPerSecond, delta);

    // deadzone to avoid drifting tiny velocities
    if (Math.abs(this.vx) < 0.01) this.vx = 0;
    if (Math.abs(this.vy) < 0.01) this.vy = 0;

    // integrate (vx, vy are in normalized units per second)
    this.move(this.vx * delta, this.vy * delta);

    // clamp to [0,1] if desired:
    this.x = Math.max(0, Math.min(1, this.x));
    this.y = Math.max(0, Math.min(1, this.y));

    this.checkArenaCollision();
  }


}

function normalizeAngle(angle: number) {
  while (angle < -Math.PI) angle += 2 * Math.PI;
  while (angle > Math.PI) angle -= 2 * Math.PI;
  return angle;
}