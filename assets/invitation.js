(() => {
  const opening = document.querySelector('.opening');
  const main = document.querySelector('main');
  const mode = new URLSearchParams(location.search).get('open') || document.body.dataset.opening;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (location.hash || performance.getEntriesByType('navigation')[0]?.type==='back_forward') return;
  if (mode!=='letter' || !opening.showModal) {
    if (!reduced.matches) main.classList.add('soft');
    return;
  }
  let busy = false;
  function show(){
    if(!opening.open) return;
    opening.close();
    document.documentElement.classList.remove('locked');
    main.focus({preventScroll:true});
  }
  opening.addEventListener('cancel',e=>{ e.preventDefault(); show(); });
  opening.querySelector('form').addEventListener('submit',e=>{
    e.preventDefault();
    if (busy) return;
    if (reduced.matches) { show(); return; }
    busy=true;
    opening.classList.add('unfold');
    window.setTimeout(show,1480);
  });
  opening.showModal();
  document.documentElement.classList.add('locked');
})();
