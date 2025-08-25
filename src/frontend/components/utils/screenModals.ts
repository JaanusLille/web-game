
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

            // if (event.ctrlKey && winscreenModal) {
            //     event.preventDefault();
            //     event.stopPropagation();

            //     winscreenModal.classList.toggle('hidden');
            //     if (winscreenModal.classList.contains('hidden')) {
            //         console.log("Resume game")
            //     } else {
            //         console.log("Pause game")
            //     }
            // }
        });
}
