const controls = document.querySelectorAll('input[name="opening"]');
function updateChoices(){
  const mode = document.querySelector('input:checked')?.value || 'default';
  for(const a of document.querySelectorAll('.choice')){
    a.href = a.dataset.original + (mode==='default' ? '' : '?open='+mode);
    const caption = a.querySelector('.method');
    caption.textContent = (mode==='default' ? caption.dataset.default : mode) === 'letter'
      ? 'Конверт' : 'Плавное появление';
  }
}
controls.forEach(input=>input.addEventListener('change',updateChoices));
window.addEventListener('pageshow',updateChoices);
updateChoices();
