import { PlayerEntity } from "../../../../utils/playerEntity";
import { playBounceSound, playPlayerOutSound } from "./sound";

export class Player extends PlayerEntity {
  public element: HTMLDivElement;
  private container: HTMLElement;
  private lastBounceTime = 0;
  private bounceCooldown = 500;
  private hasPlayedOutSound = false;

  constructor(
    id: string,
    x: number,
    y: number,
    container: HTMLElement
  ) {
    super(id, x, y,);
      if (!(container instanceof HTMLElement)) {
    throw new Error("Player container must be a valid HTMLElement");
  }
    this.container = container;

    // create element and ensure absolute positioning
    this.element = document.createElement('div');
    this.element.className = 'player-character';
    this.element.style.position = 'absolute'; 
    this.element.style.transformOrigin = '50% 50%';
    this.element.style.backgroundImage = 'url("/src/assets/images/SumoCharRed.png")';
    this.element.style.backgroundSize = 'cover';
    this.element.style.backgroundRepeat = 'no-repeat';
    this.element.style.backgroundPosition = 'center';

    this.container.appendChild(this.element);

    // initial render after appending to DOM
    // requestAnimationFrame(() => this.updateRender());
  }

  // call super then render
  updatePosition(delta: number) {
    super.updatePosition(delta);
    this.updateRender();
  }

override checkArenaCollision() {
    super.checkArenaCollision();

    if (this.isOut && !this.hasPlayedOutSound) {
        playPlayerOutSound();
        console.log("out sound triggered");
        this.hasPlayedOutSound = true;
    }

    // reset if they come back in
    if (!this.isOut) this.hasPlayedOutSound = false;
}

    override resolveCollisionWith(other: Player) {
    const beforeVX = this.vx;
    const beforeVY = this.vy;

    super.resolveCollisionWith(other);

    // play bounce sound if velocities actually changed
    const now = Date.now();
    if ((this.vx !== beforeVX || this.vy !== beforeVY) &&
        now - this.lastBounceTime > this.bounceCooldown) {
      playBounceSound();
      this.lastBounceTime = now;
    }
  }

  updateRender() {
    const rect = this.container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      // container hasn't been laid out yet; skip rendering for now
      return;
    }

    const px = this.x * rect.width;
    const py = this.y * rect.height;
    // scale size by the smaller dimension so the player keeps aspect on different containers
    const sizePx = this.size * Math.min(rect.width, rect.height);

    this.element.style.left = `${px - sizePx / 2}px`;
    this.element.style.top = `${py - sizePx / 2}px`;
    this.element.style.width = `${sizePx}px`;
    this.element.style.height = `${sizePx}px`;

    // rotation (protected lastAngleRad from core)
    const deg = this.lastAngleRad * (180 / Math.PI);
    this.element.style.transform = `rotate(${deg}deg)`;
    // grayscale when out
    this.element.style.filter = this.isOut ? 'grayscale(100%)' : 'none';
  }

  onResize() {
    this.updateRender();
  }

  syncFromServer(data: {
    x: number;
    y: number;
    vx: number;
    vy: number;
    speed: number;
    size: number;
    isOut?: boolean;
    lastMouseX?: number;
    lastMouseY?: number;
    lastAngleRad?: number;
  }) {
    this.x = data.x;
    this.y = data.y;
    this.vx = data.vx;
    this.vy = data.vy;
    this.speed = data.speed;
    this.size = data.size;
    if (data.isOut !== undefined) this.isOut = data.isOut;
    if (data.lastMouseX !== undefined) this.lastMouseX = data.lastMouseX;
    if (data.lastMouseY !== undefined) this.lastMouseY = data.lastMouseY;
    if (data.lastAngleRad !== undefined) this.lastAngleRad = data.lastAngleRad;

    // Re-render immediately
    this.updateRender();
  }
}

