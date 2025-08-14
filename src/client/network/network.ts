import { socket } from "./socket";
import type { PlayerInputData, PlayerNetData  } from "../game/network/playerNetData";

// export function sendPlayerData(playerData: PlayerInputData) {
export function sendPlayerData(playerData: PlayerNetData) {
  socket.emit("player:update", playerData);
}

export function listenForPlayersUpdate(callback: (data: PlayerNetData[]) => void) {
  socket.on("players:update", callback);
}