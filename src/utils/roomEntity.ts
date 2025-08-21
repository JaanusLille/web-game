import type { GameState } from "../frontend/client/game/state/gameState";
import type { PlayerEntity } from "./playerEntity";

export class roomEntity {
    id: string;
    name: string;
    players: PlayerEntity[] = [];
    status: GameState = 'menu';
    constructor (id: string, name: string) {
        this.id = id;
        this.name = name;
    }
}
