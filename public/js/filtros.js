// Filtros del calendario por serie. Sin JavaScript, el calendario se ve completo.
document.addEventListener('DOMContentLoaded', function () {
  var barra = document.getElementById('filtros');
  var calendario = document.getElementById('calendario');
  if (!barra || !calendario) return;
  var botones = barra.querySelectorAll('.filtro');
  var estado = document.getElementById('filtros-estado');
  var fichas = calendario.querySelectorAll('.ficha[data-serie]');
  barra.hidden = false;

  function aplicar(serie) {
    var visibles = 0;
    fichas.forEach(function (f) {
      var s = f.getAttribute('data-serie');
      var ver = !serie || s === serie || s.indexOf(serie + ' ×') === 0 || s.indexOf(serie + ':') === 0;
      f.hidden = !ver;
      if (ver) visibles++;
    });
    // Oculta los títulos de día que se quedan sin figuras.
    calendario.querySelectorAll('.lista-dias h3').forEach(function (h) {
      var sig = h.nextElementSibling, alguna = false;
      while (sig && sig.tagName !== 'H3') {
        if (sig.classList.contains('ficha') && !sig.hidden) alguna = true;
        sig = sig.nextElementSibling;
      }
      h.hidden = !alguna;
    });
    botones.forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-filtro') === serie ? 'true' : 'false');
    });
    estado.textContent = serie
      ? 'Mostrando ' + visibles + (visibles === 1 ? ' figura' : ' figuras') + ' de ' + serie + '.'
      : '';
  }

  botones.forEach(function (b) {
    b.addEventListener('click', function () { aplicar(b.getAttribute('data-filtro')); });
  });
});
