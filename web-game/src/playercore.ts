// PlayerCore.ts (shared server/client logic)
export type PlayerNetData = {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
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
    public size: number;
    public color: string;
    public isOut = false;

    public lastMouseX = 0;
    public lastMouseY = 0;

    protected lastAngleRad = 0; // protected so client subclass can read it

    constructor(id: string, x = 0, y = 0, size = 0.1, color = 'red') {
        this.id = id;
        this.x = x;
        this.y = y;
        this.size = size;
        this.color = color;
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
        // turn a "burst" into a velocity impulse
        const vx = Math.cos(angleRad) * (distanceNorm / duration);
        const vy = Math.sin(angleRad) * (distanceNorm / duration);
        this.setVelocity(vx, vy);
        this.setRotation(angleRad);
    }
  setPositionNormalized(x: number, y: number) {
    this.x = x;
    this.y = y;
  }

  moveNormalized(dx: number, dy: number) {
    this.x += dx;
    this.y += dy;
  }

  setRotation(angleRad: number) {
    // Offset so sprite faces toward mouse correctlym. Sprite is off 90degrees
    const adjusted = angleRad + Math.PI / 2;

    // avoid large jumps on 360, keep lastAngleRad consistent
    let diff = adjusted - this.lastAngleRad;
    while (diff < -Math.PI) diff += Math.PI * 2;
    while (diff > Math.PI) diff -= Math.PI * 2;
    
    this.lastAngleRad += diff;
  }

  // delta is in seconds
    updatePosition(delta: number) {
    // choose damping per second (0.9 means keep 90% each second)
    const dampingPerSecond = 0.2;
    this.vx *= Math.pow(dampingPerSecond, delta);
    this.vy *= Math.pow(dampingPerSecond, delta);

    // deadzone to avoid drifting tiny velocities
    if (Math.abs(this.vx) < 0.01) this.vx = 0;
    if (Math.abs(this.vy) < 0.01) this.vy = 0;

    // integrate (vx, vy are in normalized units per second)
    this.moveNormalized(this.vx * delta, this.vy * delta);

    // clamp to [0,1] if desired:
    this.x = Math.max(0, Math.min(1, this.x));
    this.y = Math.max(0, Math.min(1, this.y));
  }

  toNetData(): PlayerNetData {
    return {
    id: this.id,
    x: this.x,
    y: this.y,
    vx: this.vx,
    vy: this.vy,
    size: this.size,
    color: this.color,
    isOut: this.isOut,
    lastMouseX: this.lastMouseX,
    lastMouseY: this.lastMouseY,
    };
  }

  fromNetData(data: PlayerNetData) {
    this.id = data.id;
    this.x = data.x;
    this.y = data.y;
    this.vx = data.vx;
    this.vy = data.vy;
    this.size = data.size;
    this.color = data.color;
    this.isOut = data.isOut;
    this.lastMouseX = data.lastMouseX;
    this.lastMouseY = data.lastMouseY;
  }
}
