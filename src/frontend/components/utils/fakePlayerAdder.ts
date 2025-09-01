
import { io } from 'socket.io-client';

export function addFakePlayerToRoom(roomId: string, playerName: string) {
    console.log(`[Mock Client] Simulating a new player joining: ${playerName}`);
    
    // Create a new, temporary socket connection for the fake player.
    const fakePlayerSocket = io('http://localhost:3000', {});

    fakePlayerSocket.on('connect', () => {
        console.log(`[Mock Client] Fake player "${playerName}" connected.`);
        fakePlayerSocket.emit("name-validation-and-join-request", roomId, playerName);
        
        setTimeout(() => {
            fakePlayerSocket.disconnect();
        }, 50000);
    });
    
    fakePlayerSocket.on('connect_error', (err) => {
        console.error(`[Mock Client] Failed to connect for "${playerName}":`, err.message);
    });
}