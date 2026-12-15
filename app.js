// Protección contra "clickjacking": en el sitio público, la página no se deja mostrar dentro de otro sitio.
if (location.hostname.endsWith('github.io') && window.top !== window.self) {
  try { window.top.location = window.self.location.href; } catch (e) { document.documentElement.style.display = 'none'; }
}
{
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const card = t => `<div class="tip"><h4>${esc(t.titulo)}</h4><p>${esc(t.texto)}</p></div>`;
  const fill = (id, list) => { document.getElementById(id).innerHTML = (Array.isArray(list) ? list.slice(0, 6) : []).map(card).join(''); };
  const fmt = f => {
    const [y, m, d] = String(f || '').split('-').map(Number);
    if (!y) return '';
    return new Date(y, m - 1, d).toLocaleDateString('es-CR', {weekday:'long', day:'numeric', month:'long'});
  };
  fetch('tips.json', {cache:'no-store'}).then(r => r.json()).then(data => {
    fill('am-tips', data.adultoMayor?.consejos); fill('am-glp', data.adultoMayor?.glp1);
    fill('ad-tips', data.adultos?.consejos); fill('ad-glp', data.adultos?.glp1);
    document.querySelectorAll('.fecha').forEach(el => el.textContent = data.fecha ? 'Semana del ' + fmt(data.fecha) : '');
  }).catch(() => {
    ['am-tips','ad-tips'].forEach(id => document.getElementById(id).innerHTML = '<p>Los consejos de esta semana no cargaron. Intente de nuevo en un momento.</p>');
  });

  const svcs = [...document.querySelectorAll('.svc')];
  svcs.forEach(b => b.addEventListener('click', () => {
    const open = b.getAttribute('aria-expanded') !== 'true';
    svcs.forEach(o => { o.setAttribute('aria-expanded', 'false'); document.getElementById(o.getAttribute('aria-controls')).hidden = true; });
    if (open) { b.setAttribute('aria-expanded', 'true'); const p = document.getElementById(b.getAttribute('aria-controls')); p.hidden = false; }
  }));

  const tabs = [...document.querySelectorAll('[role=tab]')];
  const show = id => {
    tabs.forEach(t => {
      const on = t.id === id;
      t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(t.id));
    t.addEventListener('keydown', e => {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      const nx = tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
      show(nx.id); nx.focus();
    });
  });
  const route = () => {
    if (location.hash === '#adultos') { show('t-ad'); document.getElementById('consejos').scrollIntoView(); }
    else if (location.hash === '#adultos-mayores') { show('t-am'); document.getElementById('consejos').scrollIntoView(); }
  };
  window.addEventListener('hashchange', route); route();
}
