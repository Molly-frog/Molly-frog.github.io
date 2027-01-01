let darkmode = localStorage.getItem('darkmode')
const modeToggle = document.getElementById('modeToggle')

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}

const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
}

if(darkmode === 'active') enableDarkmode()

modeToggle.addEventListener('click', () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode != 'active' ? enableDarkmode() : disableDarkmode()
})