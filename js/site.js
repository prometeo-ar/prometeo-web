// Prometeo — interacciones
(function () {
  // Menú móvil
  var burger = document.getElementById('navBurger');
  var links = document.getElementById('navLinks');
  function setMenu(open) {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  }
  burger.addEventListener('click', function () {
    setMenu(!links.classList.contains('open'));
  });
  links.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && links.classList.contains('open')) {
      setMenu(false);
      burger.focus();
    }
  });

  document.getElementById('anio').textContent = new Date().getFullYear();

  // Reloj del día: el sol avanza con el scroll y se marca la hora visible
  var dia = document.getElementById('soluciones');
  var horas = Array.prototype.slice.call(dia.querySelectorAll('.reloj a'));
  var tramos = horas.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  var pendiente = false;
  function moverSol() {
    pendiente = false;
    var linea = 140;
    var actual = 0;
    var avance = 0;
    tramos.forEach(function (tramo, i) {
      var r = tramo.getBoundingClientRect();
      if (r.top <= linea) {
        actual = i;
        avance = Math.min((linea - r.top) / r.height, 1);
      }
    });
    var puntos = horas.map(function (a) { var b = a.getBoundingClientRect(); return b.left + b.width / 2; });
    var siguiente = actual + 1 < puntos.length ? puntos[actual + 1] : puntos[actual];
    dia.style.setProperty('--sol', (puntos[actual] + (siguiente - puntos[actual]) * avance) + 'px');
    horas.forEach(function (a, i) {
      if (i === actual) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
  }
  function pedirSol() {
    if (pendiente) return;
    pendiente = true;
    window.requestAnimationFrame(moverSol);
  }
  window.addEventListener('scroll', pedirSol, { passive: true });
  window.addEventListener('resize', pedirSol, { passive: true });
  moverSol();

  // Ventas por hora (miles de pesos, de 8 a 20 hs): suman los $ 402.000 del título
  var ventas = [12, 18, 24, 31, 46, 58, 22, 14, 19, 33, 47, 52, 26];
  document.getElementById('barras').innerHTML = ventas.map(function (v, i) {
    var hora = i + 8;
    return '<i style="height:' + Math.round(v / 58 * 100) + '%"' + (v === 58 ? ' class="pico"' : '') + '>' +
      (hora % 4 === 0 || v === 58 ? '<small>' + hora + '</small>' : '') + '</i>';
  }).join('');

  // Las persianas de la portada suben y bajan al tocarlas
  document.querySelectorAll('.portada .local').forEach(function (local) {
    local.addEventListener('click', function () { local.classList.toggle('cerrado'); });
  });

  // Botones de cada solución: preseleccionan el interés en el formulario
  var interes = document.getElementById('f-interes');
  document.querySelectorAll('[data-interes]').forEach(function (a) {
    a.addEventListener('click', function () {
      var val = a.getAttribute('data-interes');
      Array.prototype.forEach.call(interes.options, function (o) {
        if (o.text === val) interes.value = o.value;
      });
    });
  });

  // Formulario de contacto — envío real vía Web3Forms
  var form = document.getElementById('demoForm');
  var btn = document.getElementById('formSubmit');
  var err = document.getElementById('formErr');
  var btnLabel = btn.textContent;

  function showSuccess() {
    Array.prototype.forEach.call(form.querySelectorAll('.row, label, input, select, button[type="submit"], h3, .form-err'), function (el) {
      el.style.display = 'none';
    });
    document.getElementById('formOk').classList.add('show');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    err.classList.remove('show');

    // En producción el deploy reemplaza el placeholder por el secret.
    // En local se toma de localStorage: localStorage.setItem('w3fkey','...')
    var keyField = form.querySelector('input[name="access_key"]');
    if (keyField.value === '__WEB3FORMS_KEY__') {
      var devKey = window.localStorage && localStorage.getItem('w3fkey');
      if (!devKey) {
        console.warn('[Prometeo] Sin access key. Para probar en local: localStorage.setItem("w3fkey","tu-key") y recargá.');
        err.classList.add('show');
        return;
      }
      keyField.value = devKey;
    }

    btn.disabled = true;
    btn.textContent = 'Enviando…';

    fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.success) {
          showSuccess();
        } else {
          throw new Error(data.message || 'error');
        }
      })
      .catch(function () {
        err.classList.add('show');
        btn.disabled = false;
        btn.textContent = btnLabel;
      });
  });
})();
