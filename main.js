const key = 'theme';

const getPreference = () => {
  const saved = localStorage.getItem(key);
  if (saved) return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const applyTheme = (t) => {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem(key, t);
};

let current = getPreference();
applyTheme(current);

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(current);
  
  const btn = document.querySelector('#theme-btn');
  if (btn) {
    btn.addEventListener('click', () => {
      current = current === 'light' ? 'dark' : 'light';
      applyTheme(current);
    });
  }
});

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (!localStorage.getItem(key)) {
    current = e.matches ? 'dark' : 'light';
    applyTheme(current);
  }
});
