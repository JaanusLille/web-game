import { socket } from "../../client/network/socket";

export function initModalListeners () {

        document.addEventListener('keydown', (event) => {
            const pauseModal = document.getElementById('pause-modal');
            const winscreenModal = document.getElementById('winscreen-modal');

            if (event.key === 'Escape' && pauseModal) {
                event.preventDefault();
                event.stopPropagation();

                pauseModal.classList.toggle('hidden');
                if (pauseModal.classList.contains('hidden')) {
                    console.log("Resume game")
                } else {
                    console.log("Pause game")
                }
            }

            if (event.key.toUpperCase() === 'T' && winscreenModal) {
                event.preventDefault();
                event.stopPropagation();

                winscreenModal.classList.toggle('hidden');
                if (winscreenModal.classList.contains('hidden')) {
                    console.log("Resume game")
                } else {
                    console.log("Pause game")
                }
            }
        });

        socket.on("pause", () => {
             const pauseModal = document.getElementById('pause-modal');/**Why can't i move it out from here? */
            const winscreenModal = document.getElementById('winscreen-modal'); /**Why can't i move it out from here? */
            console.log("opening pause modal", winscreenModal)
            if (pauseModal){
                pauseModal.classList.toggle('hidden');
                if (pauseModal.classList.contains('hidden')) {
                    console.log("Resume game")
                } else {
                    console.log("Pause game")
                }
            }
})

        socket.on("gameover", (leaderboardData) => {
             console.log("gameover ",leaderboardData)
            const winscreenModal = document.getElementById('winscreen-modal'); /**Why can't i move it out from here? */
            console.log("opening win screen modal: ", winscreenModal)
            if (winscreenModal){
                winscreenModal.classList.toggle('hidden');
                if (winscreenModal.classList.contains('hidden')) {
                    console.log("Resume game")
                } else {
                    console.log("Pause game")
                }
            }
})
}
