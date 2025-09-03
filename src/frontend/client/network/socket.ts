import { io, Socket } from "socket.io-client";

const URL = "https://ca007e6198cb.ngrok-free.app";
// BACKEND SERVER URL
export const socket: Socket = io(URL, {
  autoConnect: false, 
  transports: ["websocket"], 
});


export function connectSocket() {
  if (!socket.connected) socket.connect()
}


export function disconnectSocket() {
  if (socket.connected) socket.disconnect()
}