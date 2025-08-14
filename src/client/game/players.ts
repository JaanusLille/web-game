import type { PlayerNetData } from "./network/playerNetData";
import { sendPlayerData } from "../network/network";

export class Player {
    public element: HTMLDivElement;

    //Normalized values to make UI more resoponsive
    public nx: number; // normalized x (0–1)
    public ny: number; // normalized y (0–1)
    public nsize: number; // normalized size (0–1 of container width)
    
    // public x: number;
    // public y: number;
    public vx: number = 0;
    public vy: number = 0;
    public id: string;
    public color: string;
    public size: number;
    
    public isOut: boolean = false;
    private lastAngleRad = 0;

    constructor(id: string, nx: number, ny: number, color: string) {
        this.id = id;
        this.nx = nx;
        this.ny = ny;
        this.color = color;
        this.size = 0;
        this.nsize = 0.09;

        this.element = document.createElement('div')
        this.element.className = 'player-character'
        this.element.style.backgroundColor = this.color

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

        const px = this.nx * rect.width;
        const py = this.ny * rect.height;
        const sizePx = this.nsize * rect.width; // use width to scale size

        this.element.style.left = `${px - sizePx / 2}px`;
        this.element.style.top = `${py - sizePx / 2}px`;
        this.element.style.width = `${sizePx}px`;
        this.element.style.height = `${sizePx}px`;
    }

    setPositionNormalized(nx: number, ny: number) {
        this.nx = nx;
        this.ny = ny;
        this.updateRender();
    }

    setSizeNormalized(nsize: number) {
        this.nsize = nsize;
        this.updateRender();
    }

    moveNormalized(dnx: number, dny: number) {
        this.nx += dnx;
        this.ny += dny;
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
        sendPlayerData(this.toNetData());
    }

    public toNetData(): PlayerNetData {
        return {
            id: this.id,
            x: this.nx,
            y: this.ny,
            vx: this.vx,
            vy: this.vy,
            size: this.nsize,
            color: this.color,
            isOut: this.isOut
        };
    }

    public fromNetData(data: PlayerNetData) {
        this.nx = data.x;
        this.ny = data.y;
        this.vx = data.vx;
        this.vy = data.vy;
        this.nsize = data.size;
        this.color = data.color;
        this.isOut = data.isOut;
        this.updateRender();
    }

    public onResize() {
        this.updateRender();
    }
}