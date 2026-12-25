// Fondo del inicio: los mismos puntos pasan por tres estados.
// bronze: una red desordenada; silver: una tabla alineada; gold: columnas que crecen.
const lienzo = document.getElementById('flujo');
const ctx = lienzo.getContext('2d');
const control = (id) => Number(document.getElementById(id).value);
const botones = [...document.querySelectorAll('[data-capa]')];
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLORES = [[168, 104, 60], [133, 146, 163], [201, 154, 30]];
const DURACION = [4200, 2600, 7500]; // milisegundos en cada capa

let ancho, alto, puntos, paso, volumen;
let capa = 0, tiempo = 1600, antes = 0; // la primera capa dura menos para llegar pronto al gráfico
const raton = { x: -999, y: -999 };

function crear() {
  const escala = Math.min(devicePixelRatio || 1, 2);
  ancho = lienzo.clientWidth;
  alto = lienzo.clientHeight;
  lienzo.width = ancho * escala;
  lienzo.height = alto * escala;
  ctx.setTransform(escala, 0, 0, escala, 0, 0);
  volumen = control('volumen');
  paso = (ancho < 700 ? 13 : 17) / Math.sqrt(volumen);

  // gold: cada columna crece como un capital que renta, con altibajos
  const base = alto - (ancho < 700 ? 74 : 84);
  const columnas = Math.floor(ancho / paso);
  const margen = (ancho - (columnas - 1) * paso) / 2;
  const techo = ancho < 700 ? 0.36 : 0.7;
  const oro = [];
  for (let c = 0; c < columnas; c++) {
    const x = c / (columnas - 1);
    const vaiven = Math.sin(c * 0.55) * 0.018 + Math.sin(c * 0.21 + 1) * 0.022;
    const altura = Math.max(1, Math.round(((0.05 + vaiven + techo * x ** 2.7) * alto) / paso));
    for (let f = 0; f < altura; f++) oro.push({ x: margen + c * paso, y: base - f * paso });
  }

  // silver: la misma cantidad de puntos, repartida en una tabla
  const n = oro.length;
  const celda = Math.sqrt((ancho * (alto - 70)) / n);
  const filas = Math.ceil((alto - 70) / celda);
  const plata = Array.from({ length: n }, (_, i) => ({
    x: (Math.floor(i / filas) + 0.5) * (ancho / Math.ceil(n / filas)),
    y: ((i % filas) + 0.5) * ((alto - 70) / filas),
  }));

  const crudos = Array.from({ length: n }, () => ({ x: Math.random() * ancho, y: Math.random() * (alto - 80) })).sort((a, b) => a.x - b.x);
  // Solo los puntos grandes forman la red
  const cadaCuanto = Math.max(1, Math.round(n / (ancho < 700 ? 70 : 230)));
  puntos = crudos.map((p, i) => ({
    x: p.x, y: p.y,
    destinos: [p, plata[i], oro[i]],
    grande: i % cadaCuanto === 0,
    fase: Math.random() * 6.28,
    ritmo: 0.4 + Math.random() * 0.8,
    radio: i % cadaCuanto === 0 ? 2.4 + Math.random() * 1.8 : 0.9 + Math.random() * 0.8,
    color: [...COLORES[0]],
    tamano: 1,
  }));
}

function irA(nueva) {
  capa = nueva;
  tiempo = 0;
  botones.forEach((b, i) => b.setAttribute('aria-pressed', String(i === capa)));
}

