(() => {
  'use strict';
  const modal = document.getElementById('lb-brand-dialog');
  const opener = document.getElementById('lb-brand-all');
  const close = document.getElementById('lb-brand-close');
  const rail = document.getElementById('lb-brand-marquee');
  const pause = document.getElementById('lb-brand-pause');
  if (!modal || !opener || !close || !rail || !pause) return;
  let manual = false;
  const setManual = value => {
    manual = value;
    rail.dataset.manual = String(value);
    pause.setAttribute('aria-pressed', String(value));
    pause.setAttribute('aria-label', value ? 'הפעלת תנועת המותגים' : 'השהיית תנועת המותגים');
    pause.querySelector('path').setAttribute('d', value ? 'm9 5 11 7-11 7z' : 'M9 5v14M15 5v14');
    if (!value) rail.scrollLeft = 0;
  };
  pause.addEventListener('click', () => setManual(!manual));
  // Keyboard users should be able to focus every logo without chasing a moving target.
  rail.addEventListener('focusin', e => {
    if (e.target.matches(':focus-visible') && !manual) setManual(true);
  });
  opener.addEventListener('click', () => {
    if (modal.open) return;
    modal.showModal();
    document.body.classList.add('lb-brand-modal-open');
    rail.dataset.paused = 'true';
    close.focus({preventScroll:true});
  });
  close.addEventListener('click', () => modal.close());
  modal.addEventListener('click', e => {
    if (e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener('close', () => {
    document.body.classList.remove('lb-brand-modal-open');
    rail.dataset.paused = 'false';
    opener.focus({preventScroll:true});
  });
})();
