(() => {
  'use strict';
  const frame = document.querySelector('#automation-game-frame');
  if (!frame) return;
  window.addEventListener('message', event => {
    if (event.origin !== location.origin || event.source !== frame.contentWindow) return;
    const data = event.data;
    if (!data || data.type !== 'mustship:game-height' || !Number.isFinite(data.height)) return;
    if (data.height < 300 || data.height > 2200) return;
    frame.style.height = Math.ceil(data.height) + 'px';
  });
})();
