function formatTime(seconds) {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
};

let prepTime, roundTime, restTime, totalRounds




function updateCards() {
    document.getElementById('prep-time').textContent = formatTime(prepTime)
    document.getElementById('round-time').textContent = formatTime(roundTime)
    document.getElementById('rest-time').textContent = formatTime(restTime)
    document.getElementById('total-rounds').textContent = totalRounds
}



function resetCards() {
    document.getElementById('round-time').textContent = formatTime(roundTime)
    document.getElementById('rest-time').textContent = formatTime(restTime)
    document.getElementById('total-rounds').textContent = currentRound - 1
};




function startTimer() {
    prepTime = parseInt(document.getElementById('prep-time-input').value)
    roundTime = parseInt(document.getElementById('round-time-input').value)
    restTime = parseInt(document.getElementById('rest-time-input').value)
    totalRounds = parseInt(document.getElementById('total-rounds-input').value)
    
    updateCards()
    prepTimer(prepTime)
};




function prepTimer(seconds) {
    let timeLeft = seconds
    document.getElementById('prep-time').textContent = formatTime(timeLeft)

    const interval = setInterval(() => {
        timeLeft--
        document.getElementById('prep-time').textContent = formatTime(timeLeft)

        if (timeLeft === 5) {
            const countdown = new Audio('assets/sounds/countdown.mp3')  
            countdown.play()
        }

        if (timeLeft <= 0) {
            clearInterval(interval)
            roundTimer(roundTime, totalRounds)
        };
    }, 1000);
};




function roundTimer(seconds, currentRound) {
    let timeLeft = seconds
    document.getElementById('round-time').textContent = formatTime(timeLeft);

    const boxingBell = new Audio('assets/sounds/boxing_bell.mp3')
    boxingBell.play()

    setTimeout(() => {
    boxingBell.pause()
    boxingBell.currentTime = 0
    }, 1100)

    const interval = setInterval(() => {
        timeLeft--
        document.getElementById('round-time').textContent = formatTime(timeLeft);

        if (timeLeft === 5) {
            const countdown = new Audio('assets/sounds/countdown.mp3')  
            countdown.play()
        }

        if (timeLeft === 0) {
            const gong = new Audio('assets/sounds/gong.mp3')
            gong.play()
            setTimeout(() => {
                gong.pause()
                gong.currentTime = 0
            }, 1500)
        }

        if (timeLeft < 0) {
            clearInterval(interval)
            if (currentRound > 1) {
                document.getElementById('round-time').textContent = formatTime(roundTime)
                restTimer(restTime, currentRound)
            } else {
                resetCards()
            };
        };

    }, 1000);
};




function restTimer(seconds, currentRound) {
    let timeLeft = seconds
    document.getElementById('rest-time').textContent = formatTime(timeLeft)
    document.getElementById('total-rounds').textContent = currentRound - 1

    const interval = setInterval(() => {
        timeLeft--
        document.getElementById('rest-time').textContent = formatTime(timeLeft)

        if (timeLeft === 5) {
            const countdown = new Audio('assets/sounds/countdown.mp3')  
            countdown.play()
        }


        if (timeLeft < 0) {
            clearInterval(interval)
            document.getElementById('rest-time').textContent = formatTime(restTime)
            roundTimer(roundTime, currentRound - 1)
        }
    }, 1000)
}

const button = document.getElementById('start-button').addEventListener('click', startTimer);