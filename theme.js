(() => {
  const themes = [
    ['cyan', 'Biru cyan', '#67e8f9', '#818cf8'],
    ['emerald', 'Hijau', '#6ee7b7', '#2dd4bf'],
    ['sunset', 'Oranye senja', '#fbbf24', '#fb7185'],
    ['violet', 'Ungu', '#d8b4fe', '#818cf8']
  ];
  const root = document.documentElement;
  let current = 'cyan';
  try { current = localStorage.getItem('theme') || current; } catch {}
  if (!themes.some(t => t[0] === current)) current = 'cyan';
  root.dataset.theme = current; // dipasang sejak awal agar tidak berkedip

  document.addEventListener('DOMContentLoaded', () => {
    const box = document.createElement('div');
    box.className = 'theme-picker';
    box.innerHTML = '<div class="swatches"></div><button type="button" aria-label="Pilih warna tema" aria-expanded="false">🎨</button>';
    const list = box.firstChild, toggle = box.lastChild;
    const setOpen = open => {
      box.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    themes.forEach(([id, name, a, b]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.title = name;
      btn.setAttribute('aria-label', name);
      btn.setAttribute('aria-pressed', String(id === current));
      btn.style.background = `linear-gradient(135deg,${a},${b})`;
      btn.onclick = () => {
        root.dataset.theme = id;
        try { localStorage.setItem('theme', id); } catch {}
        list.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === btn)));
      };
      list.appendChild(btn);
    });
    toggle.onclick = () => setOpen(!box.classList.contains('open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
    document.body.appendChild(box);
  });
})();
