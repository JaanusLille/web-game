//Current players data that is to be sent to the backend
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


//Should have data of 4 different players
export interface GameStatePayLoad {
    players : PlayerNetData[]
}