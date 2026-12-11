// SEALINKS LTD. — Démo : navigation mobile et formulaire de démonstration
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Formulaire de démonstration : aucun envoi réel
  var form = document.getElementById('demo-form');
  if (form && window.location.hash === '#devis') {
    var sujet = document.getElementById('f-sujet');
    if (sujet) { sujet.selectedIndex = 0; }
  }
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fb = document.getElementById('form-feedback');
      if (fb) {
        fb.classList.add('show');
        fb.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  }
})();
