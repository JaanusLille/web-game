import type { PlayerNetData } from "./playerEntity";
import type { RoomEntity } from "./roomEntity";

export interface GlobalState {
    currentUsername: string,
    currentPage: string;
    currentRoom: RoomEntity | null,
    gameRooms:  Map<string, RoomEntity>;
    players: PlayerNetData[],
};

export const appState: GlobalState = {
    currentUsername: '',
    currentPage: "front-page",
    currentRoom: null,
    gameRooms: new Map(),
    players: [],
};