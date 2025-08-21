import type { Player } from "../utils/player-client";
import { socket } from "../../network/socket";

export type ControlState = {
  mouseX: number;
  mouseY: number;
  isCharging: boolean;
  isBursting: boolean;
  chargeStart: number;
  isMoving: boolean;
  burstApplied: boolean;
};

export const controlStates: Record<string, ControlState> = {};
//------------------------------------------------------------------------------
export function emitControlState(playerId: string, state: ControlState) {
  if (!socket.connected) return;

  const chargeDuration = state.isCharging
    ? Date.now() - state.chargeStart
  : 0;

  socket.emit("player-controls", {
    id: playerId,
    mouseX: state.mouseX,
    mouseY: state.mouseY,
    isCharging: state.isCharging,
    isBursting: state.isBursting,
    isMoving: state.isMoving,
    chargeDuration,
  });
}

export function startControlEmitter(playerId: string, state: ControlState, interval = 50) {
  return setInterval(() => emitControlState(playerId, state), interval);
}


//------------------------------------------------------------------------------
export function setupControls(player: Player) {
  const state: ControlState = {
    mouseX: 0,
    mouseY: 0,
    isCharging: false,
    isBursting: false,
    chargeStart: 0,
    isMoving: false,
    burstApplied: false,
    
  };

  controlStates[player.id] = state;
  const emitter = startControlEmitter(player.id, state);
  document.addEventListener("mousemove", (e) => {
    const arena = document.getElementById("game-container");
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    state.mouseX = (e.clientX - rect.left)/ rect.width;
    state.mouseY = (e.clientY - rect.top)/ rect.height;

    state.mouseX = Math.max(0, Math.min(1, state.mouseX));
    state.mouseY = Math.max(0, Math.min(1, state.mouseY));
  });

  document.addEventListener("mousedown", (e) => {
    if (e.button === 0) state.isMoving = true;
  });

  document.addEventListener("mouseup", (e) => {
    if (e.button === 0) state.isMoving = false;
  });

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" && !state.isCharging) {
      state.isCharging = true;
      state.chargeStart = Date.now();
    }
  });

  document.addEventListener("keyup", (e) => {
    if (e.code === "Space" && state.isCharging) {
      state.isCharging = false;
      state.isBursting = true;

      // Burst ends after a short timeout
      setTimeout(() => {
        state.isBursting = false;
        state.burstApplied = false;
      }, 600);
    }
  });

  return state;
}
