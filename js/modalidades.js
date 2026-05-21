const modalidades = {
    'Jiu-Jitsu': { prep: 60, round: 300, rest: 60, rounds: 5 },
    'Grappling':  { prep: 60, round: 480, rest: 60, rounds: 5 },
    'Muay Thai':  { prep: 60, round: 180, rest: 120, rounds: 5 },
    'Boxe':       { prep: 60, round: 180, rest: 60, rounds: 8 },
    'Karatê':     { prep: 60, round: 180, rest: 60, rounds: 5 }
}

function formatTime(seconds) {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

document.querySelectorAll('.menu-dropdown a').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault()

        const nome = link.textContent.trim()
        const config = modalidades[nome]

        if (!config) return

        // atualiza inputs
        document.getElementById('prep-time-input').value = config.prep
        document.getElementById('round-time-input').value = config.round
        document.getElementById('rest-time-input').value = config.rest
        document.getElementById('total-rounds-input').value = config.rounds

        // atualiza cards
        document.getElementById('prep-time').textContent = formatTime(config.prep)
        document.getElementById('round-time').textContent = formatTime(config.round)
        document.getElementById('rest-time').textContent = formatTime(config.rest)
        document.getElementById('total-rounds').textContent = config.rounds

        // fecha o menu
        document.getElementById('menu-dropdown').classList.remove('open')
    })
})