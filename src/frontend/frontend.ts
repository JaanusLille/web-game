import { startGame } from "./client/game/state/startGame";
import { connectSocket, socket } from "./client/network/socket";

connectSocket()

const app = document.getElementById('app') as HTMLDivElement;

const pageHistory: string[] = [];

//// TESTING

interface Player {
    id:string;
    name:string;
}
interface Room {
    roomId:string;
    hostId:string;
    players: Player[];
    status:string;
}

let sessionCounter: number = 1;

let gameRooms: Room[] = [{
        roomId: "session1",
        hostId: "Mike",
        players: [{
            id: "Mike",
            name: "Mike",
        }],
        status: "waiting",
    },
    {
        roomId: "session2",
        hostId: "Joe",
        players: [{
            id: "Joe",
            name: "Joe",
        }],
        status: "waiting",
    }];

    console.log("Game sessions being hosted by backend: " + gameRooms.length)
//// TESTING

async function renderPage(pageName: string, addToHistory: boolean = true, roomId?: string) {
    app.innerHTML = '';

    //Check if the requested page is already written in history, if it isn't, record it
    if (addToHistory && pageHistory[pageHistory.length - 1] !== pageName) {
        pageHistory.push(pageName);
    }

    let newPageElement: HTMLDivElement;

    switch (pageName) {
        case 'front-page':
            newPageElement = await createFrontPage();
            break;
        case 'singleplayer-lobby':
            newPageElement = await createSingleplayerLobby();
            break;
        case 'session-browser':
            newPageElement = await createSessionBrowser()
            break;
        case 'multiplayer-lobby':
            if (!roomId) {
                throw new Error("Cannot render multiplayer lobby without a roomId.");
            }
            newPageElement = await createMultiplayerLobby(roomId);
            break;
        case 'game':
            newPageElement = await prepareGameHTML();
            break;
        case 'tutorial':
            newPageElement = await createTutorial();
            break;
        case 'settings':
            newPageElement = await createSettings();
            break;
        default:
            newPageElement = await createFrontPage();
    }

    app.appendChild(newPageElement);
    
    if (pageName === 'game') {
        console.log("Page game called")
        loadGame();
    }
}

async function fetchHTML(componentName: string) {
  let response: Response = await fetch(`/src/frontend/components/${componentName}.html`);
  let responseText: string = await response.text();

  return responseText
}

function goBack() {
    if (pageHistory.length > 1) {
        pageHistory.pop();

        const previousPage = pageHistory[pageHistory.length-1];
        renderPage(previousPage, false);
    } else {
        renderPage('front-page', false);
    }
}
async function createFrontPage(): Promise<HTMLDivElement> {

    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('front-page');

    const testButton = tempDiv.querySelector('.test-game-btn') as HTMLButtonElement;
    testButton.addEventListener('click', async  () => {
        await renderPage('game');
        loadGame();
    });

    const singleplayerButton = tempDiv.querySelector('.singleplayer-lobby-btn') as HTMLButtonElement;
    singleplayerButton.addEventListener('click', () => {
        renderPage('singleplayer-lobby');
    });

    const multiplayerButton = tempDiv.querySelector('.multiplayer-lobby-btn') as HTMLButtonElement;
    multiplayerButton.addEventListener('click', () => {
        renderPage('session-browser');
    });

    const tutorialButton = tempDiv.querySelector('.tutorial-btn') as HTMLButtonElement;
    tutorialButton.addEventListener('click', () => {
        renderPage('tutorial');
    });

    return tempDiv
}

async function createSingleplayerLobby(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');

    return tempDiv;
}

async function createMultiplayerLobby(roomId: string): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('lobby-container');

    const currentRoom = (gameRooms.find(room => room.roomId === roomId));

    let isCurrentPlayerHost = currentRoom?.hostId === socket.id;

    const playerCountDiv = tempDiv.querySelector('#player-count') as HTMLButtonElement;
    console.log(currentRoom?.players);
    playerCountDiv.textContent = currentRoom?.players.length + "/4 players";
    const playerList = tempDiv.querySelector('#player-list') as HTMLButtonElement;


    currentRoom?.players.forEach(player => {
        const playerCard = document.createElement("div")
        playerCard.classList.add("player")
        
            const playerName = document.createElement("div")
            playerName.textContent = player.name;
            if(isCurrentPlayerHost) {
                const removePlayer = document.createElement("button")
                removePlayer.innerHTML = "X";
                removePlayer.classList.add("remove-player");
            }
            playerCard.appendChild(playerName);

        playerList.appendChild(playerCard);
    })

    const addButton = document.createElement('button')
    addButton.textContent = "Add test player"
    addButton.addEventListener('click', () => {
        handleJoinRoom(roomId);
    })

    const lobbyTopSection = tempDiv.querySelector(".top-section");
    lobbyTopSection?.appendChild(addButton);
    
    //Additional check for the back button to ensure a better user experience
    const backButton = tempDiv.querySelector('.back-btn') as HTMLButtonElement;
    backButton.addEventListener('click', (event) => {
        event.stopPropagation();
        
        if(isCurrentPlayerHost) {
            const confirmLeave = confirm("Are you sure you want to leave? This will delete the room.")
            if (confirmLeave) {
                handleRoomDeletion(roomId)
                goBack()
            }
        } else {
            goBack()
        }
    })

    return tempDiv;
}