function mover(ms) {
  const ruido = control('ruido');
  const k = Math.min(ms / 16.7, 3);
  for (const p of puntos) {
    // El cambio avanza de izquierda a derecha, como una corrida del pipeline
    if (capa > 0 && tiempo < (p.destinos[capa].x / ancho) * 900) continue;
    const meta = p.destinos[capa];
    let mx = meta.x, my = meta.y;
    if (capa === 0) {
      p.fase += 0.008 * p.ritmo * k;
      mx += Math.sin(p.fase) * 34 * ruido;
      my += Math.cos(p.fase * 1.3) * 34 * ruido;
    }
    const freno = 1 - (1 - (capa === 0 ? 0.045 : 0.085)) ** k;
    p.x += (mx - p.x) * freno;
    p.y += (my - p.y) * freno;
    p.tamano += ((capa === 0 ? 0 : 1) - p.tamano) * freno;
    for (let i = 0; i < 3; i++) p.color[i] += (COLORES[capa][i] - p.color[i]) * freno;
    const dx = p.x - raton.x, dy = p.y - raton.y, d = Math.hypot(dx, dy);
    if (d < 90 && d > 0) {
      p.x += (dx / d) * (90 - d) * 0.12 * k;
      p.y += (dy / d) * (90 - d) * 0.12 * k;
    }
  }
}

function dibujar() {
  ctx.clearRect(0, 0, ancho, alto);
  const red = puntos.filter((p) => p.grande && p.tamano < 0.85);
  for (let i = 0; i < red.length; i++) {
    for (let j = i + 1; j < red.length && red[j].destinos[0].x - red[i].destinos[0].x < 260; j++) {
      const d = Math.hypot(red[i].x - red[j].x, red[i].y - red[j].y);
      if (d > 110) continue;
      ctx.strokeStyle = `rgba(140,105,80,${0.42 * (1 - d / 110) * (1 - Math.max(red[i].tamano, red[j].tamano))})`;
      ctx.beginPath();
      ctx.moveTo(red[i].x, red[i].y);
      ctx.lineTo(red[j].x, red[j].y);
      ctx.stroke();
    }
  }
  const parejo = [0, 2, paso * 0.31][capa] || 2;
  for (const p of puntos) {
    p.r = p.r === undefined ? p.radio : p.r + ((capa === 0 ? p.radio : parejo) - p.r) * 0.08;
    ctx.fillStyle = `rgba(${p.color.map(Math.round)},0.78)`;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, 6.29);
    ctx.fill();
  }
}

// Sin animación: se muestra la capa terminada
function fijar() {
  for (const p of puntos) {
    Object.assign(p, { x: p.destinos[capa].x, y: p.destinos[capa].y, tamano: capa ? 1 : 0, color: [...COLORES[capa]], r: [p.radio, 2, paso * 0.31][capa] });
  }
  dibujar();
}

botones.forEach((b, i) => b.addEventListener('click', () => { irA(i); if (quieto) fijar(); }));
const inicio = lienzo.parentElement;
inicio.addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') return;
  const caja = lienzo.getBoundingClientRect();
  raton.x = e.clientX - caja.left;
  raton.y = e.clientY - caja.top;
});
inicio.addEventListener('pointerleave', () => { raton.x = raton.y = -999; });

let visible = true;
new IntersectionObserver(([e]) => (visible = e.isIntersecting)).observe(lienzo);
let anchoPrevio = 0;
new ResizeObserver(() => {
  // En celular la barra del navegador cambia el alto al bajar: solo importa el ancho
  if (!lienzo.clientWidth || lienzo.clientWidth === anchoPrevio) return;
  anchoPrevio = lienzo.clientWidth;
  crear();
  puntos.forEach((p) => (p.tamano = 0));
  if (quieto) { irA(2); fijar(); }
}).observe(lienzo);
document.getElementById('volumen').addEventListener('change', () => { crear(); irA(0); if (quieto) { irA(2); fijar(); } });

if (!quieto) {
  const ciclo = (ahora) => {
    const ms = Math.min(ahora - antes, 50);
    antes = ahora;
    if (visible && puntos) {
      const rapidez = control('velocidad');
      tiempo += ms * rapidez;
      if (tiempo > DURACION[capa]) irA((capa + 1) % 3);
      mover(ms * rapidez);
      dibujar();
    }
    requestAnimationFrame(ciclo);
  };
  requestAnimationFrame(ciclo);
}
