{
  // Menu móvel
  const btn = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Filtro de categorias em Atualidades Jurídicas (#familia, #agrario, #ambiental, #legislacao)
  const filters = document.querySelector('.filters');
  if (filters) {
    const cards = [...document.querySelectorAll('[data-cat]')];
    const empty = document.querySelector('.empty');
    const apply = (cat) => {
      let shown = 0;
      for (const c of cards) {
        const ok = !cat || c.dataset.cat === cat;
        c.hidden = !ok;
        if (ok) shown++;
      }
      for (const b of filters.querySelectorAll('button')) {
        b.setAttribute('aria-pressed', (b.dataset.f || '') === (cat || '') ? 'true' : 'false');
      }
      if (empty) empty.hidden = shown > 0;
    };
    filters.addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (!b) return;
      const cat = b.dataset.f || '';
      apply(cat);
      try { history.replaceState(null, '', cat ? '#' + cat : location.pathname); } catch (err) {}
    });
    const fromHash = () => apply(location.hash.replace('#', ''));
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // Copiar link do artigo
  const copy = document.querySelector('[data-copy]');
  if (copy) {
    const msg = document.querySelector('.share .msg');
    copy.addEventListener('click', async () => {
      const url = copy.dataset.copy;
      try {
        await navigator.clipboard.writeText(url);
        if (msg) msg.textContent = 'Link copiado.';
      } catch (err) {
        if (msg) msg.textContent = url;
      }
    });
  }

  // Formulário de contato: compõe a mensagem e abre o WhatsApp
  const form = document.getElementById('contato-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const txt = [
        'Olá, Dra. Natalia. Vim pelo site.',
        'Nome: ' + (d.get('nome') || '').toString().trim(),
        'Cidade: ' + (d.get('cidade') || '').toString().trim(),
        'Assunto: ' + (d.get('assunto') || '').toString(),
        '',
        (d.get('mensagem') || '').toString().trim()
      ].join('\n');
      const url = 'https://wa.me/' + form.dataset.wa + '?text=' + encodeURIComponent(txt);
      const out = document.getElementById('form-out');
      const a = document.createElement('a');
      a.href = url; a.target = '_blank'; a.rel = 'noopener';
      document.body.appendChild(a); a.click(); a.remove();
      if (out) {
        out.textContent = '';
        const p = document.createElement('span');
        p.textContent = 'Se o WhatsApp não abrir automaticamente, ';
        const l = document.createElement('a');
        l.href = url; l.target = '_blank'; l.rel = 'noopener'; l.textContent = 'toque aqui para enviar a mensagem';
        out.append(p, l, document.createTextNode('.'));
      }
    });
  }
}
