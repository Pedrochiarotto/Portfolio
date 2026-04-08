// aplica o tema cedo para evitar flash
(function bootThemeEarly(){
  const saved = localStorage.getItem('theme');
  const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = saved || (systemDark ? 'dark' : 'light');
  if (theme === 'dark') document.documentElement.classList.add('dark');
})();

function reflectThemeIcons() {
  const isDark = document.documentElement.classList.contains('dark');
  document.querySelectorAll('[data-theme-toggle]').forEach(btn => {
    const sun  = btn.querySelector('[data-sun]');
    const moon = btn.querySelector('[data-moon]');
    if (!sun || !moon) return;
    sun.classList.toggle('hidden', !isDark); // escuro => sol visível (ação: ir p/ claro)
    moon.classList.toggle('hidden', isDark); // claro  => lua visível (ação: ir p/ escuro)
  });
}

function setTheme(theme){
  const root = document.documentElement;
  if (theme === 'dark') root.classList.add('dark'); else root.classList.remove('dark');
  localStorage.setItem('theme', theme);
  reflectThemeIcons();
}

function toggleTheme(){
  const isDark = document.documentElement.classList.contains('dark');
  setTheme(isDark ? 'light' : 'dark');
}

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  document.getElementById('themeToggleMobile')?.addEventListener('click', toggleTheme);
  reflectThemeIcons();
});
