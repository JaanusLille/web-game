
export type GameState = /*starting? |*/"running" | "paused" | "quit" | "restarting";

let currentState: GameState = "paused";

export function getCurrentState(): GameState {
  return currentState;
}

export function setCurrentState(state: GameState): void {
  currentState = state;
}