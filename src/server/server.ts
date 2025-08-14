// Node.js WebSocket server (e.g. Socket.IO)
import { Server } from "socket.io";
import { createServer } from "http";

const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow all origins (change this in production!)
    }
});

interface PlayerNetData {
    id: string;
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    color: string;
    isOut: boolean;
}

const players: Record<string, PlayerNetData> = {};

// ---------------------------------------------------------------------
// BOTZ HIER: 
// Create 3 bot players
const botIds = ["bot1", "bot2", "bot3"];

botIds.forEach((id, index) => {
    players[id] = {
        id,
        x: 0.5 + 0.2 * Math.cos((index * 2 * Math.PI) / 3), // spread out
        y: 0.5 + 0.2 * Math.sin((index * 2 * Math.PI) / 3),
        vx: 0,
        vy: 0,
        size: 0.05,
        color: ["blue", "green", "yellow"][index],
        isOut: false
    };
});
// : BOTZ HIER
// ---------------------------------------------------------------------

// Receive player updates
io.on("connection", (socket) => {
    console.log(`Player connected: ${socket.id}`);

    socket.on("player:update", (data: PlayerNetData) => {
        players[data.id] = data;
    });

    socket.on("disconnect", () => {
        console.log(`Player disconnected: ${socket.id}`);
        // Optional: remove player by socket ID or player ID
        Object.keys(players).forEach((id) => {
            if (players[id].id === socket.id) {
                delete players[id];
            }
        });
    });
});

// Broadcast player data 60 times per second
setInterval(() => {
    // Move bots before emitting
    const t = Date.now() / 1000; // seconds

    botIds.forEach((id, i) => {
        const bot = players[id];
        const angle = t + i * 2; // offset angle for uniqueness

        const radius = 0.25;
        bot.x = 0.5 + radius * Math.cos(angle);
        bot.y = 0.5 + radius * Math.sin(angle);

        bot.vx = -radius * Math.sin(angle);
        bot.vy = radius * Math.cos(angle);
    });
    // console.log(players["bot1"]);


    io.emit("players:update", Object.values(players));
}, 1000 / 60);
// ~60 updates per second

const PORT = 3000;
httpServer.listen(PORT, () => {
    console.log(`Socket.IO server running on http://localhost:${PORT}`);
});
