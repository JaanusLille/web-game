// Node.js WebSocket server (e.g. Socket.IO)

// Node.js WebSocket server (e.g. Socket.IO)// Node.js WebSocket server (e.g. Socket.IO)
import { Server } from "socket.io";
import { createServer } from "http";
import { players, addPlayer, handleInput, removePlayer, update } from "./playerManager";


const PORT = 3000;
const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow all origins (change this in production!)
    }
});

io.on("connection", (socket) => {
    console.log("Connected player ID:", socket.id)
    const backendPlayer = addPlayer(socket.id);
    //New player gets their own state
      socket.emit("current-player", {
        id: backendPlayer.id,
        x: backendPlayer.x,
        y: backendPlayer.y,
        vx: backendPlayer.vx,
        vy: backendPlayer.vy,
        speed: backendPlayer.speed,
        size: backendPlayer.size,
    });
    //New player gets existing players
    const existingPlayers = Object.values(players).filter(player => player.id !== socket.id);
    socket.emit("existing-players", existingPlayers.map(player => ({
        id: player.id,
        x: player.x,
        y: player.y,
        vx: player.vx,
        vy: player.vy,
        speed: player.speed,
        size: player.size,
    })));

    //Send new player to everybody else.
    socket.broadcast.emit("player-joined", {
        id: backendPlayer.id,
        x: backendPlayer.x,
        y: backendPlayer.y,
        vx: backendPlayer.vx,
        vy: backendPlayer.vy,
        speed: backendPlayer.speed,
        size: backendPlayer.size,
    });

    // Handle control updates
    socket.on("player-controls", (data) => {
        handleInput(socket.id, data);
    });

    //Disconnect broadcast
    socket.on("disconnect", () => {
        removePlayer(socket.id);
        socket.broadcast.emit("player-left", { id: socket.id });
    });

});

let lastTime = Date.now();
setInterval(() => {
    const now = Date.now();
    const delta = (now - lastTime) / 1000;
    lastTime = now;

    update(delta);

    io.emit("state-update", Object.values(players));
    console.log(Object.values(players))
}, 15);

httpServer.listen(PORT, () => {
    console.log(`Socket.IO server running on http://localhost:${PORT}`);
});
    