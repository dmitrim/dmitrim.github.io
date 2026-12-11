function show(lang) {
  document.querySelectorAll('section[lang]').forEach(s => s.classList.toggle('on', s.lang === lang));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('on', a.dataset.lang === lang));
  document.documentElement.lang = lang;
}
function pick() {
  const hash = location.hash.slice(1);
  if (hash === 'ru' || hash === 'en') return hash;
  return (navigator.language || '').toLowerCase().startsWith('ru') ? 'ru' : 'en';
}
window.addEventListener('hashchange', () => show(pick()));
show(pick());
