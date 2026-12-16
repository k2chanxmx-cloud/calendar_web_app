(() => {
  let busy = false, timer;
  const overlay = document.createElement('div');
  overlay.id = 'loading-overlay';
  overlay.hidden = true;
  overlay.innerHTML = '<div class="loading-panel" role="status" aria-live="polite"><span class="loading-spinner" aria-hidden="true"></span><strong></strong><small>少々お待ちください</small></div>';
  document.body.append(overlay);
  function start(message) {
    if (busy) return false;
    busy = true;
    overlay.querySelector('strong').textContent = message;
    overlay.querySelector('small').textContent = '少々お待ちください';
    overlay.hidden = false;
    document.body.setAttribute('aria-busy','true');
    timer = setTimeout(() => { overlay.querySelector('small').textContent = '通信に時間がかかっています。再登録せずお待ちください。'; }, 12000);
    return true;
  }
  function stop() {
    clearTimeout(timer);
    busy = false;
    overlay.hidden = true;
    document.body.removeAttribute('aria-busy');
  }
  document.addEventListener('submit', event => {
    if (event.defaultPrevented) return;
    if (busy) { event.preventDefault(); return; }
    const form = event.target;
    const path = new URL(form.action, location.href).pathname;
    const message = path === '/shisha' ? 'シーシャ記録を保存しています…' : path === '/add' ? '予定を登録しています…' : path.startsWith('/edit/') ? '予定を更新しています…' : path.startsWith('/delete/') ? '予定を削除しています…' : 'ログインしています…';
    start(message);
  });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (busy) { event.preventDefault(); event.stopImmediatePropagation(); return; }
    const a = event.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.getAttribute('href').startsWith('#')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/^\/(shisha|calendar|day\/|new|edit\/)/.test(url.pathname)) return;
    if (url.href === location.href) return;
    start('読み込み中…');
  }, true);
  window.addEventListener('pageshow', stop);
  window.addEventListener('pagehide', stop);
})();