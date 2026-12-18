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
    var MSG = {
      fr: {
        err: 'Merci de remplir les champs obligatoires : nom, courriel et message.',
        sent: 'Merci, votre demande a bien été envoyée par courriel. L’équipe Sealinks vous répondra directement.',
        fail: 'L’envoi par courriel n’a pas abouti. Essayez l’envoi par WhatsApp, ou écrivez à Ltdsealinks@gmail.com.',
        wa: 'WhatsApp s’ouvre avec votre demande déjà écrite : il ne reste qu’à l’envoyer.',
        sending: 'Envoi en cours…',
        subject: 'Demande via le site Sealinks'
      },
      en: {
        err: 'Please fill in the required fields: name, email and message.',
        sent: 'Thank you, your request has been sent by email. The Sealinks team will reply to you directly.',
        fail: 'The email sending did not go through. Try sending by WhatsApp, or write to Ltdsealinks@gmail.com.',
        wa: 'WhatsApp is opening with your request already written: just press send.',
        sending: 'Sending…',
        subject: 'Request via the Sealinks website'
      }
    };
    function lang() { return (localStorage.getItem('sealinks-lang') === 'en') ? 'en' : 'fr'; }
    function showFb(text, isError) {
      var fb = document.getElementById('form-feedback');
      if (fb) {
        fb.textContent = text;
        fb.classList.toggle('error', !!isError);
        fb.classList.add('show');
        fb.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
    function collect() {
      function v(id) { var el = document.getElementById(id); return el ? el.value.trim() : ''; }
      var sel = document.getElementById('f-sujet');
      return {
        nom: v('f-nom'), entreprise: v('f-entreprise'), courriel: v('f-courriel'),
        tel: v('f-tel'), sujet: sel ? sel.options[sel.selectedIndex].text : '', message: v('f-message')
      };
    }
    function valid(d) { return d.nom && d.courriel && d.message; }
    function lines(d) {
      var L = MSG[lang()];
      var out = [L.subject + ' — ' + d.sujet, 'Nom : ' + d.nom];
      if (d.entreprise) { out.push('Entreprise : ' + d.entreprise); }
      out.push('Courriel : ' + d.courriel);
      if (d.tel) { out.push('Téléphone : ' + d.tel); }
      out.push('', d.message);
      return out.join('\n');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = collect();
      if (!valid(d)) { showFb(MSG[lang()].err, true); return; }
      var btn = form.querySelector('button[type="submit"]');
      var btnLabel = btn ? btn.textContent : '';
      if (btn) { btn.disabled = true; btn.textContent = MSG[lang()].sending; }
      function restoreBtn() { if (btn) { btn.disabled = false; btn.textContent = btnLabel; } }
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: '35ef5cde-99d4-4998-9d7c-ac8a24f97902',
          name: d.nom, email: d.courriel, entreprise: d.entreprise, telephone: d.tel,
          sujet: d.sujet, message: d.message,
          subject: MSG[lang()].subject + ' : ' + d.sujet, from_name: 'Site Sealinks', botcheck: false
        })
      }).then(function (r) { return r.json().catch(function () { return null; }); })
      .then(function (data) {
        restoreBtn();
        if (data && data.success) { showFb(MSG[lang()].sent); form.reset(); }
        else { showFb(MSG[lang()].fail, true); }
      }).catch(function () { restoreBtn(); showFb(MSG[lang()].fail, true); });
    });
    var waBtn = document.getElementById('send-wa');
    if (waBtn) {
      waBtn.addEventListener('click', function () {
        var d = collect();
        if (!valid(d)) { showFb(MSG[lang()].err, true); return; }
        window.open('https://wa.me/22890012526?text=' + encodeURIComponent(lines(d)), '_blank');
        showFb(MSG[lang()].wa);
      });
    }
  }

  var faqBtns = document.querySelectorAll('.faq-q');
  faqBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
})();
