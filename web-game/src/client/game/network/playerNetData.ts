export interface PlayerNetData {
    id: string
    x: number
    y: number
    vx: number
    vy: number
    size: number
    color: string
    isOut: boolean
}

export interface GameStatePayLoad {
    players : PlayerNetData[]
}