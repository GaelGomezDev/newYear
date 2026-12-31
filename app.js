const C = CONTENIDO, $ = id => document.getElementById(id);
const crear = (tag, clase, texto) => { const e = document.createElement(tag); if (clase) e.className = clase; if (texto) e.textContent = texto; return e; };
const mostrar = id => { document.querySelectorAll('.pantalla').forEach(p => p.classList.toggle('activa', p.id === id)); scrollTo(0, 0); };

// Textos
$('para').textContent = C.para;
$('saludo').textContent = C.saludo;
$('mensajeNuevo').textContent = C.mensajeNuevo;
for (const k of ['planes', 'ideas']) C[k].forEach(t => $(k).append(crear('li', '', t)));

// Cinemática
let i = 0, turno;
function imagen(src) {
  const img = new Image(); img.src = src; img.alt = 'Nuestra foto';
  img.onerror = () => img.replaceWith(crear('div', 'falta', 'Falta ' + src));
  return img;
}
function escena() {
  clearTimeout(turno);
  const d = C.cinematica[i++];
  if (!d) return terminar();
  const caja = $('escena'); caja.replaceChildren();
  if (d.tipo === 'completa') {
    const f = crear('div', 'completa'); f.append(imagen(d.foto)); caja.append(f);
  }
  if (d.tipo === 'pegadas') {
    const g = crear('div', 'pegadas');
    d.fotos.forEach(s => { const f = crear('div', 'foto'); f.append(imagen(s)); g.append(f); });
    caja.append(g);
  }
  if (d.tipo === 'mensaje') {
    const t = crear('div', 'tarjeta'); t.append(crear('h2', '', d.titulo), crear('p', '', d.texto)); caja.append(t);
  } else caja.append(crear('p', 'texto', d.texto));
  caja.style.animation = 'none'; caja.offsetWidth; caja.style.animation = '';
  turno = setTimeout(escena, C.segundosPorEscena * 1000);
}
$('abrir').onclick = () => {
  const a = $('audio'); a.src = C.musica; a.play().catch(() => {});
  $('sonido').hidden = false;
  mostrar('cine'); escena();
};
$('escena').onclick = escena;
$('saltar').onclick = terminar;
$('sonido').onclick = () => { const a = $('audio'); a.muted = !a.muted; $('sonido').textContent = a.muted ? 'Activar sonido' : 'Silenciar'; };

// Cuenta regresiva (?prueba en la dirección = 10 segundos)
const meta = location.search.includes('prueba') ? Date.now() + 10000 : new Date(C.anioNuevo).getTime();
let reloj;
function terminar() { clearTimeout(turno); mostrar('espera'); contar(); reloj = setInterval(contar, 250); }
function contar() {
  const s = Math.max(0, Math.ceil((meta - Date.now()) / 1000));
  const partes = [[Math.floor(s / 86400), 'días'], [Math.floor(s / 3600) % 24, 'horas'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'seg']];
  $('reloj').replaceChildren(...partes.map(([n, t]) => { const d = crear('div'); d.append(crear('b', '', String(n).padStart(2, '0')), t); return d; }));
  if (!s) {
    clearInterval(reloj);
    $('titEspera').textContent = '¡Llegó!';
    $('msjEspera').textContent = 'Tocá el botón.';
    $('explotar').hidden = false;
  }
}

// Explosión y sección 2
$('explotar').onclick = () => {
  const d = crear('div'); d.id = 'destello'; document.body.append(d);
  setTimeout(() => { mostrar('nuevo'); for (let k = 0; k < 6; k++) setTimeout(fuego, k * 350); }, 750);
  setTimeout(() => d.remove(), 1700);
  setInterval(fuego, 2500);
};

