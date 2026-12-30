import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { stripTypeScriptTypes } from 'node:module';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { servicios } from '../src/data/servicios.ts';
import { clientesDestacados, clientesPorServicio, testimonios } from '../src/data/clientes.ts';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('la salida pública de la landing contiene contenido real, sin metodología ni calculadoras incrustadas, y todas las anclas resuelven', () => {
  const html = read('../dist/index.html');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'Identificadores duplicados en index.html');
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), target);
  assert.equal(servicios.length, 6);
  assert.equal(clientesDestacados.length, 20);
  assert.equal(clientesPorServicio.length, 5);
  assert.equal(clientesPorServicio.flatMap((grupo) => grupo.empresas).length, 37);
  for (const grupo of clientesPorServicio) for (const nombre of grupo.empresas) assert.ok(html.includes(nombre), nombre);
  for (const nombre of clientesDestacados) {
    assert.ok(html.includes(nombre), nombre);
    assert.ok(html.includes(`alt="Logotipo oficial de ${nombre}"`), `Logo de ${nombre}`);
  }
  assert.match(html, /clients-marquee-track[^>]*animate-marquee/);
  assert.match(html, /testimonials-grid/);
  assert.equal(testimonios.length, 6);
  for (const testimonio of testimonios) {
    assert.ok(html.includes(testimonio.cita), testimonio.empresa);
    assert.ok(html.includes(`alt="Logotipo oficial de ${testimonio.empresa}"`), `Logo de ${testimonio.empresa}`);
  }
  assert.match(html, /Política de Tratamiento de Datos Personales\./);
  assert.match(html, /NIT N° 890\.936\.772 – 4/);
  assert.doesNotMatch(html, /Lorem ipsum|Texto provisional|relleno provisional|conversor/i);
  assert.doesNotMatch(html, /Imagen de referencia</);
  assert.doesNotMatch(html, /image-lightbox|data-lightbox-trigger|cursor-zoom-in|Clic para ampliar|Ampliar foto/i);
  assert.ok(html.includes('https://www.instagram.com/p/C7kjm7dRlBs/'), 'Enlace de Instagram');
  assert.ok(html.includes('https://www.facebook.com/rpiedrahitacontadores'), 'Enlace de Facebook');
  assert.ok(html.includes('/CALENDARIO_rp.pdf'), 'Enlace a Calendario Tributario 2026');
  assert.ok(html.includes('/CARTILLA_RP.pdf'), 'Enlace a Cartilla Tributaria 2026');
  assert.ok(html.includes('href="/herramientas"'), 'Enlace a página independiente de herramientas');
  assert.doesNotMatch(html, /id="metodologia"|Cerca de su empresa\.|En cada paso\./);
  assert.doesNotMatch(html, /id="validador-revisoria"|id="convertidor-uvt"|id="rf-tipo-sociedad"|id="uvt-valor-unitario"/);
  assert.equal(existsSync(new URL('../dist/CALENDARIO_rp.pdf', import.meta.url)), true);
  assert.equal(existsSync(new URL('../dist/CARTILLA_RP.pdf', import.meta.url)), true);
  assert.equal(existsSync(new URL('../dist/indicadores.json', import.meta.url)), true);
  assert.equal(existsSync(new URL('../dist/favicon.png', import.meta.url)), true);
  assert.match(html, /geo\.region" content="CO-ANT"/);
  assert.match(html, /OfferCatalog/);
  assert.equal(existsSync(new URL('../dist/robots.txt', import.meta.url)), false);
  assert.equal(existsSync(new URL('../dist/sitemap.xml', import.meta.url)), true);
  assert.equal(existsSync(new URL('../dist/llms.txt', import.meta.url)), true);
  assert.equal(existsSync(new URL('../dist/site.webmanifest', import.meta.url)), true);
  const htmlSinPolitica = html.replace(/<dialog id="politica-tratamiento-datos"[\s\S]*?<\/dialog>/, '');
  const sitioSource = read('../src/data/sitio.ts');
  const waMatch = sitioSource.match(/export const WHATSAPP_NUMERO = '(\d+)';/);
  assert.ok(waMatch, 'Debe existir la constante global WHATSAPP_NUMERO en sitio.ts');
  const waNum = waMatch[1];
  const waFormateado = `+57 ${waNum.slice(0, 3)} ${waNum.slice(3, 6)} ${waNum.slice(6, 8)} ${waNum.slice(8)}`;
  const waSchema = `+57-${waNum.slice(0, 3)}-${waNum.slice(3)}`;
  assert.ok(html.includes(`https://wa.me/57${waNum}`), 'Enlace global de WhatsApp en landing');
  assert.ok(html.includes(waFormateado), 'Número global de WhatsApp en landing');
  assert.ok(html.includes(waSchema), 'Teléfono WhatsApp en Schema.org');
  assert.doesNotMatch(html, /3148926596|314 892 65 96|314-8926596/);
  assert.ok(read('../dist/llms.txt').includes(waFormateado), 'Número global de WhatsApp en llms.txt');
  assert.doesNotMatch(htmlSinPolitica, /500\+|0 sanciones|gratis|gratuita|Construcol|AndesLogística/i);
  assert.match(html, /fetchpriority="high"/);
  assert.match(html, /srcset="[^"]+\.webp/);
  assert.match(html, /<noscript>/);
  assert.match(html, /og:image/);
  assert.equal(existsSync(new URL('../dist/laboratorio-fondos/index.html', import.meta.url)), false);
});

