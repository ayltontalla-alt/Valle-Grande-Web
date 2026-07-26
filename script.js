const btn = document.getElementById('leerMasBtn');
const extra = document.getElementById('historiaExtendida');

btn.addEventListener('click', () => {
  const isOpen = extra.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(isOpen));
  btn.textContent = isOpen ? 'LEER MENOS' : 'LEER MÁS';
});
