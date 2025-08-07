

export class Player {
    public element: HTMLDivElement;
    public x: number;
    public y: number;
    public vx: number = 0;
    public vy: number = 0;
    public id: string;
    public color: string;

    constructor(id: string, x: number, y: number, color: string) {
        this.id = id;
        this.x = x;
        this.y = y;
        this.color = color;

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
        this.element.style.width = `${size}px`
        this.element.style.height = `${size}px`
    }

    move(dx: number, dy: number) {
        this.setPosition(this.x + dx, this.y + dy)
    }

    updatePosition(delta: number) {
        const dx = this.vx * delta
        const dy = this.vy * delta
        this.move(dx, dy)
    }
}