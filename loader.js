(function () {
  // Crear el overlay automáticamente si no existe en el HTML
  let overlay = document.getElementById('loaderOverlay');

  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'loaderOverlay';
    overlay.className = 'loader-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.innerHTML = `
      <!-- From Uiverse.io by Pradeepsaranbishnoi -->
      <div class="🤚">
        <div class="👉"></div>
        <div class="👉"></div>
        <div class="👉"></div>
        <div class="👉"></div>
        <div class="🌴"></div>
        <div class="👍"></div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  let hideTimer = null;

  function showLoader(minDuration = 900) {
    if (!overlay) return;
    overlay.classList.add('is-active');
    overlay.setAttribute('aria-hidden', 'false');
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      overlay.classList.remove('is-active');
      overlay.setAttribute('aria-hidden', 'true');
    }, minDuration);
  }

  // Al cargar la página
  window.addEventListener('load', () => showLoader(1100));

  // Al hacer clic en enlaces internos o rutas relativas
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    if (!href) return;

    const isInternalAnchor = href.startsWith('#');
    const isRelativePage = !href.startsWith('http') &&
                           !href.startsWith('mailto:') &&
                           !href.startsWith('tel:') &&
                           !href.startsWith('javascript:');

    if (isInternalAnchor || isRelativePage) {
      showLoader(800);
    }
  });

  // Al volver con el botón atrás/adelante (bfcache)
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) showLoader(600);
  });
})();
