function formatTime(seconds) {
    const min = Math.floor(seconds / 60)
    const sec = seconds % 60
    return `${String(min).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
};

document.getElementById('prep-time-input').addEventListener('input', (e) =>{
    document.getElementById('prep-time').textContent = formatTime(e.target.value);
});

document.getElementById('round-time-input').addEventListener('input', (e) =>{
    document.getElementById('round-time').textContent = formatTime(e.target.value);
});

document.getElementById('rest-time-input').addEventListener('input', (e) =>{
    document.getElementById('rest-time').textContent = formatTime(e.target.value);
});

document.getElementById('total-rounds-input').addEventListener('input', (e) =>{
    document.getElementById('total-rounds').textContent = e.target.value;
});