import type { PlayerNetData } from "./playerEntity";
import type { RoomEntity } from "../backend/types";

export interface GlobalState {
    currentUsername: string,
    currentPage: string;
    currentRoom: RoomEntity | null,
    players: PlayerNetData[],
    gameRooms:  Map<string, RoomEntity>,
    soundVolume: number,
};

// Gamerooms should be a DTO from backend instead
export const appState: GlobalState = {
    currentUsername: '',
    currentPage: "front-page",
    currentRoom: null,
    gameRooms: new Map(),
    players: [],
    soundVolume: 0.50,
};