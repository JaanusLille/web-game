import { PlayerCore } from "../../playercore";

export class Player extends PlayerCore {
  public element: HTMLDivElement;
  private container: HTMLElement;

  constructor(
    id: string,
    x: number,
    y: number,
    size: number,
    color: string,
    container: HTMLElement
  ) {
    super(id, x, y, size, color);
    this.container = container;

    // create element and ensure absolute positioning
    this.element = document.createElement('div');
    this.element.className = 'player-character';
    this.element.style.position = 'absolute'; // very important
    this.element.style.transformOrigin = '50% 50%';
    this.element.style.backgroundImage = 'url("/src/assets/images/SumoCharRed.png")';
    this.element.style.backgroundSize = 'cover';
    this.element.style.backgroundRepeat = 'no-repeat';
    this.element.style.backgroundPosition = 'center';

    this.container.appendChild(this.element);

    // initial render after appending to DOM
    requestAnimationFrame(() => this.updateRender());
  }

  // call super then render
  updatePosition(delta: number) {
    super.updatePosition(delta);
    this.updateRender();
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
}