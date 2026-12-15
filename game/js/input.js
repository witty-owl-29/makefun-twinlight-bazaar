// Pointer and keyboard: clicks land on either twin, the zoom lens follows
// the mouse, and every control has a key (H hint, Z zoom, G gallery,
// arrows scene, R restart, M mode, Esc close).
export function attachInput(handlers) {
  const panels = [
    { el: document.getElementById('wrap-left'), side: 'left' },
    { el: document.getElementById('wrap-right'), side: 'right' },
  ];
  panels.forEach(({ el, side }) => {
    el.addEventListener('pointerdown', (event) => {
      const rect = el.getBoundingClientRect();
      handlers.onPanelClick(side, event.clientX - rect.left, event.clientY - rect.top);
    });
    el.addEventListener('pointermove', (event) => {
      const rect = el.getBoundingClientRect();
      handlers.onPanelMove(side, event.clientX - rect.left, event.clientY - rect.top, event);
    });
    el.addEventListener('pointerleave', () => handlers.onPanelLeave());
  });

  const bind = (id, fn) => document.getElementById(id).addEventListener('click', fn);
  bind('btn-hint', handlers.onHint);
  bind('btn-zoom', handlers.onZoomToggle);
  bind('btn-gallery', handlers.onGalleryToggle);
  bind('btn-mode', handlers.onModeCycle);
  bind('btn-prev', () => handlers.onSceneStep(-1));
  bind('btn-next', () => handlers.onSceneStep(1));
  bind('btn-restart', handlers.onRestart);
  bind('win-next', handlers.onWinNext);
  bind('gallery-close', handlers.onGalleryToggle);

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    if (key === 'h') handlers.onHint();
    else if (key === 'z') handlers.onZoomToggle();
    else if (key === 'g' || key === 'escape') handlers.onGalleryToggle();
    else if (key === 'm') handlers.onModeCycle();
    else if (key === 'r') handlers.onRestart();
    else if (key === 'arrowright' || key === 'n') handlers.onSceneStep(1);
    else if (key === 'arrowleft' || key === 'p') handlers.onSceneStep(-1);
    else if (key === 'enter' || key === ' ') handlers.onWinNext();
  });
}
