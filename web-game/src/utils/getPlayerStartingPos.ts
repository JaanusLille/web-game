export function getPlayerStartingPosition(index: number, arenaSize: number, playerSize: number) {
  const offset = arenaSize * 0.23;

  const positions = [
    { x: offset, y: offset }, // Top-left
    { x: arenaSize - playerSize - offset, y: offset }, // Top-right
    { x: offset, y: arenaSize - playerSize - offset }, // Bottom-left
    { x: arenaSize - playerSize - offset, y: arenaSize - playerSize - offset }, // Bottom-right
  ];

  return positions[index];
}