const grid = document.getElementById('apps');
APPS.forEach((app, i) => {
  const a = document.createElement('a');
  a.className = 'card';
  a.style.setProperty('--i', i);
  a.style.setProperty('--hue', (i * 50 + 270) % 360);
  a.href = app.url;
  a.target = '_blank';
  a.rel = 'noopener';
  a.innerHTML = `
    <span class="tile"><span class="material-symbols-outlined"></span></span>
    <h2></h2><p></p>
    <span class="btn">Launch<span class="material-symbols-outlined">arrow_outward</span></span>`;
  a.querySelector('.tile .material-symbols-outlined').textContent = app.icon;
  a.querySelector('h2').textContent = app.name;
  a.querySelector('p').textContent = app.description;
  // cursor spotlight
  a.addEventListener('pointermove', e => {
    const r = a.getBoundingClientRect();
    a.style.setProperty('--mx', (e.clientX - r.left) + 'px');
    a.style.setProperty('--my', (e.clientY - r.top) + 'px');
  });
  grid.appendChild(a);
});

document.getElementById('count').textContent = APPS.length;
document.getElementById('year').textContent = new Date().getFullYear();

const root = document.documentElement;
const icon = document.getElementById('theme-icon');
function setTheme(t) {
  root.setAttribute('data-theme', t);
  icon.textContent = t === 'dark' ? 'light_mode' : 'dark_mode';
  localStorage.setItem('theme', t);
}
setTheme(localStorage.getItem('theme') ||
  (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
document.getElementById('theme-toggle').onclick = () =>
  setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
