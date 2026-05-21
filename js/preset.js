const presets = ['preset1', 'preset2', 'preset3', 'preset4', 'preset5', 'preset6']

function formatTime(seconds) {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

function getInputValues() {
    return {
        prep: parseInt(document.getElementById('prep-time-input').value) || 0,
        round: parseInt(document.getElementById('round-time-input').value) || 0,
        rest: parseInt(document.getElementById('rest-time-input').value) || 0,
        rounds: parseInt(document.getElementById('total-rounds-input').value) || 0
    }
}

function applyToCards(config) {
    document.getElementById('prep-time').textContent = formatTime(config.prep)
    document.getElementById('round-time').textContent = formatTime(config.round)
    document.getElementById('rest-time').textContent = formatTime(config.rest)
    document.getElementById('total-rounds').textContent = config.rounds

    document.getElementById('prep-time-input').value = config.prep
    document.getElementById('round-time-input').value = config.round
    document.getElementById('rest-time-input').value = config.rest
    document.getElementById('total-rounds-input').value = config.rounds
}

function loadPresets() {
    presets.forEach(id => {
        const saved = localStorage.getItem(id)
        if (saved) {
            const config = JSON.parse(saved)
            const btn = document.getElementById(id)
            if (config.name) btn.textContent = config.name
        }
    })
}

presets.forEach(id => {
    const btn = document.getElementById(id)

    // clique simples — aplica nos cards
    btn.addEventListener('click', () => {
        const saved = localStorage.getItem(id)
        if (!saved) return
        applyToCards(JSON.parse(saved))
    })

    // duplo clique — salva os inputs atuais
    btn.addEventListener('dblclick', () => {
        const name = prompt('Nome do preset:')
        if (!name) return

        const config = { ...getInputValues(), name }
        localStorage.setItem(id, JSON.stringify(config))
        btn.textContent = name
    })
})

loadPresets()