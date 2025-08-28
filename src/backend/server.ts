// server.ts (single session only)

import { Server } from "socket.io";
import { createServer } from "http";
import { players, addPlayer, handleInput, removePlayer, update } from "./playerManager";
import { getStructuresNetData, updateStructures } from "./structureManager";
import { loadArena } from "./arenaStorage.ts/arenaLoader";
import { getCurrentState, setCurrentState } from "./gameManager";
import menuSockets from "./sockets/menuSockets";
import type { RoomEntity } from "../utils/serverStatus";

/////////////////////////////////////////////////////////////////////////////////////
// ONE ROOM ONLY
let sessionCounter = { value: 1 };

export const gameRooms: Map<string, RoomEntity> = new Map();
let activeRoomId: string | null = null; // only one session

/////////////////////////////////////////////////////////////////////////////////////
// SERVER CREATION
const PORT = 3000;
const httpServer = createServer();
const io = new Server(httpServer, {
  cors: { origin: "*" },
});

io.on("connection", (socket) => {
/////////////////////////////////////////////////////////////////////////////////////
// LOBBY SOCKETS
menuSockets(io, gameRooms, sessionCounter, socket);

/////////////////////////////////////////////////////////////////////////////////////
// GAME SOCKETS

  console.log("Connected:", socket.id);

  // Wait until "start-game-request" marks a room as active
  socket.on("start-game-request", (roomId: string) => {
    if (activeRoomId) {
      console.log("A game is already running.");
      return;
    }
    const room = gameRooms.get(roomId);
    if (!room) return;

    activeRoomId = roomId;

    // Load arena + set running
    loadArena("arena1");
    setCurrentState("running");

    // Add lobby players into game
    room.players.forEach((player) => {
      if (!players[player.id]) addPlayer(player.id);
            console.log("Emitting to", player.id, "socket exists?", io.sockets.sockets.has(player.id));
      
      const p = players[player.id]
      console.log("here", p)

      io.to(player.id).emit("current-player", p);
    });

    io.to(roomId).emit("start-game", {
      roomId,
      arena: "arena1",
      players: Object.values(players),
    });

    console.log(`Game started in room ${roomId}`);
  });

  // Gameplay input only if inside active room
  socket.on("player-controls", (data) => {
    if (activeRoomId && players[socket.id]) {
      handleInput(socket.id, data);
    }
  });

  socket.on("game-master-control", ({ action }) => {
    if (!activeRoomId) return;

    switch (action) {
      case "pause":
        setCurrentState(getCurrentState() === "running" ? "paused" : "running");
        break;
    }
  });

  socket.on("disconnect", () => {
    if (players[socket.id]) {
      removePlayer(socket.id);
      socket.broadcast.emit("player-left", { id: socket.id });
    }
  });
});

/////////////////////////////////////////////////////////////////////////////////////
// GAME LOOP
let lastTime = Date.now();
setInterval(() => {
  if (!activeRoomId || getCurrentState() !== "running") return;

  const now = Date.now();
  const delta = (now - lastTime) / 1000;
  lastTime = now;

  update(delta);
  updateStructures(delta);

  io.to(activeRoomId).emit("state-update", {
    players: Object.values(players),
    structures: getStructuresNetData(),
  });
}, 15);

/////////////////////////////////////////////////////////////////////////////////////
// START SERVER
httpServer.listen(PORT, () => {
  console.log(`Socket.IO server running on http://localhost:${PORT}`);
});
