(() => {
  const root = document.documentElement;
  const preferences = document.querySelector('.preferences');
  const modes = [...document.querySelectorAll('[data-mode]')];
  const system = matchMedia('(prefers-color-scheme: dark)');
  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function save(key, val) {
    try { localStorage.setItem(key,val); } catch { /* The controls still work on this page. */ }
  }
  let mode = read('cz.profile.appearance') || 'light';
  function applyTheme() {
    root.dataset.theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    modes.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.mode === mode)));
  }
  modes.forEach(button => button.addEventListener('click', () => {
    mode = button.dataset.mode;
    save('cz.profile.appearance',mode);
    applyTheme();
  }));
  system.addEventListener('change', applyTheme);
  applyTheme();
  document.addEventListener('click', event => {
    if (preferences.open && !preferences.contains(event.target)) preferences.open = false;
  });
  document.addEventListener('keydown', event => {
    if(event.key === 'Escape' && preferences.open) {
      preferences.open = false;
      preferences.querySelector('summary').focus();
    }
  });
  const button = document.querySelector('[data-like]');
  if (button) {
    let liked = read('cz.profile.liked') === 'true';
    function paintLike() {
      button.setAttribute('aria-pressed',String(liked));
      button.querySelector('span').textContent = liked ? button.dataset.on : button.dataset.off;
    }
    button.addEventListener('click', () => {
      liked = !liked;
      save('cz.profile.liked',String(liked));
      paintLike();
    });
    paintLike();
  }
  const viewer = document.querySelector('.figure-viewer');
  if (viewer) {
    const picture = viewer.querySelector('.viewer-canvas img');
    const title = viewer.querySelector('#figure-title');
    const original = viewer.querySelector('.original-link');
    document.querySelectorAll('.figure-link').forEach(link => {
      link.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        picture.src = link.href;
        picture.alt = link.dataset.alt;
        title.textContent = link.dataset.caption;
        original.href = link.href;
        viewer.showModal();
      });
    });
    viewer.addEventListener('click', event => {
      if (event.target === viewer) viewer.close();
    });
  }
})();