async function createSessionBrowser(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('session-browser');
    
    gameRooms.forEach(room => {
        const sessionCard = document.createElement('div')
        sessionCard.id = room.roomId
        sessionCard.classList.add("session");

            const sessionName = document.createElement('div');
            sessionName.textContent = room.roomId

            const playerAmount = document.createElement('div');
            playerAmount.classList.add("players-in-session");
            playerAmount.textContent = room.players.length + "/4 players";

            const roomStatus = document.createElement('div');
            roomStatus.classList.add('session-status');
            roomStatus.textContent = room.status;

            const joinButton = document.createElement('button');
            joinButton.classList.add('join-session-btn');
            joinButton.textContent = "Join";
            if (room.players.length === 4) {
                joinButton.classList.add('disabled');
                joinButton.disabled = true;
            } else {
                joinButton.classList.remove('disabled');
                joinButton.disabled = false;
            }

            joinButton.addEventListener('click',  () => {
                handleJoinRoom(room.roomId);
            })

        sessionCard.appendChild(sessionName);
        sessionCard.appendChild(playerAmount);
        sessionCard.appendChild(roomStatus);
        sessionCard.appendChild(joinButton);

        const sessionList = tempDiv.querySelector("#session-list");
        sessionList?.appendChild(sessionCard);
    })

    const createButton = tempDiv.querySelector('#create-session-btn') as HTMLButtonElement;
    createButton.addEventListener('click', () => {
        if (!socket.connected) {
            return
        }
        console.log("Create clicked")
        socket.emit('createRoom', socket.id)
        let hostId: string;

        if (socket.id) {
            hostId = socket.id;
        } else {
            console.error('Socket not connected yet, cannot get host ID.');
        }
        // Mocking backend behavior
        setTimeout(() => {
            handleRoomCreated(hostId)
        }, 500)
        
    });

    const refreshButton = tempDiv.querySelector('#refresh-session-list-btn') as HTMLButtonElement;
    refreshButton.addEventListener('click',  () => {
        //socket.emit('session-list-request');
        // socket.on('sessions-update', () => {
            
        // })
    });

    return tempDiv;
}

async function createTutorial(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('tutorial');

    return tempDiv;
}

async function createSettings(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('settings');

    return tempDiv;
}

async function prepareGameHTML(): Promise<HTMLDivElement> {
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = await fetchHTML('game');

    return tempDiv;
}

async function loadGame() {
    startGame();
}

function pauseGame() {
    console.log("Game is now paused.");
}

function resumeGame() {
    console.log("Game is now resumed.");
}

function quitGame() {
    console.log("Player quit the game")
}

// Initial load + Global buttons

app.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('back-btn')) {
        // Call a function to navigate back
        goBack();
    }
});
// This will probably be have to be made local to avoid rendering in-game or otherwise another settings btn would need to be made
app.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('settings-btn')) {
        renderPage('settings')
    }
});
// It is probably best not to have a global game start, since we will be adding modifiers and other constraints
app.addEventListener('click', async (event) => {
    const target = event.target as HTMLElement;
    if (target.classList.contains('start-btn')) {
        await renderPage('game');
        startGame();
    }
});

document.addEventListener('keydown', (event) => {
    const pauseModal = document.getElementById('pause-modal');
    const winscreenModal = document.getElementById('winscreen-modal');

    if (event.key === 'Escape' && pauseModal) {
        event.preventDefault();
        event.stopPropagation();

        pauseModal.classList.toggle('hidden');
        if (pauseModal.classList.contains('hidden')) {
            resumeGame();
        } else {
            pauseGame();
        }
    }

    // if (event.ctrlKey && winscreenModal) {
    //     event.preventDefault();
    //     event.stopPropagation();

    //     winscreenModal.classList.toggle('hidden');
    //     if (winscreenModal.classList.contains('hidden')) {
    //         resumeGame();
    //     } else {
    //         pauseGame();
    //     }
    // }
});

// socket.on('roomCreated', name => {
//     console.log("Room created received")
//         renderPage('multiplayer-lobby')
//         gameRooms.push({
//             roomId:"Session " + sessionCounter,
//             hostId: name,
//             players: [],
//         })
//         sessionCounter++;
//         console.log("Room created, rooms available: " + gameRooms.length)
//     });


renderPage('front-page');
