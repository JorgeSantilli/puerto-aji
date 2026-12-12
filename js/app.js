(() => {
  'use strict';

  const ars = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
  const LOGO = 'img/marca/logo.webp';
  let WA = '5492664830202';
  let data = null;

  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const waLink = (text) => `https://wa.me/${WA}?text=${encodeURIComponent(text)}`;
  const cash = (precio, pct) => Math.round(precio * (100 - pct) / 100);

  function wireStaticWa() {
    document.querySelectorAll('[data-wa]').forEach((a) => { a.href = waLink(a.dataset.wa); });
  }

  function media(p, cls = '') {
    if (p.fotos && p.fotos.length) {
      const f = p.fotos[0];
      return `<img class="${cls}" src="img/productos/${esc(f)}" alt="${esc(p.nombre)}" loading="lazy" decoding="async" width="600" height="600">`;
    }
    return `<div class="ph"><img src="${LOGO}" alt="" loading="lazy"></div>`;
  }

  function priceBlock(p, v) {
    const variante = v || p.variantes[0];
    const multiple = !v && p.variantes.length > 1;
    const precio = multiple ? Math.min(...p.variantes.map((x) => x.precio)) : variante.precio;
    if (!precio) return `<p class="price"><span class="price__list">Consultar precio</span></p>`;
    return `<p class="price">
      ${multiple ? '<span class="price__from">Desde </span>' : ''}<span class="price__list">${ars.format(precio)}</span>
      ${p.descuento ? `<span class="price__cash">${ars.format(cash(precio, p.descuento))} en 1 pago (${p.descuento}% OFF)</span>` : ''}
    </p>`;
  }

  function waText(p, v) {
    const variante = v || p.variantes[0];
    const label = p.variantes.length > 1 || variante.nombre !== 'Unidad' ? ` (${variante.nombre})` : '';
    return `¡Hola Puerto Ají! Me interesa: ${p.nombre}${label} — ${ars.format(variante.precio)}. ¿Está disponible?`;
  }

  function card(p) {
    return `<article class="card" data-cat="${esc(p.categoria)}">
      <button class="card__media" type="button" data-open="${esc(p.id)}" aria-label="Ver detalle de ${esc(p.nombre)}">
        ${media(p)}
        ${p.destacado ? '<span class="card__tag">Destacado</span>' : ''}
      </button>
      <div class="card__body">
        <p class="card__wood">${esc(p.madera)}</p>
        <h3 class="card__title"><button type="button" data-open="${esc(p.id)}">${esc(p.nombre)}</button></h3>
        <p class="card__size">${esc(p.medidas[0])}</p>
        ${priceBlock(p)}
        <a class="btn btn--wa btn--sm btn--block" href="${waLink(waText(p))}" target="_blank" rel="noopener">
          <svg aria-hidden="true" viewBox="0 0 24 24"><use href="#i-wa"/></svg><span>Pedir por WhatsApp</span>
        </a>
      </div>
    </article>`;
  }

  function renderGrid(cat) {
    const list = data.productos
      .filter((p) => p.disponible !== false)
      .filter((p) => !cat || cat === 'todos' || p.categoria === cat)
      .sort((a, b) => (b.destacado - a.destacado) || (a.ficha - b.ficha));
    $('#grid').innerHTML = list.length ? list.map(card).join('') : '<p class="loading">No hay productos en esta categoría por ahora.</p>';
  }

  function renderFilters() {
    const cats = [{ id: 'todos', nombre: 'Todos' }, ...data.categorias.filter((c) => data.productos.some((p) => p.categoria === c.id))];
    const box = $('.filters');
    box.innerHTML = cats.map((c, i) => `<button class="chip" type="button" data-cat="${esc(c.id)}" aria-pressed="${i === 0}">${esc(c.nombre)}</button>`).join('');
    box.addEventListener('click', (e) => {
      const b = e.target.closest('.chip');
      if (!b) return;
      box.querySelectorAll('.chip').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      renderGrid(b.dataset.cat);
    });
  }

  function openModal(id) {
    const p = data.productos.find((x) => x.id === id);
    if (!p) return;
    const modal = $('#modal');
    const fotos = p.fotos || [];
    const gallery = fotos.length
      ? `<div class="gallery__main"><img id="g-main" src="img/productos/${esc(fotos[0])}" alt="${esc(p.nombre)}"></div>
         ${fotos.length > 1 ? `<div class="gallery__thumbs">${fotos.map((f, i) => `<button type="button" data-src="img/productos/${esc(f)}" aria-current="${i === 0}" aria-label="Foto ${i + 1}"><img src="img/productos/${esc(f)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}`
      : `<div class="gallery__main">${media(p)}</div>`;
    const variants = p.variantes.length > 1
      ? `<fieldset class="variants"><legend>Elegí</legend>${p.variantes.map((v, i) => `<label><input type="radio" name="var" value="${i}" ${i === 0 ? 'checked' : ''}><span>${esc(v.nombre)}</span></label>`).join('')}</fieldset>`
      : '';

    $('.modal__body', modal).innerHTML = `
      <div class="gallery">${gallery}</div>
      <div class="detail">
        <p class="card__wood">${esc(p.madera)}</p>
        <h2 id="m-title">${esc(p.nombre)}</h2>
        <p>${esc(p.descripcion)}</p>
        <dl>
          <dt>Uso</dt><dd>${esc(p.uso)}</dd>
          <dt>Madera</dt><dd>${esc(p.madera)} de las Sierras de San Luis</dd>
          <dt>Medidas</dt><dd>${p.medidas.map(esc).join('<br>')}</dd>
        </dl>
        ${variants}
        <div id="m-price">${priceBlock(p, p.variantes[0])}</div>
        <a id="m-wa" class="btn btn--wa btn--block" href="${waLink(waText(p, p.variantes[0]))}" target="_blank" rel="noopener">
          <svg aria-hidden="true" viewBox="0 0 24 24"><use href="#i-wa"/></svg><span>Pedir por WhatsApp</span>
        </a>
        <p class="note">Medidas aproximadas: cada pieza es única y la veta varía. Precios sujetos a cambio; te confirmamos al consultar.</p>
      </div>`;

    modal.querySelectorAll('input[name="var"]').forEach((r) => r.addEventListener('change', () => {
      const v = p.variantes[Number(r.value)];
      $('#m-price', modal).innerHTML = priceBlock(p, v);
      $('#m-wa', modal).href = waLink(waText(p, v));
    }));
    const thumbs = modal.querySelector('.gallery__thumbs');
    if (thumbs) thumbs.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      $('#g-main', modal).src = b.dataset.src;
      thumbs.querySelectorAll('button').forEach((x) => x.setAttribute('aria-current', String(x === b)));
    });

    modal.showModal();
    history.replaceState(null, '', `#p-${p.id}`);
  }

  function setupModal() {
    const modal = $('#modal');
    $('.modal__close', modal).addEventListener('click', () => modal.close());
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', () => { if (location.hash.startsWith('#p-')) history.replaceState(null, '', '#catalogo'); });
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-open]');
      if (b) openModal(b.dataset.open);
    });
  }

  async function init() {
    wireStaticWa();
    setupModal();
    try {
      const res = await fetch('data/productos.json', { cache: 'no-cache' });
      data = await res.json();
      if (data.whatsapp) { WA = data.whatsapp; wireStaticWa(); }
      renderFilters();
      renderGrid('todos');
      if (data.actualizado) {
        const d = new Date(data.actualizado + 'T12:00:00');
        $('#updated').textContent = `Precios actualizados al ${d.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })}.`;
      }
      const m = location.hash.match(/^#p-(.+)$/);
      if (m) openModal(decodeURIComponent(m[1]));
    } catch (err) {
      $('#grid').innerHTML = `<p class="loading">No pudimos cargar el catálogo. Escribinos por <a href="${waLink('¡Hola Puerto Ají! Quería ver el catálogo.')}">WhatsApp</a>.</p>`;
      console.error(err);
    }
  }

  init();
})();
