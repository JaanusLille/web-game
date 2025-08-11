import type { PlayerNetData } from "./network/playerNetData";

export class Player {
    public element: HTMLDivElement;
    public x: number;
    public y: number;
    public vx: number = 0;
    public vy: number = 0;
    public id: string;
    public color: string;
    public size: number;
    public isOut: boolean = false;

    constructor(id: string, x: number, y: number, color: string) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.color = color;
        this.size = 0;

        this.element = document.createElement('div')
        this.element.className = 'player'
        this.element.style.backgroundColor = this.color
        this.setPosition(x, y);

        document.getElementById('game-container')?.appendChild(this.element)
    }

    setPosition(x: number, y: number) {
        this.x = x
        this.y = y
        this.element.style.left = `${x}px`
        this.element.style.top = `${y}px`
    }

    setSize(size: number){
        this.size = size; 
        this.element.style.width = `${size}px`
        this.element.style.height = `${size}px`
    }

    move(dx: number, dy: number) {
        this.setPosition(this.x + dx, this.y + dy)
    }

    updateColor() {
    if (this.isOut) {
        this.element.style.backgroundColor = 'gray'
    } else {
        this.element.style.backgroundColor = this.color
    }
    }

    updatePosition(delta: number) {

        const friction = 0.2; 
        this.vx *= Math.pow(friction, delta);
        this.vy *= Math.pow(friction, delta);


        if (Math.abs(this.vx) < 0.01) this.vx = 0;
        if (Math.abs(this.vy) < 0.01) this.vy = 0;

        const dx = this.vx * delta
        const dy = this.vy * delta
        this.move(dx, dy)
        this.updateColor() //Temporally placed here, MOVE LATER!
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
        this.setPosition(this.x, this.y);
        this.setSize(this.size);
        // this.updateColor()
    }
}