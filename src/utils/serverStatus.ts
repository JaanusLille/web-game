import type { GameState } from "../frontend/client/game/state/gameState";
import type { PlayerNetData } from "./playerEntity";

// This was originally for frontend, but is now moot.
// Can be refactored to be used in backend for data transformation and processing.

export interface ServerEntity {
    sessionsCounter: number;
}

export interface RoomEntity {
    id: string;
    roomName: string;
    hostId: string;
    players: PlayerNetData[];
    status: GameState;
}

export interface ServerStatus {
    activeSessions: ServerEntity;
    gameRooms: Map<string, RoomEntity>;
}