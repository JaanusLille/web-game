import { getCurrentState } from "../state/gameState";
import { updateSingleplayerTimer, getSingleplayerTimeLeft, updateSingleplayerGameLogic } from "../state/singlePlayerManager.ts";
import { frontendPlayers } from "../game";
import { getGameMode } from "../mode/gameMode";
import { updatePlayerControls } from "../controls";
import { updateAIPlayer } from "../ai/index";

let animationFrameID: number | null = null;
let lastTimeStamp = 0;
let clockPrimed = false;
let resizeBound = false;
let fps = 0;
let dbgFrameCount = 0;

function gameLoop(timestamp: number) {
    const state = getCurrentState();

    // Always update timer UI even when paused
    if (getGameMode() === "singleplayer") {
        const timerText = document.getElementById("timer-text");
        if (timerText) {
            const timeLeft = Math.ceil(getSingleplayerTimeLeft());
            timerText.textContent = `${timeLeft}`;
        }
    }

    if (state !== "playing") {
        lastTimeStamp = timestamp;
        clockPrimed = false; 
        animationFrameID = requestAnimationFrame(gameLoop);
        return;
    }

    if (!clockPrimed) {
        lastTimeStamp = timestamp;
        clockPrimed = true;
        dbgFrameCount = 0;
        animationFrameID = requestAnimationFrame(gameLoop);
        return;
    }

    const rawDelta = (timestamp - lastTimeStamp) / 1000;
    const delta = Math.min(Math.max(rawDelta, 0), 0.033);
    lastTimeStamp = timestamp;
    fps = delta > 0 ? (1 / delta) : 0;

    // DELTA DEBUG
    // ---------------------------------------------------------
    // const rawDeltaSec = (timestamp - lastTimeStamp) / 1000;
    // if (dbgFrameCount < 5) {
    //     console.log(`frame=${dbgFrameCount} rawDelta=${rawDeltaSec.toFixed(3)}s state=${state}`);
    // }
    // dbgFrameCount++;
    // ---------------------------------------------------------

    updatePlayerControls();

    // Singleplayer logic
    if (getGameMode() === "singleplayer") {
        for (const id in frontendPlayers) {
            const player = frontendPlayers[id];
            if (id.startsWith("ai")) {
                updateAIPlayer(player, delta);
            }
        }

        updateSingleplayerGameLogic(delta);
        updateSingleplayerTimer(); // Only ticks while playing
    }

    animationFrameID = requestAnimationFrame(gameLoop);

    if (!resizeBound) {
        resizeBound = true;
        window.addEventListener("resize", () => {
            Object.values(frontendPlayers).forEach(p => p.onResize());
        });
    }
}

window.addEventListener("resize", () => {
    Object.values(frontendPlayers).forEach(p => p.onResize());
});

export function startGameLoop() {
    if (animationFrameID !== null) {
        return;
    }
    // console.log("startGameLoop called");
    clockPrimed = false;
    lastTimeStamp = 0;
    animationFrameID = requestAnimationFrame(gameLoop);
}

export function cancelAnimationLoop() {
    // console.log("cancelAnimationLoop called, id=", animationFrameID);
    if (animationFrameID !== null) {
        cancelAnimationFrame(animationFrameID);
        animationFrameID = null;
    }
    clockPrimed = false;
}