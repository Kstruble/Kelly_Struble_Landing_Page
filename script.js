const themeToggle = document.getElementById('theme-toggle');

// 1. Load saved theme preference on startup
if (localStorage.getItem('theme') === 'light') {
  document.body.classList.add('light-mode');
  if (themeToggle) themeToggle.textContent = '☀️';
}

// 2. Toggle between Moody Dark Green and Light Mode
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    const isLight = document.body.classList.contains('light-mode');
    themeToggle.textContent = isLight ? '☀️' : '🌙';
    
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}
