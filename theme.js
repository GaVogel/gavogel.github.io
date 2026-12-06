const themeButton = document.querySelector('.theme');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');

function readTheme() {
  try {
    return localStorage.getItem('theme');
  } catch {
    return null;
  }
}

let theme = readTheme();
if (theme !== 'light' && theme !== 'dark') theme = null;

function updateTheme() {
  if (theme) document.documentElement.dataset.theme = theme;
  const dark = theme ? theme === 'dark' : systemTheme.matches;
  themeButton.setAttribute('aria-pressed', String(dark));
}

themeButton.addEventListener('click', () => {
  theme = themeButton.getAttribute('aria-pressed') === 'true' ? 'light' : 'dark';
  updateTheme();
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // The control still works if browser storage is unavailable.
  }
});

systemTheme.addEventListener('change', updateTheme);
updateTheme();
themeButton.hidden = false;
