/* ================= DATOS QUE SE CAMBIAN A MANO =================
   Lo que esté vacío ('') no se muestra. */
const CONFIG = {
  instagram:  'https://instagram.com/ex.mkt',
  dm:         'https://ig.me/m/ex.mkt',
  tiktok:     'https://www.tiktok.com/@ex.mkt',
  youtube:    'https://www.youtube.com/@exmkt',
  correo:     '',   // ej.: 'hola@tudominio.com'
  calendario: '',   // enlace de Cal.com o Calendly, si un día se usa
  precio:     '',   // ej.: '990 € (solo 3 plazas)'. Vacío = "se habla en la llamada"
  reto: {
    inicio: '2026-12-21',   // Día 1 del reto (lunes)
    seguidores: 82, conversaciones: 0, llamadas: 0,  // poner los números reales cada sábado
    actualizado: 'domingo 27/12',// ej.: 'sábado 26/12'
  },
  // Formulario: tabla "solicitudes_x" de Supabase (ver servidor/solicitudes_x.sql).
  // Si falla, el formulario ofrece mandar la solicitud por mensaje de Instagram. La clave es pública: solo permite AÑADIR.
  supabase: { url: 'https://hzefjsmmzxrekptjirnr.supabase.co', key: 'sb_publishable_33kG-hHuvvBchTkt0Nepxg_enr9vJbV' },
};

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HAS_GSAP = !!window.gsap && !!window.ScrollTrigger;
if (!HAS_GSAP) document.documentElement.classList.remove('js');
const ARROW = '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const ICON = {
  instagram: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM21.9 7.6c-.1-1.6-.4-3-1.6-4.2-1.2-1.2-2.6-1.5-4.2-1.6C14.5 1.7 9.5 1.7 7.9 1.8 6.3 1.9 4.9 2.2 3.7 3.4 2.5 4.6 2.2 6 2.1 7.6 2 9.2 2 14.8 2.1 16.4c.1 1.6.4 3 1.6 4.2 1.2 1.2 2.6 1.5 4.2 1.6 1.6.1 6.6.1 8.2 0 1.6-.1 3-.4 4.2-1.6 1.2-1.2 1.5-2.6 1.6-4.2.1-1.6.1-7.2 0-8.8zM19.8 18.6c-.3.9-1 1.5-1.9 1.9-1.3.5-4.4.4-5.9.4s-4.6.1-5.9-.4c-.9-.3-1.5-1-1.9-1.9-.5-1.3-.4-4.4-.4-5.9s-.1-4.6.4-5.9c.3-.9 1-1.5 1.9-1.9C7.4 4.4 10.5 4.5 12 4.5s4.6-.1 5.9.4c.9.3 1.5 1 1.9 1.9.5 1.3.4 4.4.4 5.9s.1 4.6-.4 5.9z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24"><path d="M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.4 6.3V8.6a8 8 0 0 0 4.4 1.3V6.5a4.5 4.5 0 0 1-4.4-4.5z"/></svg>',
  youtube: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.8 15.1V8.9l5.8 3.1-5.8 3.1z"/></svg>',
};

