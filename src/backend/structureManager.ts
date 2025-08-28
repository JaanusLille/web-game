import { StructureEntity } from "../utils/structureEntity";
import type { StructureOptions } from "../utils/structureEntity";
import { getCurrentState } from "./gameManager";
import { players } from "./playerManager";

export const structures : Record<string, StructureEntity> = {}

// const centerRectanglePosition = {x: 0.5, y: 0.5}

/**Add individual structure */
export function addStructure(id: string, options: Omit<StructureOptions, "id">) {
  const structure = new StructureEntity({ id, ...options });
  structures[id] = structure;
  return structure;
}

/**Destrpy structure by id */
export function destroyStructures(id: string) {
    if (structures[id]) {
        delete structures[id];
    }
}

/**Update structures accordingly to the updated values */
export function updateStructures(delta: number){
  if(getCurrentState() === 'running'){
    for (const structure of Object.values(structures)) {
        structure.update(delta);
    }
  }
}
/**Check if player is colliding with any structure, if it does, returns a collision normal nx and ny and penetration depth
 * if there is no collision, it returns null.
 * 
 * Function loops through all active structures, calls getCollisionNormal from StructureEntity.ts
 * 
 * If collision is found, it exits early
 */
export function getPlayerStructureCollision(playerId: string): { nx: number; ny: number; penetration: number } | null {
  const player = players[playerId];
  if (!player) return null;

  for (const structure of Object.values(structures)) {
    const normalData = structure.getCollisionNormal({
      x: player.x,
      y: player.y,
      size: player.size
    });
    if (normalData) return normalData; // early exit on first collision
  }

  return null;
}

export function getStructuresNetData() {
    return Object.values(structures).map((structure) => ({
            id: structure.id,
            type: structure.type,
            x: structure.x,
            y: structure.y,
            angle: structure.angle,
            rotationSpeed: structure.rotationSpeed,
            radius: structure.radius,
            width: structure.width,
            height: structure.height,
            orbitRadius: structure.orbitRadius,
            isActive: structure.isActive,
    }));
}