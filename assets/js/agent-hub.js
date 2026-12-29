// Keep the full document readable when JavaScript is unavailable.
(() => {
  const hub = document.querySelector('.agent-hub');
  const panels = hub.querySelectorAll('.agent-panel');
  const links = hub.querySelectorAll('.agent-index a');

  function showSection() {
    const target = document.getElementById(location.hash.slice(1));
    const selected = target?.closest('.agent-panel') || panels[0];
    const wasHidden = selected.hidden;
    panels.forEach(panel => {
      if (!panel.hidden && panel !== selected) {
        panel.querySelectorAll('video').forEach(video => video.pause());
      }
      panel.hidden = panel !== selected;
    });
    links.forEach(link => {
      if (link.hash === '#' + selected.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
    // Native fragment navigation skips a target that was hidden at click time.
    if (wasHidden && target) {
      target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant' });
    }
  }

  showSection();
  window.addEventListener('hashchange', showSection);
})();