/* ---------- contacto y redes ---------- */
(() => {
  const L = [[CONFIG.dm, 'Escríbeme por Instagram', 'Mensaje directo']];
  if (CONFIG.calendario) L.push([CONFIG.calendario, 'Agendar una llamada', 'Calendario']);
  if (CONFIG.correo) L.push(['mailto:' + CONFIG.correo, CONFIG.correo, 'Correo']);
  const redes = [['instagram', 'Instagram'], ['tiktok', 'TikTok'], ['youtube', 'YouTube']];
  let h = L.map(([u, t, k]) => `<a href="${u}" target="_blank" rel="noopener"><span>${t}</span><span class="mono">${k} ↗</span></a>`).join('');
  h += redes.map(([k, n]) => CONFIG[k]
    ? `<a href="${CONFIG[k]}" target="_blank" rel="noopener"><span>${n}</span><span class="mono">@ex.mkt ↗</span></a>`
    : `<div class="soon"><span>${n}</span><span class="mono">Próximamente</span></div>`).join('');
  $('#contact').innerHTML = h;
  $('#soc').innerHTML = redes.map(([k, n]) => CONFIG[k]
    ? `<a href="${CONFIG[k]}" target="_blank" rel="noopener" aria-label="${n}">${ICON[k]}${n}</a>`
    : `<span title="Próximamente">${ICON[k]}${n} · pronto</span>`).join('');
  $('#yr').textContent = new Date().getFullYear();
  if (CONFIG.precio) {
    $('#priceTxt').textContent = CONFIG.precio;
    $('#faqPrecio').textContent = `La mentoría cuesta ${CONFIG.precio}. En la llamada vemos si encaja contigo antes de nada.`;
  }
})();

/* ---------- reto: día que toca y números ---------- */
const reto = (() => {
  const R = CONFIG.reto, [y, m, d] = R.inicio.split('-').map(Number);
  const ini = new Date(y, m - 1, d), hoy = new Date(); hoy.setHours(0, 0, 0, 0);
  const dia = Math.floor((hoy - ini) / 864e5) + 1;
  const fecha = ini.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
  let n = 0, txt, chip;
  if (dia < 1) { const f = 1 - dia; txt = `Empieza el ${fecha} · ${f === 1 ? 'falta 1 día' : `faltan ${f} días`}`; chip = `Reto 0 → 90 · empieza el ${d}/${m}`; }
  else if (dia <= 90) { n = dia; txt = `En marcha desde el ${fecha}`; chip = `Reto en directo · Día ${dia}/90`; }
  else { n = 90; txt = 'Reto completado. Mira los números en Instagram.'; chip = 'Reto 0 → 90 completado'; }
  $('#cntTxt').textContent = txt; $('#retoChip').textContent = chip;
  if (R.actualizado) $('#statNote').textContent = `Seguidores de Instagram, TikTok y YouTube juntos, a ${R.actualizado}.`;
  else if (!R.seguidores && !R.conversaciones && !R.llamadas) $('#statNote').textContent = 'Punto de partida: cuenta nueva. Los números se actualizan cada sábado.';
  return { n };
})();
const cuenta = (el, to, dur = 1.6) => {
  if (!HAS_GSAP || REDUCE) { el.textContent = to.toLocaleString('es-ES'); return; }
  const o = { v: 0 }; gsap.to(o, { v: to, duration: dur, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v).toLocaleString('es-ES') });
};
new IntersectionObserver(([e], io) => {
  if (!e.isIntersecting) return; io.disconnect();
  cuenta($('#cntDia'), reto.n); $('#cntBar').style.width = (reto.n / 90 * 100) + '%';
  $$('.stat .val').forEach(v => cuenta(v, +CONFIG.reto[v.dataset.k] || 0));
}, { threshold: .35 }).observe($('.reto-grid'));

