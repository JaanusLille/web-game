export function startTimer () {
    const timerEl = document.getElementById('timer')!

    let preGameCount = 3; //seconds
    timerEl.textContent = preGameCount.toString()

    const preInterval = setInterval(() => {
        preGameCount--
        if(preGameCount > 0) {
            timerEl.textContent = preGameCount.toString()

        }else {
            clearInterval(preInterval)

            let gameTime = 60
            timerEl.textContent = gameTime.toString()
            
            const gameInterval = setInterval (() => {
                gameTime--
                timerEl.textContent = gameTime.toString()

                if (gameTime <= 0) {
                    clearInterval(gameInterval);
                    timerEl.textContent = "End logic here"
                }
            }, 1000)
        }

    }, 1000)
}