test('la página independiente /herramientas contiene todas las calculadoras, descargables y la nota de valores de referencia 2026', () => {
  assert.equal(existsSync(new URL('../dist/herramientas/index.html', import.meta.url)), true);
  const html = read('../dist/herramientas/index.html');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
  assert.equal(ids.length, new Set(ids).size, 'Identificadores duplicados en herramientas/index.html');
  for (const [, target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target), target);

  assert.match(html, /id="nota-referencia-2026"/);
  assert.match(html, /valores oficiales de referencia del año 2026/i);
  assert.match(html, /Resolución DIAN 000238 del 15 de diciembre de 2025/);
  assert.match(html, /Decreto 0159 del 19 de febrero de 2026/);
  assert.match(html, /Decreto 1470 del 29 de diciembre de 2025/);
  assert.doesNotMatch(html, /Decreto 1469|1\.423\.500/);
  assert.match(html, /Decreto 0572/);
  assert.match(html, /Calendario Tributario 2026/);
  assert.match(html, /Cartilla Tributaria 2026/);
  assert.match(html, /Compruebe si su empresa está obligada a tener Revisor Fiscal/);
  assert.match(html, /id="aviso-responsabilidad"/);
  assert.match(html, /id="validador-revisoria"/);
  assert.match(html, /id="convertidor-uvt"/);
  assert.doesNotMatch(html, /conversor/i);
  assert.match(html, /id="rf-tipo-sociedad"/);
  assert.match(html, /id="uvt-valor-unitario"/);
  assert.ok(html.includes('/CALENDARIO_rp.pdf'), 'Calendario Tributario 2026 en herramientas');
  assert.ok(html.includes('/CARTILLA_RP.pdf'), 'Cartilla Tributaria 2026 en herramientas');
  assert.ok(html.includes('href="/#servicios"'), 'Navegación de retorno a secciones de la landing');
  assert.ok(html.includes('href="/#contacto"'), 'Navegación de retorno a contacto');
  assert.match(html, /Plus\+Jakarta\+Sans/);
});

test('las calculadoras tributarias formatean miles, TRM con 2 decimales y calculan topes y conversiones UVT-COP con valores de referencia 2026', async () => {
  const makeEl = (initial = '') =>
    Object.assign(new EventTarget(), {
      value: initial,
      textContent: '',
      className: '',
      hidden: true,
      selectionStart: initial.length,
      setSelectionRange(pos) {
        this.selectionStart = pos;
      },
    });

  const elements = {
    'rf-tipo-sociedad': makeEl('topes'),
    'rf-smlmv-base': makeEl('1.750.905'),
    'rf-activos': makeEl(''),
    'rf-ingresos': makeEl(''),
    'rf-tope-activos-label': makeEl(),
    'rf-tope-ingresos-label': makeEl(),
    'rf-resultado-box': makeEl(),
    'rf-resultado-titulo': makeEl(),
    'rf-resultado-detalle': makeEl(),
    'uvt-valor-unitario': makeEl('52.374'),
    'uvt-input-cantidad': makeEl('10'),
    'uvt-input-pesos': makeEl('523.740'),
    'uvt-resultado-concepto': makeEl(),
    'uvt-resultado-valor': makeEl(),
    'uvt-formula-detalle': makeEl(),
    'badge-vigencia-dot': makeEl(),
    'texto-vigencia-indicadores': makeEl(),
    'trm-live-pill': makeEl(),
    'trm-live-text': makeEl(),
  };

  const presetBtn = Object.assign(new EventTarget(), {
    getAttribute: (attr) => (attr === 'data-uvt-preset' ? '1400' : 'Tope Ingresos / Consumos Renta PN 2026 (1.400 UVT · Arts. 592–594-3 E.T.)'),
  });

  const document = Object.assign(new EventTarget(), {
    activeElement: null,
    getElementById: (id) => elements[id] || null,
    querySelectorAll: () => [presetBtn],
  });

  const sandbox = {
    document,
    Event,
    Intl,
    Date,
    Math,
    Number,
    String,
    Boolean,
    Array,
    Promise,
    fetch: (url) => {
      if (String(url).includes('32sa-8pi3')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve([{ valor: '3757.08' }]),
        });
      }
      return Promise.resolve({ ok: false });
    },
  };

  const script = read('../src/components/TaxToolsSection.astro').match(/<script>([\s\S]*?)<\/script>/)[1];
  runInNewContext(stripTypeScriptTypes(script), sandbox);
  await new Promise((resolve) => setTimeout(resolve, 20));

  // Validar TRM con separador de miles y exactamente dos decimales
  assert.equal(elements['trm-live-pill'].hidden, false);
  assert.match(elements['trm-live-text'].textContent, /3\.757,08 COP\/USD/);

  // Validar formateo contable con puntos de miles y tope de Revisoría Fiscal con SMLMV 2026 ($8.754.525.000)
  elements['rf-activos'].value = '9000000000';
  elements['rf-activos'].dispatchEvent(new Event('input'));
  assert.equal(elements['rf-activos'].value, '9.000.000.000');
  assert.match(elements['rf-resultado-titulo'].textContent, /^SÍ está obligada/);

  elements['rf-activos'].value = '7500000000';
  elements['rf-activos'].dispatchEvent(new Event('input'));
  assert.equal(elements['rf-activos'].value, '7.500.000.000');
  assert.match(elements['rf-resultado-titulo'].textContent, /^No supera los topes/);

  // Validar preset UVT (con separador de miles en UVT y en COP) y conversión inversa Pesos -> UVT
  presetBtn.dispatchEvent(new Event('click'));
  assert.equal(elements['uvt-input-cantidad'].value, '1.400');
  assert.equal(elements['uvt-input-pesos'].value, '73.323.600');
  assert.match(elements['uvt-resultado-valor'].textContent, /1\.400 UVT = \$ 73\.323\.600 COP/);

  elements['uvt-input-pesos'].value = '523740';
  elements['uvt-input-pesos'].dispatchEvent(new Event('input'));
  assert.equal(elements['uvt-input-pesos'].value, '523.740');
  assert.equal(elements['uvt-input-cantidad'].value, '10');
});

