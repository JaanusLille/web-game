import type { GameState } from "../frontend/client/game/state/gameState";
import type { PlayerEntity } from "./playerEntity";

// This was originally for frontend, but is now moot.
// Can be refactored to be used in backend for data transformation and processing.

export class ServerEntity {
    sessionsCounter: number = 0;
}

export class RoomEntity {
    id: string;
    roomName: string;
    hostId: string;
    players: PlayerEntity[] = [];
    status: GameState = 'menu';
    constructor (id: string, name: string, hostId: string) {
        this.id = id;
        this.roomName = name;
        this.hostId = hostId;
    }
}

export class ServerStatus {
    activeSessions: ServerEntity;
    gameRooms: Record<string, RoomEntity>;

    constructor() {
        this.activeSessions = new ServerEntity();
        this.gameRooms = {};
    }
}