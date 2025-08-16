// Node.js WebSocket server (e.g. Socket.IO)
import { Server } from "socket.io";
import { createServer } from "http";
import type { PlayerInputData, PlayerNetData } from "../../src/client/game/network/playerNetData";

const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow all origins (change this in production!)
    }
});
const inputMap: Record<string, PlayerInputData> = {};
const players: Record<string, PlayerNetData> = {};

function updateAllPlayerPositions(delta: number) {
    const friction = 0.2;
    const speed = 0.4; // or something based on arena size

    for (const id in players) {
        const player = players[id];
        const input = inputMap[id];

        if (!input || input.isBursting) continue;

        // Example: aim toward mouse if moving
        if (input.isMoving) {
            // console.log("---- MOVE DEBUG ----");
            // console.log(`Player ID: ${id}`);
            // console.log(`Player Position (x, y): ${player.x.toFixed(3)}, ${player.y.toFixed(3)}`);
            // console.log(`Mouse Target (x, y): ${input.mouseX.toFixed(3)}, ${input.mouseY.toFixed(3)}`);

            const angle = Math.atan2(
                input.mouseY - player.y,
                input.mouseX - player.x
            );

            // console.log(`Angle (radians): ${angle.toFixed(3)}`);
            // console.log(`Velocity (vx, vy): ${Math.cos(angle).toFixed(3)}, ${Math.sin(angle).toFixed(3)}`);


            player.vx = Math.cos(angle) * speed;
            player.vy = Math.sin(angle) * speed;
        }

        if (player.isOut) {
            player.vx = 0;
            player.vy = 0;
            continue; // Don’t update movement
        }


        // Apply friction and update position
        player.vx *= Math.pow(friction, delta);
        player.vy *= Math.pow(friction, delta);

        if (Math.abs(player.vx) < 0.01) player.vx = 0;
        if (Math.abs(player.vy) < 0.01) player.vy = 0;

        player.x += player.vx * delta;
        player.y += player.vy * delta;

        player.x = Math.max(0, Math.min(1, player.x));
        player.y = Math.max(0, Math.min(1, player.y));
    }
}


io.on("connection", (socket) => {
    console.log(`Player connected: ${socket.id}`);

    socket.on("player:input", (input: PlayerInputData) => {
        inputMap[input.id] = input;

        // Create a new player object if one doesn't exist
        if (!players[input.id]) {
            players[input.id] = {
                id: input.id,
                x: 0.5,
                y: 0.5,
                vx: 0,
                vy: 0,
                size: 0.05,
                color: "red",
                isOut: false
            };
        }
    });


    socket.on("disconnect", () => {
        console.log(`Player disconnected: ${socket.id}`);
        // Optional cleanup if you map socket.id to player.id
    });
});


let lastUpdateTime = Date.now();
// Broadcast player data 60 times per second
setInterval(() => {
    const now = Date.now();
    const delta = (now - lastUpdateTime) / 1000;
    lastUpdateTime = now;

    updateAllPlayerPositions(delta);

    io.emit("players:update", Object.values(players));
}, 1000 / 60); // 60 inputs per second

const PORT = 3000;
httpServer.listen(PORT, () => {
    console.log(`Socket.IO server running on http://localhost:${PORT}`);
});