/* ---------- preguntas ---------- */
$$('.q button').forEach(b => b.addEventListener('click', () => {
  const q = b.parentElement, o = q.classList.contains('open');
  $$('.q').forEach(x => { x.classList.remove('open'); x.querySelector('button').setAttribute('aria-expanded', 'false'); });
  if (!o) { q.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  setTimeout(() => window.ScrollTrigger && ScrollTrigger.refresh(), 600);
}));

/* ---------- menú móvil ---------- */
$('#burger').addEventListener('click', () => {
  const o = document.body.classList.toggle('menu-open');
  $('#burger').setAttribute('aria-expanded', o);
  o ? lenis && lenis.stop() : lenis && lenis.start();
});

/* ---------- scroll suave y enlaces internos ---------- */
let lenis = null;
if (window.Lenis && !REDUCE) {
  lenis = new Lenis({ duration: 1.1, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  if (HAS_GSAP) { lenis.on('scroll', ScrollTrigger.update); gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const irA = sel => {
  document.body.classList.remove('menu-open'); $('#burger').setAttribute('aria-expanded', 'false'); lenis && lenis.start();
  const el = sel === '#top' ? 0 : $(sel); if (el === null) return;
  lenis ? lenis.scrollTo(el, { offset: sel === '#top' ? 0 : -40, duration: 1.4 }) : (el === 0 ? scrollTo({ top: 0, behavior: 'smooth' }) : el.scrollIntoView({ behavior: 'smooth' }));
};
$$('[data-link]').forEach(a => a.addEventListener('click', e => { const h = a.getAttribute('href'); if (h && h.startsWith('#')) { e.preventDefault(); irA(h); } }));

/* ---------- menú: se esconde al bajar y vuelve al subir ---------- */
let lastY = 0;
const onScroll = y => {
  const n = $('#nav'); n.classList.toggle('solid', y > 30);
  if (y > lastY + 4 && y > 400 && !document.body.classList.contains('menu-open')) n.classList.add('hidden');
  else if (y < lastY - 4) n.classList.remove('hidden');
  lastY = y;
};
lenis ? lenis.on('scroll', ({ scroll }) => onScroll(scroll)) : addEventListener('scroll', () => onScroll(scrollY), { passive: true });

/* ---------- luces que siguen al ratón (solo ordenador) ---------- */
if (matchMedia('(hover:hover)').matches && !REDUCE) {
  const hero = $('#hero'), img = $('#heroImg');
  hero.addEventListener('pointermove', e => { const r = img.getBoundingClientRect(); img.style.setProperty('--lx', (e.clientX - r.left) + 'px'); img.style.setProperty('--ly', (e.clientY - r.top) + 'px'); });
  $$('.step').forEach(c => c.addEventListener('pointermove', e => { const r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); }));
}

/* ---------- texto del problema palabra a palabra ---------- */
const man = $('#manif');
man.innerHTML = man.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');

/* ---------- animaciones ---------- */
if (HAS_GSAP && !REDUCE) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.to('.h-title .line > span', { y: 0, yPercent: 0, duration: 1.3, ease: 'expo.out', stagger: .1, delay: .15 });
  gsap.fromTo('#heroImg img', { scale: 1.12, opacity: 0 }, { scale: 1, opacity: 1, duration: 2.2, ease: 'expo.out' });
  gsap.to('.hero .rv', { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .1, delay: .45 });
  ScrollTrigger.batch('main > section:not(.hero) .rv', { start: 'top 90%', once: true, onEnter: b => gsap.to(b, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: .08 }) });
  gsap.to('#heroImg', { yPercent: 14, opacity: .35, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero-txt', { yPercent: -12, ease: 'none', scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.manifest .w', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '#manif', start: 'top 82%', end: 'bottom 50%', scrub: true } });
  gsap.from('.m-img img', { scale: 1.15, ease: 'none', scrollTrigger: { trigger: '.m-img', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.word', { yPercent: 50, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
  addEventListener('load', () => ScrollTrigger.refresh());
} else {
  $$('.manifest .w').forEach(w => w.style.opacity = 1);
}

/* ---------- formulario por pasos ---------- */
const PASOS = ['Sobre ti', 'Tu negocio', 'Tu situación', 'Encaje'], N = PASOS.length;
let paso = 1;
const val = id => $(id).value.trim();
const uno = n => ($(`input[name=${n}]:checked`) || {}).value || null;
const varios = n => $$(`input[name=${n}]:checked`).map(i => i.value);
// "Todas" en redes: marca todas; quitar una desmarca "Todas"
$$('input[name=redes]').forEach(i => i.addEventListener('change', () => {
  const todas = $('input[name=redes][value=Todas]'), resto = $$('input[name=redes]:not([value=Todas])');
  if (i === todas) resto.forEach(r => r.checked = todas.checked);
  else todas.checked = resto.every(r => r.checked);
}));
// "Nada todavía" no se mezcla con lo demás
$$('input[name=probado]').forEach(i => i.addEventListener('change', () => {
  const nada = $('input[name=probado][value="Nada todavía"]');
  if (i === nada && nada.checked) $$('input[name=probado]').forEach(r => { if (r !== nada) r.checked = false; });
  else if (i !== nada && i.checked) nada.checked = false;
}));
function ver(n) {
  paso = n;
  $$('.pane').forEach(p => p.classList.toggle('on', +p.dataset.p === n));
  $$('.f-prog i').forEach((s, i) => s.classList.toggle('on', i < n));
  $('#fStep').textContent = n <= N ? `Paso 0${n} / 0${N} · ${PASOS[n - 1]}` : 'Hecho';
  $('#fBack').style.visibility = n > 1 && n <= N ? 'visible' : 'hidden';
  $('#fNext').innerHTML = (n === N ? 'Enviar solicitud ' : 'Siguiente ') + ARROW;
  $('#fErr').textContent = '';
  const f = $('#form');
  if (f.getBoundingClientRect().top < 0) lenis ? lenis.scrollTo(f, { offset: -90, duration: .8 }) : f.scrollIntoView({ behavior: 'smooth' });
}
const marca = (id, ok) => { $(id).closest('.fld').classList.toggle('bad', !ok); return ok; };
const grupo = (n, multi) => { const ok = multi ? varios(n).length > 0 : !!uno(n); $(`[data-g=${n}]`).classList.toggle('bad', !ok); return ok; };
function valida(n) {
  let ok = true;
  if (n === 1) ok = [marca('#fNom', val('#fNom').length > 1), marca('#fMail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val('#fMail'))), marca('#fUser', val('#fUser').length > 1), grupo('redes', true)].every(Boolean);
  if (n === 2) ok = [marca('#fVende', val('#fVende').length > 1), grupo('precio'), grupo('facturacion'), grupo('tiempo'), grupo('seguidores')].every(Boolean);
  if (n === 3) ok = [grupo('leads'), marca('#fObj', val('#fObj').length > 2)].every(Boolean);
  if (n === 4) {
    ok = [grupo('cuando'), grupo('inversion'), grupo('presupuesto'), grupo('origen')].every(Boolean);
    if (ok && !$('#fOk').checked) { $('#fErr').textContent = 'Marca la casilla para poder enviarlo.'; return false; }
  }
  if (!ok) $('#fErr').textContent = 'Revisa los campos marcados.';
  return ok;
}
$$('#form input, #form textarea').forEach(el => el.addEventListener('input', () => { const f = el.closest('.fld'); f && f.classList.remove('bad'); }));
$$('#form .opts input').forEach(el => el.addEventListener('change', () => el.closest('.fld').classList.remove('bad')));
$('#fBack').addEventListener('click', () => ver(paso - 1));
$('#form').addEventListener('submit', e => { e.preventDefault(); $('#fNext').click(); });
const limpia = s => String(s).replace(/[<>&"]/g, '');

$('#fNext').addEventListener('click', async () => {
  if (!valida(paso)) return;
  if (paso < N) return ver(paso + 1);
  if ($('.hp').value) return; // trampa para bots
  const fila = {
    nombre: val('#fNom'), correo: val('#fMail'), usuario: val('#fUser'), redes: varios('redes').filter(r => r !== 'Todas'), whatsapp: val('#fWa') || null,
    vende: val('#fVende'), precio: uno('precio'), facturacion: uno('facturacion'), tiempo: uno('tiempo'), seguidores: uno('seguidores'),
    leads: uno('leads'), probado: varios('probado'), objetivo: val('#fObj'), problema: val('#fProb') || null,
    cuando: uno('cuando'), inversion: uno('inversion'), presupuesto: uno('presupuesto'), origen: uno('origen'),
  };
  const nombre = limpia(fila.nombre.split(' ')[0]);
  const conBD = CONFIG.supabase.url && CONFIG.supabase.key;
  let ok = false;
  if (conBD) {
    const b = $('#fNext'); b.disabled = true; b.textContent = 'Enviando…';
    try {
      const r = await fetch(CONFIG.supabase.url + '/rest/v1/solicitudes_x', { method: 'POST', headers: { apikey: CONFIG.supabase.key, Authorization: 'Bearer ' + CONFIG.supabase.key, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(fila) });
      ok = r.ok;
    } catch { ok = false; }
    b.disabled = false; b.innerHTML = 'Enviar solicitud ' + ARROW;
  }
  const resumen = [
    'Hola X, quiero aplicar a la mentoría.',
    `· Nombre: ${fila.nombre}`, `· Correo: ${fila.correo}`, `· Cuenta: ${fila.usuario} (${fila.redes.join(', ') || '-'})`,
    `· Vendo: ${fila.vende}`, `· Precio: ${fila.precio}`, `· Facturación: ${fila.facturacion}`, `· Vendiendo desde: ${fila.tiempo}`, `· Seguidores: ${fila.seguidores}`,
    `· Conversaciones al mes: ${fila.leads}`, `· He probado: ${fila.probado.join(', ') || '-'}`, `· Objetivo 90 días: ${fila.objetivo}`, `· Lo que me frena: ${fila.problema || '-'}`,
    `· Empezar: ${fila.cuando}`, `· Inversión: ${fila.inversion}`, `· Presupuesto: ${fila.presupuesto}`, `· Te conocí por: ${fila.origen}`,
  ].concat(fila.whatsapp ? [`· WhatsApp: ${fila.whatsapp}`] : []).join('\n');
  const A = [];
  if (ok) {
    $('#dTit').textContent = `Gracias, ${nombre}.`;
    $('#dTxt').textContent = 'Tengo tu solicitud. Miro tu cuenta y te escribo por mensaje muy pronto.';
    if (CONFIG.calendario) A.push(`<a class="btn btn-lg" href="${CONFIG.calendario}" target="_blank" rel="noopener">Elegir día y hora ${ARROW}</a>`);
    A.push(`<a class="btn btn-ghost" href="${CONFIG.dm}" target="_blank" rel="noopener">Escríbeme por Instagram</a>`);
  } else {
    $('#dTit').textContent = conBD ? `Casi, ${nombre}.` : `Último paso, ${nombre}.`;
    $('#dTxt').textContent = (conBD ? 'No se ha podido guardar ahora mismo. ' : '') + 'Pulsa el botón: tu solicitud se copia y se abre mi Instagram. Pégala en el chat y envíala.';
    A.push(`<button type="button" class="btn btn-lg" id="dCopy">Copiar y abrir Instagram ${ARROW}</button><small id="dCopied"></small>`);
    if (CONFIG.correo) A.push(`<a class="btn btn-ghost" href="mailto:${CONFIG.correo}?subject=${encodeURIComponent('Solicitud mentoría X')}&body=${encodeURIComponent(resumen)}">Mejor por correo</a>`);
  }
  if (fila.precio === 'Aún no vendo') A.push(`<small>Como aún no vendes, empieza por el plan gratis: escríbeme <b>PLAN</b> por Instagram.</small>`);
  $('#dActs').innerHTML = A.join('');
  const c = $('#dCopy');
  if (c) c.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(resumen); $('#dCopied').textContent = 'Copiado. Pégalo en el chat de Instagram.'; }
    catch { $('#dCopied').textContent = 'No se pudo copiar solo: escríbeme por Instagram.'; }
    window.open(CONFIG.dm, '_blank', 'noopener');
  });
  $('#fNav').classList.add('hide'); ver(N + 1);
});
