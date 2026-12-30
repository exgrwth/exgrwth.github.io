/* ================= DATOS QUE SE CAMBIAN A MANO =================
   Los textos de la web están en _montar.py. Lo que esté vacío ('') no se muestra. */
const CONFIG = {
  dm:         'https://ig.me/m/ex.mkt',
  calendario: '',   // enlace de Cal.com o Calendly, si un día se usa
  // Tabla "solicitudes_x" de Supabase (servidor/solicitudes_x.sql). La clave es pública: solo permite AÑADIR.
  supabase: { url: 'https://xaohjpsaphzjiwwiozit.supabase.co', key: 'sb_publishable_HPxCu6C9YKhPomAFJHECaQ_uN1pkhtP' },
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$('#yr').textContent = new Date().getFullYear();

/* ---------- barra: sección actual y cuánto llevas ---------- */
const enlaces = $$('.ruta a'), secs = enlaces.map(a => $(a.getAttribute('href')));
let pedido = false, actual = -1;
function situa() {
  pedido = false;
  const y = scrollY + innerHeight * .4, fin = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
  const tops = secs.map(s => s.getBoundingClientRect().top + scrollY);
  let i = fin ? secs.length - 1 : Math.max(0, tops.findLastIndex(t => t <= y));
  const largo = secs[i].offsetHeight, dentro = fin ? 1 : Math.min(1, Math.max(0, (y - tops[i]) / largo));
  document.documentElement.style.setProperty('--p', ((i + dentro) / secs.length).toFixed(4));
  if (i === actual) return;
  actual = i;
  enlaces.forEach((a, k) => k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  $('#donde').textContent = enlaces[i].textContent;
}
const pide = () => { if (!pedido) { pedido = true; requestAnimationFrame(situa); } };
addEventListener('scroll', pide, { passive: true }); addEventListener('resize', pide); situa();

/* ---------- menú de móvil ---------- */
const abre = o => { document.documentElement.classList.toggle('abierto', o); $('#menu').setAttribute('aria-expanded', o); $('#menu').textContent = o ? 'Cerrar' : 'Menú'; };
$('#menu').addEventListener('click', () => abre(!document.documentElement.classList.contains('abierto')));
$$('.barra a').forEach(a => a.addEventListener('click', () => abre(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') abre(false); });

/* ---------- solicitud ---------- */
const N = 5; let paso = 1, tope = 1;
const val = id => $(id).value.trim();
const uno = n => ($(`input[name=${n}]:checked`) || {}).value || null;
const varios = n => $$(`input[name=${n}]:checked`).map(i => i.value);
const NOMBRES = $$('.etapas b').map(b => b.textContent);
const resumen = [
  () => [val('#fVende'), uno('precio')], () => [uno('facturacion') && uno('facturacion') + ' al mes', uno('seguidores') && uno('seguidores') + ' seguidores'],
  () => [val('#fObj')], () => [uno('cuando'), uno('inversion') === 'Ahora no' ? null : uno('presupuesto')], () => [val('#fNom')],
];
const corta = s => s.length > 58 ? s.slice(0, 56).trimEnd() + '…' : s;
function etapas() {
  $$('.etapas li').forEach((li, k) => {
    const n = k + 1, ya = n < tope && n !== paso;
    li.classList.toggle('ya', ya); li.classList.toggle('aqui', n === paso);
    li.querySelector('button').disabled = n > tope || paso > N;
    li.querySelector('button').toggleAttribute('aria-current', n === paso);
    li.querySelector('span').textContent = ya ? corta(resumen[k]().filter(Boolean).join(', ')) : '';
  });
  $$('.avance i').forEach((s, i) => s.classList.toggle('on', i < paso));
  $('#avTxt').textContent = paso <= N ? `${paso} de ${N}: ${NOMBRES[paso - 1]}` : 'Terminada';
}
function ver(n, mueve = true) {
  paso = n; tope = Math.max(tope, n);
  $$('.hoja').forEach(h => h.classList.toggle('on', +h.dataset.p === n));
  $('#fBack').style.visibility = n > 1 ? 'visible' : 'hidden';
  $('#fNext').textContent = n === N ? 'Enviar solicitud' : 'Siguiente';
  $('#fErr').textContent = ''; etapas();
  if (!mueve) return;
  if ($('#form').getBoundingClientRect().top < 0) $('#form').scrollIntoView();
  $(`.hoja[data-p="${n}"] h3`).focus({ preventScroll: true });
}
const marca = (el, ok) => { el.closest('.preg').classList.toggle('mal', !ok); return ok; };
const campo = (id, ok) => marca($(id), ok), grupo = n => marca($(`[data-g=${n}]`), varios(n).length > 0);
const aceptado = () => { const ok = $('#fOk').checked; $('.acepto').classList.toggle('mal', !ok); return ok; };
const presu = () => { $('[data-g=presupuesto]').hidden = uno('inversion') === 'Ahora no'; };
const REVISA = {
  1: () => [campo('#fVende', val('#fVende').length > 1), grupo('precio'), grupo('tiempo')],
  2: () => [grupo('facturacion'), grupo('seguidores'), grupo('leads')],
  3: () => [campo('#fObj', val('#fObj').length > 2), campo('#fProb', val('#fProb').length > 2), grupo('probado')],
  4: () => [grupo('cuando'), grupo('inversion'), $('[data-g=presupuesto]').hidden || grupo('presupuesto')],
  5: () => [campo('#fNom', val('#fNom').length > 1), campo('#fMail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('#fMail'))), campo('#fUser', val('#fUser').length > 1), campo('#fWa', !val('#fWa') || val('#fWa').replace(/\D/g, '').length > 8), grupo('redes'), grupo('origen'), aceptado()],
};
function valida(n) {
  if (!REVISA[n]().every(Boolean)) {
    if (n !== paso) ver(n);
    faltan(); const m = $('.hoja.on .mal'); m.scrollIntoView({ block: 'center' }); m.querySelector('input,textarea').focus({ preventScroll: true });
    return false;
  }
  return true;
}
/* qué falta por rellenar, contado; se actualiza según se va completando */
function faltan() {
  const k = $$('.hoja.on .mal').length;
  $('#fErr').textContent = k ? (k === 1 ? 'Te falta 1 respuesta. ' : `Te faltan ${k} respuestas. `) + (k === 1 ? 'Está en rojo: complétala' : 'Están en rojo: complétalas') + (paso < N ? ' para seguir.' : ' para enviar la solicitud.') : '';
}
/* de una parte a otra más adelante solo se pasa si todas las de en medio están completas */
const hasta = n => { for (let k = paso; k < n; k++) if (!valida(k)) return false; return true; };
$('#form').addEventListener('input', e => {
  const p = e.target.closest('.preg,.acepto'); if (p) p.classList.remove('mal');
  if (e.target.name === 'inversion') presu();
  if ($('#fErr').textContent) faltan();
  if (e.target.name === 'probado' && e.target.checked) $$('input[name=probado]').forEach(r => { if ((r.value === 'Nada todavía') !== (e.target.value === 'Nada todavía')) r.checked = false; });
});
$$('.etapas button').forEach((b, k) => b.addEventListener('click', () => { if (k + 1 < paso || hasta(k + 1)) ver(k + 1); }));
$('#fBack').addEventListener('click', () => ver(paso - 1));
ver(1, false);

$('#form').addEventListener('submit', async e => {
  e.preventDefault();
  if (paso > N || !valida(paso)) return;
  if (paso === N) for (let k = 1; k < N; k++) if (!valida(k)) return;
  if (paso < N) return ver(paso + 1);
  if ($('.trampa').value) return; // trampa para bots
  const f = {
    nombre: val('#fNom'), correo: val('#fMail'), usuario: val('#fUser'), redes: varios('redes'), whatsapp: val('#fWa') || null,
    vende: val('#fVende'), precio: uno('precio'), facturacion: uno('facturacion'), tiempo: uno('tiempo'), seguidores: uno('seguidores'),
    leads: uno('leads'), probado: varios('probado'), objetivo: val('#fObj'), problema: val('#fProb') || null,
    cuando: uno('cuando'), inversion: uno('inversion'), presupuesto: uno('inversion') === 'Ahora no' ? null : uno('presupuesto'), origen: uno('origen'),
  };
  const b = $('#fNext'); let ok = false; b.disabled = true; b.textContent = 'Enviando…';
  try {
    const { url, key } = CONFIG.supabase;
    ok = (await fetch(url + '/rest/v1/solicitudes_x', { method: 'POST', headers: { apikey: key, Authorization: 'Bearer ' + key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(f) })).ok;
  } catch { ok = false; }
  b.disabled = false;
  const nombre = f.nombre.split(' ')[0], acts = $('#dActs'); acts.textContent = '';
  const boton = (t, href, clase = 'btn') => { const a = document.createElement(href ? 'a' : 'button'); a.className = clase; a.textContent = t; if (href) { a.href = href; a.target = '_blank'; a.rel = 'noopener'; } else a.type = 'button'; acts.append(a); return a; };
  const nota = t => { const p = document.createElement('p'); p.textContent = t; acts.append(p); return p; };
  if (ok) {
    $('#dTit').textContent = `Gracias, ${nombre}. Ya la tengo.`;
    $('#dTxt').textContent = 'Miro tu cuenta y te escribo por mensaje. Si encaja, buscamos hueco para la llamada.';
    if (CONFIG.calendario) boton('Elegir día y hora', CONFIG.calendario);
    boton('Escríbeme por Instagram', CONFIG.dm, CONFIG.calendario ? 'enl' : 'btn');
  } else {
    $('#dTit').textContent = `${nombre}, falta un paso.`;
    $('#dTxt').textContent = 'No se ha podido guardar. Pulsa el botón: tu solicitud se copia y se abre mi Instagram. Pégala en el chat y envíala.';
    const texto = ['Hola X, quiero aplicar a la mentoría.', ...Object.entries(f).filter(([, v]) => v && v.length).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${Array.isArray(v) ? v.join(', ') : v}`)].join('\n');
    boton('Copiar y abrir Instagram').addEventListener('click', async () => {
      let t = 'Copiada. Pégala en el chat de Instagram.';
      try { await navigator.clipboard.writeText(texto); } catch { t = 'No se ha podido copiar. Escríbeme por Instagram y lo vemos.'; }
      nota(t); open(CONFIG.dm, '_blank', 'noopener');
    });
  }
  if (f.precio === 'Aún no vendo') nota('Como aún no vendes, empieza por el plan gratis: escríbeme PLAN por Instagram.');
  $('#fNav').hidden = true; ver(N + 1);
});
