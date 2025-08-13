export function startTimer(nsize: number) {
    const timerEl = document.getElementById('timer')!;
    const arena = document.getElementById('game-container')!;

    function resizeTimer() {
        const arenaWidth = arena.getBoundingClientRect().width;
        timerEl.style.fontSize = `${arenaWidth * nsize}px`; 
    }

    resizeTimer();

    window.addEventListener('resize', resizeTimer);

    let preGameCount = 3;
    timerEl.textContent = preGameCount.toString();

    const preInterval = setInterval(() => {
        preGameCount--;
        if (preGameCount > 0) {
            timerEl.textContent = preGameCount.toString();
        } else {
            clearInterval(preInterval);

            let gameTime = 60;
            timerEl.textContent = gameTime.toString();

            const gameInterval = setInterval(() => {
                gameTime--;
                timerEl.textContent = gameTime.toString();

                if (gameTime <= 0) {
                    clearInterval(gameInterval);
                    timerEl.textContent = "End logic here";
                    window.removeEventListener('resize', resizeTimer);
                }
            }, 1000);
        }
    }, 1000);
}