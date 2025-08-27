import { addStructure } from "../structureManager";


function arenaOne() {
    
    const rectCirclesR = 0.030
    const centerBodySpeed = -Math.PI/4 
    const radiusFromCenter = 0.23

        addStructure("center-rect1", {
        type: "rectangle",
        x: 0.5,
        y: 0.5,
        width: 0.025,
        height: 0.3,
        angle: 0,
        rotationSpeed: centerBodySpeed, //Math.pi = 180°/sec
    });
    addStructure("center-rect2", {
        type: "rectangle",
        x: 0.5,
        y: 0.5,
        width: 0.3,
        height: 0.025,
        angle: 0,
        rotationSpeed: centerBodySpeed, //Math.pi = 180°/sec
    });
    addStructure("orbiting-circle-top", {
        type: "circle",
        radius: rectCirclesR,
        orbitRadius: radiusFromCenter,    // same as before
        centerX: 0.5,
        centerY: 0.5,
        angle: -Math.PI / 2,  // upward (top end)
        rotationSpeed: centerBodySpeed,
    });

    addStructure("orbiting-circle-bottom", {
        type: "circle",
        radius: rectCirclesR,
        orbitRadius: radiusFromCenter,
        centerX: 0.5,
        centerY: 0.5,
        angle: Math.PI / 2,   // downward (bottom end)
        rotationSpeed: centerBodySpeed,
    });

        // horizontal rectangle ends → left & right
    addStructure("orbiting-circle-left", {
        type: "circle",
        radius: rectCirclesR,
        orbitRadius: radiusFromCenter,
        centerX: 0.5,
        centerY: 0.5,
        angle: Math.PI,       // left end
        rotationSpeed: centerBodySpeed,
    });

    addStructure("orbiting-circle-right", {
        type: "circle",
        radius: rectCirclesR,
        orbitRadius: radiusFromCenter,
        centerX: 0.5,
        centerY: 0.5,
        angle: 0,             // right end
        rotationSpeed: centerBodySpeed,
    });
}


export const Arenas: Record<string, () => void> = {
  arena1: arenaOne,
//   arena2: arenaTwo,
};