// Nieve y fuegos artificiales
const cv = $('cielo'), g = cv.getContext('2d'), colores = ['#ffd166', '#d62846', '#a970ff', '#fff8ef'];
const medir = () => { cv.width = innerWidth; cv.height = innerHeight; };
addEventListener('resize', medir); medir();
const nieve = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2 }));
let chispas = [];
function fuego() {
  const x = cv.width * (.15 + Math.random() * .7), y = cv.height * (.15 + Math.random() * .4), c = colores[Math.floor(Math.random() * 3)];
  for (let k = 0; k < 70; k++) { const a = Math.random() * 6.28, v = 1 + Math.random() * 5; chispas.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 80, c }); }
}
(function pintar() {
  g.clearRect(0, 0, cv.width, cv.height);
  g.globalAlpha = .7; g.fillStyle = '#fff';
  for (const n of nieve) { n.y = (n.y + n.r / 2500) % 1; g.beginPath(); g.arc(n.x * cv.width, n.y * cv.height, n.r, 0, 6.28); g.fill(); }
  chispas = chispas.filter(p => p.vida-- > 0);
  for (const p of chispas) { p.x += p.vx; p.y += p.vy; p.vy += .05; p.vx *= .98; g.globalAlpha = p.vida / 80; g.fillStyle = p.c; g.fillRect(p.x, p.y, 3, 3); }
  requestAnimationFrame(pintar);
})();

// Extras
C.uvas.forEach((deseo, n) => {
  const b = crear('button', '', String(n + 1));
  b.onclick = () => { b.classList.add('lista'); $('deseo').textContent = `Mes ${n + 1}: ${deseo}`; fuego(); };
  $('uvas').append(b);
});
let ultimo = -1;
$('frasco').onclick = () => {
  let n; do n = Math.floor(Math.random() * C.frasco.length); while (n === ultimo && C.frasco.length > 1);
  ultimo = n; $('papel').textContent = C.frasco[n];
};
C.cupones.forEach((t, n) => {
  const b = crear('button', '', `Cupón ${n + 1}`);
  b.onclick = () => b.textContent = t;
  $('cupones').append(b);
});
$('carta').onclick = () => {
  const f = new Date(C.carta.abrir);
  $('textoCarta').textContent = Date.now() >= f ? C.carta.texto : `Está sellada. Se abre el ${f.toLocaleDateString('es-AR')}.`;
};

// Carta que escribe él: queda guardada en este navegador
const CLAVE = location.search.includes('prueba') ? 'cartaPrueba' : 'cartaDeEl';
const fecha = new Date(C.carta.abrir), cuando = fecha.toLocaleDateString('es-AR');
const codificar = t => btoa(String.fromCharCode(...new TextEncoder().encode(t)));
const decodificar = t => new TextDecoder().decode(Uint8Array.from(atob(t), c => c.charCodeAt(0)));
let sellada = '';
try { sellada = localStorage.getItem(CLAVE) || ''; } catch {}

function verCarta(aviso) {
  $('miCarta').hidden = $('sellar').hidden = !!sellada;
  $('bajar').hidden = $('leer').hidden = !sellada;
  $('estadoCarta').textContent = aviso || (sellada ? `Carta sellada. Se abre el ${cuando}.` : `Se va a poder leer recién el ${cuando}. Una vez sellada, no se edita.`);
}
$('sellar').onclick = () => {
  const t = $('miCarta').value.trim();
  if (!t) return verCarta('Escribí algo antes de sellarla.');
  sellada = codificar(t);
  try { localStorage.setItem(CLAVE, sellada); verCarta(); }
  catch { verCarta('No se pudo guardar en este navegador. Descargá la carta para no perderla.'); }
};
$('bajar').onclick = () => {
  const a = crear('a'); a.href = URL.createObjectURL(new Blob([sellada])); a.download = 'para-abrir-el-31-12-2027.carta'; a.click();
};
$('leer').onclick = () => {
  if (Date.now() < fecha) return verCarta(`Todavía no. Se abre el ${cuando}.`);
  $('suCarta').textContent = decodificar(sellada);
};
$('cargar').onchange = async e => {
  const archivo = e.target.files[0]; if (!archivo) return;
  try {
    const t = (await archivo.text()).trim(); decodificar(t);
    sellada = t; $('suCarta').textContent = ''; verCarta();
  } catch { verCarta('Ese archivo no es una carta válida.'); }
};
verCarta();
