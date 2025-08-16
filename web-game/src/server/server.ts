// Node.js WebSocket server (e.g. Socket.IO)

// Node.js WebSocket server (e.g. Socket.IO)// Node.js WebSocket server (e.g. Socket.IO)
import { Server } from "socket.io";
import { createServer } from "http";
import { addPlayer, handleInput, removePlayer, update } from "./game";


const PORT = 3000;
const httpServer = createServer();
const io = new Server(httpServer, {
    cors: {
        origin: "*", // Allow all origins (change this in production!)
    }
});

io.on("connection", (socket) => {
    
socket.on("spawnPlayer", ({ id, x, y }) => {
    addPlayer(id, x, y);
});

    socket.on("playerInput", (data) => {
        // console.log(data)
        handleInput(socket.id, data);
    });

    socket.on("disconnect", () => {
        removePlayer(socket.id);
    });

});

setInterval(() => {
  const snapshot = update(1 / 60); // delta = 1/60 sec
  io.emit("state", snapshot);
  console.log(snapshot)
}, 5000);

httpServer.listen(PORT, () => {
    console.log(`Socket.IO server running on http://localhost:${PORT}`);
});