test('las siete rutas retiradas redirigen a la sección de servicios', () => {
  for (const path of ['servicios', ...servicios.map((servicio) => `servicios/${servicio.slug}`)]) {
    const html = read(`../dist/${path}/index.html`);
    assert.match(html, /http-equiv="refresh" content="0;url=\/#servicios"/);
    assert.match(html, /href="\/#servicios"/);
    assert.doesNotMatch(html, /<h1/);
  }
});

test('pausa, pestaña oculta y movimiento reducido detienen las partículas sin duplicar ciclos', () => {
  const preference = Object.assign(new EventTarget(), { matches: false });
  const label = { textContent: '' };
  const control = Object.assign(new EventTarget(), {
    hidden: true, disabled: false, title: '', attributes: {},
    querySelector: () => label,
    setAttribute(name, value) { this.attributes[name] = value; },
  });
  let width = 390;
  const context2d = Object.fromEntries(['setTransform', 'clearRect', 'beginPath', 'arc', 'fill', 'moveTo', 'lineTo', 'stroke'].map((name) => [name, () => {}]));
  const canvas = {
    dataset: {}, style: {},
    parentElement: { getBoundingClientRect: () => ({ width, height: 844 }) },
    getContext: () => context2d,
    getBoundingClientRect: () => ({ left: 0, top: 0 }),
  };
  const document = Object.assign(new EventTarget(), {
    hidden: false, readyState: 'complete', documentElement: { dataset: {} },
    querySelector: () => control,
    getElementById: () => canvas,
  });
  const window = Object.assign(new EventTarget(), { matchMedia: () => preference, devicePixelRatio: 1 });
  const frames = new Map();
  let frameId = 0;
  const sandbox = { document, window, Event,
    requestAnimationFrame: (callback) => { frames.set(++frameId, callback); return frameId; },
    cancelAnimationFrame: (id) => frames.delete(id),
  };
  for (const component of ['MotionControl', 'ParticleNetwork']) {
    const script = read(`../src/components/${component}.astro`).match(/<script>([\s\S]*?)<\/script>/)[1];
    runInNewContext(stripTypeScriptTypes(script), sandbox);
  }
  assert.equal(frames.size, 1);
  assert.ok(Number(canvas.dataset.nodeCount) <= 28);
  control.dispatchEvent(new Event('click'));
  assert.equal(frames.size, 0);
  assert.equal(document.documentElement.dataset.motion, 'paused');
  assert.equal(canvas.dataset.running, 'false');
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  document.hidden = false;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(frames.size, 0, 'La pausa manual se conserva al regresar');
  control.dispatchEvent(new Event('click'));
  assert.equal(frames.size, 1);
  document.hidden = true;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(frames.size, 0);
  document.hidden = false;
  document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(frames.size, 1);
  preference.matches = true;
  preference.dispatchEvent(new Event('change'));
  assert.equal(frames.size, 0);
  assert.equal(control.disabled, true);
  assert.equal(label.textContent, 'Movimiento reducido');
  width = 1440;
  window.dispatchEvent(new Event('resize'));
  assert.equal(frames.size, 0, 'Redimensionar no reactiva el movimiento');
  preference.matches = false;
  preference.dispatchEvent(new Event('change'));
  assert.equal(frames.size, 1);
  assert.equal(control.disabled, false);
});
