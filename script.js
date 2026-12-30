const nav = document.getElementById('nav'), burger = document.getElementById('burger');
const menu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
burger.onclick = () => menu(!nav.classList.contains('open'));
nav.onclick = e => { if (e.target.closest('a')) menu(false); };
document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
document.getElementById('yr').textContent = new Date().getFullYear();
