// Foto ampliada (com setas e deslize) e botão voltar do celular.
(function () {
  var box = document.createElement('div'); box.id = 'lightbox';
  box.innerHTML = '<button class="lb-x">← Voltar</button><button class="lb-p" aria-label="Foto anterior">‹</button><img alt=""/><button class="lb-n" aria-label="Próxima foto">›</button><a target="_blank" rel="noopener"></a>';
  document.body.appendChild(box);
  var list = [], n = 0, x0 = null;
  var modal = document.getElementById('modal-overlay');
  function show(i) {
    n = (i + list.length) % list.length;
    var img = list[n], credit = img.parentNode.querySelector('a'), a = box.querySelector('a');
    box.querySelector('img').src = img.src.replace('/800px-', '/1280px-');
    box.querySelector('img').onerror = function () { this.onerror = null; this.src = img.src; };
    a.textContent = credit ? credit.textContent : ''; a.href = credit ? credit.href : '#';
  }
  function close() { box.classList.remove('open'); }
  document.getElementById('modal-body').addEventListener('click', function (e) {
    var img = e.target.closest('.photo-cell img');
    if (!img) return;
    list = Array.from(document.querySelectorAll('.photo-cell img'));
    show(list.indexOf(img)); box.classList.add('open'); guard();
  });
  box.addEventListener('click', function (e) {
    if (e.target.matches('.lb-p')) show(n - 1);
    else if (e.target.matches('.lb-n')) show(n + 1);
    else if (e.target === box || e.target.matches('.lb-x')) close();
  });
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive:true });
  box.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(d < 0 ? n + 1 : n - 1); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(n - 1);
    if (e.key === 'ArrowRight') show(n + 1);
  });
  // Botão "voltar" do aparelho: fecha foto, depois ficha, depois volta a tela.
  function guard() { if (!history.state) history.pushState({ g:1 }, ''); }
  document.addEventListener('click', function () {
    setTimeout(function () { if (App.state.view !== 'brands' || modal.classList.contains('open')) guard(); }, 0);
  });
  window.addEventListener('popstate', function () {
    if (box.classList.contains('open')) close();
    else if (modal.classList.contains('open')) View.closeModal();
    else if (App.state.view !== 'brands') App.goBack();
    if (modal.classList.contains('open') || App.state.view !== 'brands') guard();
  });
})();
// YouTube: abre em nova aba; se o navegador bloquear, abre na mesma.
document.getElementById('modal-body').addEventListener('click', function (e) {
  var a = e.target.closest('.yt-link');
  if (!a) return;
  e.preventDefault();
  var w = window.open(a.href, '_blank');
  if (w) w.opener = null; else location.href = a.href;
});
