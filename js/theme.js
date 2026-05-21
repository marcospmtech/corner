const themeToggle = document.getElementById('theme-toggle')

function applyTheme(theme) {
    const html = document.documentElement
    const headerLogo = document.querySelector('header img')
    const footerLogo = document.querySelector('.footer-brand img')
    const footerLinks = document.querySelectorAll('.footer-social a')
    const footerCopy = document.querySelector('.footer-copy')
    const footerTagline = document.querySelector('.footer-brand p')
    const labels = document.querySelectorAll('.input-group label')

    if (theme === 'dark') {
        html.setAttribute('data-theme', 'dark')
        headerLogo.src = 'assets/logo/wordmark_white.png'
        footerLogo.src = 'assets/logo/primary_logo_white.png'
        footerLinks.forEach(a => a.style.color = '#F5F5F5')
        footerCopy.style.color = '#F5F5F5'
        footerTagline.style.color = '#F5F5F5'
        labels.forEach(label => label.style.color = '#F5F5F5')
    } else {
        html.removeAttribute('data-theme')
        headerLogo.src = 'assets/logo/wordmark_black.png'
        footerLogo.src = 'assets/logo/primary_logo_black.png'
        footerLinks.forEach(a => a.style.color = 'black')
        footerCopy.style.color = 'black'
        footerTagline.style.color = 'black'
        labels.forEach(label => label.style.color = '')
    }
}

const savedTheme = localStorage.getItem('theme') || 'light'
applyTheme(savedTheme)

themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme')
    const next = current === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    localStorage.setItem('theme', next)
})