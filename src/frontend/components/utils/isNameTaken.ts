import type { RoomEntity } from "../../../utils/serverStatus";

export function isNameTaken(gameRooms:Map<string,RoomEntity>, newName: string): boolean {
  const existingNames = new Set<string>();

  for (const room of gameRooms.values()) {
    for (const player of room.players) {
        existingNames.add(player.name);
    }
  }

  return existingNames.has(newName);
}