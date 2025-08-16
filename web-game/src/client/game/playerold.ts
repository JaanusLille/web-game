import type { PlayerNetData } from "./network/playerNetData";
import { sendPlayerData } from "../network/network";
import { PlayerCore } from "../../playercore";

export class Player {
    public element: HTMLDivElement;

    //Normalized values to make UI more resoponsive

    
    public x: number;
    public y: number;
    public vx: number = 0;
    public vy: number = 0;
    public id: string;
    public color: string;
    public size: number;
    public container: HTMLDivElement
    
    public isOut: boolean = false;
    private lastAngleRad = 0;

    constructor(id: string, x: number, y: number, size: number, color: string, container: HTMLDivElement) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = size;
        this.container = container
        

        this.element = document.createElement('div')
        this.element.className = 'player-character'
        this.element.style.backgroundColor = this.color //not seen

        this.element.style.backgroundImage = 'url("/src/assets/images/SumoCharRed.png")';
        this.element.style.backgroundSize = 'cover';
        this.element.style.backgroundRepeat = 'no-repeat';
        this.element.style.backgroundPosition = 'center';

        

        document.getElementById('game-container')?.appendChild(this.element)


        this.updateRender();
    }

    private updateRender() {
        const container = document.getElementById('game-container');
        if (!container) return;
        const rect = container.getBoundingClientRect();

        const px = this.x * rect.width; //pixel pos px and py
        const py = this.y * rect.height;
        const sizePx = this.size * rect.width; // use width to scale size

        this.element.style.left = `${px - sizePx / 2}px`;
        this.element.style.top = `${py - sizePx / 2}px`;
        this.element.style.width = `${sizePx}px`;
        this.element.style.height = `${sizePx}px`;
    }

    setPositionNormalized(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.updateRender();
    }

    setSizeNormalized(size: number) {
        this.size = size;
        this.updateRender();
    }

    moveNormalized(dx: number, dy: number) {
        this.x += dx;
        this.y += dy;
        this.updateRender();
    }

    updateColor() {
    if (this.isOut) {
        this.element.style.backgroundColor = 'gray'
    } else {
        this.element.style.backgroundColor = this.color
    }
    }

    //LastAngleRad is tracked to fix rotation interpolation problem that makes character 
    // do 360 turn on full rotation(css rotation uses absolute angles, when angle from Math.atan2 jumps from +179° to -179°,
    // the browser sees it as a huge change and spins the shortest way, opposite direction )
    setRotation(angleRad: number) {
        // Offset if your sprite faces up
        const adjusted = angleRad + Math.PI / 2;

        // Normalize both to -π..π range
        let diff = adjusted - this.lastAngleRad;
        while (diff < -Math.PI) diff += Math.PI * 2;
        while (diff > Math.PI) diff -= Math.PI * 2;

        const smoothAngle = this.lastAngleRad + diff;
        this.lastAngleRad = smoothAngle;

        const angleDeg = smoothAngle * (180 / Math.PI);
        this.element.style.transform = `rotate(${angleDeg}deg)`;
    }

    updatePosition(delta: number) {
        const friction = 0.2; 
        this.vx *= Math.pow(friction, delta);
        this.vy *= Math.pow(friction, delta);

        if (Math.abs(this.vx) < 0.01) this.vx = 0;
        if (Math.abs(this.vy) < 0.01) this.vy = 0;

        this.moveNormalized(this.vx * delta, this.vy * delta);
        this.updateColor();
        // sendPlayerData(this.toNetData());
    }

    public toNetData(): PlayerNetData {
        return {
            id: this.id,
            x: this.x,
            y: this.y,
            vx: this.vx,
            vy: this.vy,
            size: this.size,
            color: this.color,
            isOut: this.isOut
        };
    }

    public fromNetData(data: PlayerNetData) {
        this.x = data.x;
        this.y = data.y;
        this.vx = data.vx;
        this.vy = data.vy;
        this.size = data.size;
        this.color = data.color;
        this.isOut = data.isOut;
        this.updateRender();
    }

    public onResize() {
        this.updateRender();
    }
}