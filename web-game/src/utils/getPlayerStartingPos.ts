// MOVE TO GAME FOLDER IF NOT NEEDED GLOBALLY!


export function getPlayerStartingPosition({ index, arenaSize, playerSize }: { index: number; arenaSize: number; playerSize: number;}) {
  
  const offsetFromWall = arenaSize * 0.24; // distance from wall to player edge
  const halfSize = playerSize / 2;

  const positions = [
    { x: offsetFromWall + halfSize, y: offsetFromWall + halfSize }, // Top-left center
    { x: arenaSize - offsetFromWall - halfSize, y: offsetFromWall + halfSize }, // Top-right center
    { x: offsetFromWall + halfSize, y: arenaSize - offsetFromWall - halfSize }, // Bottom-left center
    { x: arenaSize - offsetFromWall - halfSize, y: arenaSize - offsetFromWall - halfSize }, // Bottom-right center
  ];

  return positions[index];
}