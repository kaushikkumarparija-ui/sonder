/* ══════════════════════════════════════════════
   SONDER — Toast Notification System
   ══════════════════════════════════════════════ */

const Toast = (() => {
  let _container = null;

  function _getContainer() {
    if (!_container) _container = document.getElementById('toast-container');
    return _container;
  }

  return {
    show(message, opts = {}) {
      const c = _getContainer();
      if (!c) return;
      const el = document.createElement('div');
      el.className = 'toast';
      el.textContent = opts.icon ? opts.icon + ' ' + message : message;
      c.appendChild(el);
      const duration = opts.duration || 2600;
      setTimeout(() => {
        el.classList.add('dismissing');
        setTimeout(() => el.remove(), 320);
      }, duration);
      return el;
    },
    success(msg)  { return this.show(msg, { icon: '✦' }); },
    saved(name)   { return this.show(name ? `♥ "${name}" saved to trips!` : '♥ Saved to wishlist'); },
    save(name)    { return this.saved(name); },  /* alias */
    info(msg)     { return this.show(msg); },
    warn(msg)     { return this.show(msg, { icon: '⚠️' }); },
  };
})();

