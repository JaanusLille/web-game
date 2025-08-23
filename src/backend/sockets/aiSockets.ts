// Future ai players could perhaps be here with its own sockets?

import { Server, Socket } from "socket.io"

export default function aiSockets(io: Server) {
    io.on("connection", (socket: Socket) => {
        console.log("ai Sockets connected")
    })
}