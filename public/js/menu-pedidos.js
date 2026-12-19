(() => {
  'use strict';

  const byId = id => document.getElementById(id);
  const input = byId('menu-search');
  const panels = [...document.querySelectorAll('#menu .cat')];
  const filters = [...document.querySelectorAll('.filters button')];
  const category = byId('category-select');
  const extras = byId('extras');
  const empty = byId('menu-empty');
  const clear = byId('menu-search-clear');
  const summary = document.querySelector('.menu-controls summary');

  function normalize(text) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/\bcap{1,2}u(?:cc|ch|c)inos?\b/g, 'capuchino')
      .replace(/\bfrapp?es?\b/g, 'frape')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }

  const products = panels.flatMap(panel => {
    const heading = panel.querySelector('h3').textContent;
    return [...panel.querySelectorAll('li[data-tags]')].map(row => {
      const fields = [...row.querySelectorAll('.product-order, .b, .d, .p')];
      const text = normalize([heading, ...fields.map(field => field.textContent)].join(' '));
      return {row, text, tags: row.dataset.tags.split(' ')};
    });
  });

  let filter = '';
  function update() {
    const words = normalize(input.value).split(' ').filter(Boolean);
    let total = 0;
    for (const {row, text, tags} of products) {
      row.hidden = !words.every(word => text.includes(word)) || Boolean(filter && !tags.includes(filter));
      if (!row.hidden) total++;
    }
    panels.forEach(panel => {
      panel.hidden = !panel.querySelector('li:not([hidden])');
    });
    extras.hidden = Boolean(words.length || filter);
    byId('menu-results').textContent = total + (total === 1 ? ' producto encontrado' : ' productos encontrados');
    empty.hidden = total > 0;
    clear.hidden = !input.value;
    filters.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.f === filter)));
    summary.textContent = filter ? filters.find(button => button.dataset.f === filter).textContent : 'Filtros';
  }

  function reset() {
    input.value = '';
    filter = '';
    update();
  }

  input.addEventListener('input', update);
  clear.addEventListener('click', () => {
    input.value = '';
    update();
    input.focus();
  });
  byId('menu-reset').addEventListener('click', () => {
    reset();
    input.focus();
  });
  filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.f;
    update();
  }));

  category.addEventListener('change', () => {
    const target = byId(category.value);
    if (!target) return;
    reset();
    category.value = '';
    if (location.hash === '#' + target.id) target.scrollIntoView();
    else location.hash = target.id;
  });

  function followHash() {
    const hash = location.hash;
    if (hash === '#mazapan' || hash === '#sin-cafe') {
      input.value = hash === '#mazapan' ? 'mazapán' : '';
      filter = hash === '#sin-cafe' ? 'sc' : '';
      update();
      byId('menu').scrollIntoView();
      return;
    }
    const target = byId(hash.slice(1));
    if (target?.closest('[hidden]') && target.closest('#menu')) {
      reset();
      target.scrollIntoView();
    }
  }

  update();
  followHash();
  window.addEventListener('hashchange', followHash);

  let selected = '';
  function track(name, data) {
    window.umami?.track?.(name, data);
  }

  const providers = [
    ['rappi.com.mx', 'Rappi'],
    ['oia.didiglobal.com', 'DiDi Food'],
    ['ubereats.com', 'Uber Eats']
  ];

  document.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (link.origin === location.origin && link.hash) {
      const target = byId(link.hash.slice(1));
      if (target?.matches('.cat, #extras, #galleta-cookies, #menu')) reset();
      if (link.hash === location.hash) followHash();
      if (link.hash === '#pedir') {
        selected = link.dataset.product || link.querySelector('h3')?.textContent || '';
        byId('pedir-h').textContent = selected || '¿Dónde quieres pedir?';
        byId('order-help').textContent = selected
          ? 'Elige tu app y busca este producto en la tienda de Dulce Fuga.'
          : 'Elige tu app para consultar cobertura y disponibilidad.';
        if (selected) track('Producto elegido', {producto: selected});
      }
    }
    const provider = providers.find(([host]) => link.hostname === host || link.hostname.endsWith('.' + host));
    if (provider) track('Abrir app', {app: provider[1], producto: link.matches('.apps a') ? selected : ''});
  });

  input.addEventListener('change', () => {
    if (input.value.trim() && !empty.hidden) track('Búsqueda sin resultados', {filtro: filter || 'todos'});
  });
})();
