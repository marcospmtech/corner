const toggle = document.getElementById('menu-toggle')
const dropdown = document.getElementById('menu-dropdown')

toggle.addEventListener('click', () => {
    dropdown.classList.toggle('open')
})

document.addEventListener('click', (e) => {
    if (!toggle.contains(e.target)) {
        dropdown.classList.remove('open')
    }
})