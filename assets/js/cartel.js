// Versión para mostrar: lo que lleva data-cartel (enlaces, botones y formularios) abre un cartel amable
(function () {
  var cartel = document.createElement('dialog');
  cartel.className = 'cartel';
  cartel.setAttribute('aria-labelledby', 'cartel-t');
  cartel.innerHTML = '<svg viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="44" fill="#FCE1EF"/><g fill="#E40B7C"><ellipse cx="33" cy="38" rx="4.5" ry="6"/><ellipse cx="59" cy="38" rx="4.5" ry="6"/></g><path d="M27 54c4 9 11 13.500 19 13.500S61 63 65 54" fill="none" stroke="#E40B7C" stroke-width="5" stroke-linecap="round"/></svg>'
    + '<h2 id="cartel-t" tabindex="-1" autofocus>Sitio en construcción, <span class="hl">por favor seguí mirando el resto<span style="color:var(--ink)">.</span></span></h2>'
    + '<button class="btn btn-primary" type="button">Seguir mirando</button>';
  document.body.appendChild(cartel);

  function abrir(e) { e.preventDefault(); if (!cartel.open) cartel.showModal(); }

  document.addEventListener('click', function (e) { if (e.target.closest('a[data-cartel], button[data-cartel]')) abrir(e); }, true);
  // En captura, para que no aparezca además el aviso de "formulario no conectado" de rd.js
  document.addEventListener('submit', function (e) {
    if (e.target.matches('form[data-cartel]')) { e.stopPropagation(); abrir(e); }
  }, true);

  // Se cierra con el botón, con Escape o tocando afuera
  cartel.addEventListener('click', function (e) {
    var c = cartel.getBoundingClientRect(), afuera = e.clientX < c.left || e.clientX > c.right || e.clientY < c.top || e.clientY > c.bottom;
    if (e.target.closest('.btn') || (e.target === cartel && afuera)) cartel.close();
  });
})();
