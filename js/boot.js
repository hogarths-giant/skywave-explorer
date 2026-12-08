/* Dial-up boot sequence, then launch the browser. */
(function () {
  const boot = document.getElementById('boot');
  const btn = document.getElementById('connectBtn');
  const skip = document.getElementById('skipSound');
  const fill = boot.querySelector('.boot-fill');
  const steps = [...boot.querySelectorAll('.boot-step')];
  skip.checked = localStorage.getItem('sw.quietModem') === '1';

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => { });
  }

  const params = new URLSearchParams(location.search);
  if (params.has('nointro') || sessionStorage.getItem('sw.booted')) {
    boot.remove();
    Web.start();
    return;
  }

  function lockLandscape() {
    try {
      const de = document.documentElement;
      const isTouch = matchMedia('(pointer: coarse)').matches;
      if (isTouch && de.requestFullscreen && !navigator.standalone) {
        de.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => { })).catch(() => { });
      } else if (screen.orientation && screen.orientation.lock) {
        screen.orientation.lock('landscape').catch(() => { });
      }
    } catch (e) { }
  }

  btn.onclick = () => {
    btn.disabled = true; btn.textContent = 'Connecting...';
    localStorage.setItem('sw.quietModem', skip.checked ? '1' : '0');
    Sfx.unlock();
    lockLandscape();
    const quiet = skip.checked;
    const total = quiet ? 1.6 : Math.max(2.4, Sfx.modem());
    const per = total / steps.length;
    steps.forEach((s, i) => {
      setTimeout(() => {
        steps.forEach(x => x.classList.remove('busy'));
        if (i > 0) steps[i - 1].classList.add('on');
        s.classList.add('busy');
        fill.style.width = ((i + 1) / steps.length * 100) + '%';
        if (quiet) Sfx.click();
      }, i * per * 1000);
    });
    setTimeout(() => {
      steps.forEach(s => { s.classList.remove('busy'); s.classList.add('on'); });
      Sfx.imIn();
      sessionStorage.setItem('sw.booted', '1');
      setTimeout(() => {
        boot.style.transition = 'opacity .5s'; boot.style.opacity = '0';
        Web.start();
        setTimeout(() => boot.remove(), 600);
      }, 400);
    }, total * 1000);
  };
})();
