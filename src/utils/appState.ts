import type { GameState } from "../frontend/client/game/state/gameState";
import type { PlayerNetData } from "./playerEntity";
import type { RoomEntity } from "./serverStatus";

export interface GlobalState {
    currentUsername: string,
    currentPage: string;
    currentRoom: RoomEntity | null,
    gameRooms:  Map<string, RoomEntity>;
    players: PlayerNetData[],
    gameState: GameState | null,
};

export const appState: GlobalState = {
    currentUsername: "Player",
    currentPage: "front-page",
    currentRoom: null,
    gameRooms: new Map(),
    players: [],
    gameState: null,
};