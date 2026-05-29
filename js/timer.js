if (navigator.audioSession) {
  navigator.audioSession.type = 'ambient'
}

let wakeLock = null;

async function enableWakeLock() {
    try {
        if ('wakeLock' in navigator) {
            wakeLock = await navigator.wakeLock.request('screen');
            console.log('Tela mantida ligada');

            wakeLock.addEventListener('release', () => {
                console.log('Wake Lock liberado');
            });
        }
    } catch (err) {
        console.error(`${err.name}: ${err.message}`);
    }
}

async function disableWakeLock() {
    if (wakeLock !== null) {
        await wakeLock.release();
        wakeLock = null;
    }
}

document.addEventListener('visibilitychange', async () => {
    if (wakeLock !== null && document.visibilityState === 'visible') {
        await enableWakeLock();
    }
});

function formatTime(seconds) {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
};

// ------------------------------------------------------------------------------------------------------------

let prepTime, roundTime, restTime, totalRounds
let currentRound = 0
// Stop Button
let prepInterval = null
let roundInterval = null
let restInterval = null
// Pause Button
let isPaused = false
let pausedPrepTime = null
let pausedRoundTime = null
let pausedRestTime = null
let currentPhase = null

function updateCards() {
    document.getElementById('prep-time').textContent = formatTime(prepTime)
    document.getElementById('round-time').textContent = formatTime(roundTime)
    document.getElementById('rest-time').textContent = formatTime(restTime)
    document.getElementById('total-rounds').textContent = totalRounds
}



function resetCards() {
    document.getElementById('round-time').textContent = formatTime(roundTime)
    document.getElementById('rest-time').textContent = formatTime(restTime)
    document.getElementById('total-rounds').textContent = totalRounds
};




async function startTimer() {
    await enableWakeLock();

    prepTime = parseInt(document.getElementById('prep-time-input').value)
    roundTime = parseInt(document.getElementById('round-time-input').value)
    restTime = parseInt(document.getElementById('rest-time-input').value)
    totalRounds = parseInt(document.getElementById('total-rounds-input').value)
    
    updateCards()
    prepTimer(prepTime)
};




function prepTimer(seconds) {
    document.getElementById('card-prep-time').classList.add('card-active')
    document.getElementById('card-round-time').classList.remove('card-active')
    document.getElementById('card-rest-time').classList.remove('card-active')
    document.getElementById('card-total-rounds').classList.remove('card-active')

    let timeLeft = seconds
    document.getElementById('prep-time').textContent = formatTime(timeLeft)

    prepInterval = setInterval(() => {
        pausedPrepTime = timeLeft
        currentPhase = 'prep'
        timeLeft--
        document.getElementById('prep-time').textContent = formatTime(timeLeft)

        if (timeLeft === 5) {
            const countdown = new Audio('assets/sounds/countdown.mp3')  
            countdown.play()
        }

        if (timeLeft <= 0) {
            clearInterval(prepInterval)
            roundTimer(roundTime, totalRounds)
        };
    }, 1000);
};




async function roundTimer(seconds, roundsLeft) {

    document.getElementById('card-prep-time').classList.remove('card-active')
    document.getElementById('card-round-time').classList.add('card-active')
    document.getElementById('card-rest-time').classList.remove('card-active')
    document.getElementById('card-total-rounds').classList.remove('card-active')

    currentRound = roundsLeft
    let timeLeft = seconds
    document.getElementById('round-time').textContent = formatTime(timeLeft);

    const boxingBell = new Audio('assets/sounds/boxing_bell.mp3')
    boxingBell.play()

    setTimeout(() => {
    boxingBell.pause()
    boxingBell.currentTime = 0
    }, 1100)

    roundInterval = setInterval(() => {
        pausedRoundTime = timeLeft
        currentPhase = 'round'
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
            clearInterval(roundInterval)
            if (currentRound > 1) {
                document.getElementById('round-time').textContent = formatTime(roundTime)
                restTimer(restTime, currentRound)
            } else {
                resetCards()
                disableWakeLock()
            };
        };

    }, 1000);
};




function restTimer(seconds, roundsLeft) {
    document.getElementById('card-prep-time').classList.remove('card-active')
    document.getElementById('card-round-time').classList.remove('card-active')
    document.getElementById('card-rest-time').classList.add('card-active')
    document.getElementById('card-total-rounds').classList.remove('card-active')

    currentRound = roundsLeft
    let timeLeft = seconds
    document.getElementById('rest-time').textContent = formatTime(timeLeft)
    document.getElementById('total-rounds').textContent = currentRound - 1

    restInterval = setInterval(() => {
        pausedRestTime = timeLeft
        currentPhase = 'rest'
        timeLeft--
        document.getElementById('rest-time').textContent = formatTime(timeLeft)

        if (timeLeft === 5) {
            const countdown = new Audio('assets/sounds/countdown.mp3')  
            countdown.play()
        }


        if (timeLeft < 0) {
            clearInterval(restInterval)
            document.getElementById('rest-time').textContent = formatTime(restTime)
            roundTimer(roundTime, currentRound - 1)
        }
    }, 1000)
}




function stopTimer() {
    clearInterval(prepInterval)
    clearInterval(roundInterval)
    clearInterval(restInterval)

    document.getElementById('card-prep-time').classList.remove('card-active')
    document.getElementById('card-round-time').classList.remove('card-active')
    document.getElementById('card-rest-time').classList.remove('card-active')
    document.getElementById('card-total-rounds').classList.remove('card-active')

    updateCards()

    document.getElementById('pause-button').textContent = 'Pausar treino'
    disableWakeLock()
}




function pauseTimer() {
    if (!isPaused) {
        // Pausar
        clearInterval(prepInterval)
        clearInterval(roundInterval)
        clearInterval(restInterval)
        isPaused = true
        disableWakeLock()
        document.getElementById('pause-button').textContent = 'Retomar treino'
    } else {
        // Retomar
        isPaused = false
        document.getElementById('pause-button').textContent = 'Pausar treino'

        if (currentPhase === 'prep') prepTimer(pausedPrepTime)
        else if (currentPhase === 'round') roundTimer(pausedRoundTime, currentRound)
        else if (currentPhase === 'rest') restTimer(pausedRestTime, currentRound)

    }
}

document.getElementById('start-button').addEventListener('click', startTimer);
document.getElementById('stop-button').addEventListener('click', stopTimer);
document.getElementById('pause-button').addEventListener('click', pauseTimer);