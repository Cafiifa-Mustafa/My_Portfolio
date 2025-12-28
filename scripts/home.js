// View My Work button
document.querySelector('.view').addEventListener('click', () => {
  window.location.href = 'projects.html'
})

// Contact Me button
document.querySelector('.contact').addEventListener('click', () => {
  window.location.href = 'contact.html'
})

// Project cards (optional)
document.querySelectorAll('.view-project').forEach((button) => {
  button.addEventListener('click', () => {
    window.location.href = 'projects.html'
  })
})
