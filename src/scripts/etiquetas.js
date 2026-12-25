// Escribe cada etiqueta letra por letra cuando entra en pantalla.
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!quieto) {
  const observador = new IntersectionObserver((entradas) => {
    for (const { isIntersecting, target } of entradas) {
      if (!isIntersecting) continue;
      observador.unobserve(target);
      const palabra = target.dataset.palabra;
      let i = 0;
      const reloj = setInterval(() => {
        target.textContent = palabra.slice(0, ++i);
        if (i === palabra.length) clearInterval(reloj);
      }, 90);
    }
  });
  document.querySelectorAll('.etiqueta').forEach((e) => {
    e.dataset.palabra = e.textContent;
    e.setAttribute('aria-label', e.textContent);
    e.textContent = '';
    observador.observe(e);
  });
}
