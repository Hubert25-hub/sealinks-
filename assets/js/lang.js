// SEALINKS LTD — Bascule FR / EN.
// Le français dans le HTML fait foi : il est capturé au chargement, puis
// remplacé par le dictionnaire anglais ci-dessous quand EN est choisi.
// Le choix est mémorisé dans localStorage (clé « sealinks-lang »).
(function () {
  var EN = {
    /* ---------- Commun : en-tête, navigation, pied de page ---------- */
    'brand.aria': 'Sealinks LTD, back to the home page',
    'nav.open': 'Open the menu',
    'nav.main': 'Main navigation',
    'nav.home': 'Home',
    'nav.services': 'Services',
    'nav.about': 'About',
    'nav.faq': 'FAQ',
    'sig.03': 'SIG · BRK',
    'sig.05': 'SIG · PARC',
    'sig.06': 'SIG · PART',
    'sig.07': 'SIG · TRN',
    'sig.09': 'SIG · HND',
    'sig.14': 'SIG · CNSL',
    'nav.contact': 'Contact',
    'nav.quote': 'Request a quote',
    'cta.btn': 'Contact us',
    'footer.brand': 'Your link to maritime solutions. Maritime services and port logistics in Lomé, Togo and West Africa.',
    'footer.socials': 'Follow us: <a href="https://www.tiktok.com/@sealinksltd" target="_blank" rel="noopener">TikTok</a> · <a href="https://www.instagram.com/sealinksltd" target="_blank" rel="noopener">Instagram</a> · <a href="https://www.facebook.com/sealinksltd" target="_blank" rel="noopener">Facebook</a> · LinkedIn: @sealinksltd',
    'footer.nav.t': 'Navigation',
    'footer.svc.t': 'Services',
    'footer.contact.t': 'Contact',
    'foot.svc.sts': 'Ship-to-ship equipment rental',
    'foot.svc.cons': 'Maritime consignment',
    'foot.svc.crew': 'Crew changes',
    'foot.svc.log': 'Logistics and transit',
    'foot.svc.crtg': 'Maritime brokerage',
    'footer.hours.1': 'Mon – Fri: 8:00 – 17:30',
    'footer.hours.2': 'Sat: 9:00 – 13:30',
    'footer.rights': '© 2026 Sealinks LTD. All rights reserved.',
    'footer.demo': 'Demo version, sample content',
    'page.readout': '06°08′ N — 001°13′ E · Port of Lomé · Gulf of Guinea',
    'page.coords': 'Port of Lomé · 6°08′ N — 1°13′ E · Gulf of Guinea',
    'sec.services': '<span class="kicker-dot" aria-hidden="true"></span>Our services',
    'sec.field': '<span class="kicker-dot" aria-hidden="true"></span>In the field',
    'sec.bearings': '<span class="kicker-dot" aria-hidden="true"></span>Our bearings',
    'sec.14.h2': 'Fourteen activities, one heading',
    'sec.14.lead': 'From preparing the operation to the end of the port call, we cover the essential needs of vessels, crews and cargo.',
    'group.1': '<span class="group-code">Area 01</span> Maritime operations',
    'group.2': '<span class="group-code">Area 02</span> Logistics and transport',
    'group.3': '<span class="group-code">Area 03</span> Business services',

    /* ---------- Les 14 activités (panneaux partagés) ---------- */
    'panel.01.t': 'Ship-to-ship equipment rental',
    'panel.01.d': 'Provision of the equipment required for ship-to-ship transfer operations: fenders, hoses and assistance equipment, delivered and set up according to the operation plan.',
    'panel.02.t': 'Maritime consignment',
    'panel.03.t': 'Maritime brokerage',
    'panel.03.d': 'Introductions and support in negotiations between shipowners, charterers and operators for your commercial operations and your chartering.',
    'panel.04.t': 'Crew changes',
    'panel.04.d': 'Organization of embarkations and disembarkations: receiving seafarers, transfers, accommodation where necessary and coordination with local formalities.',
    'panel.05.t': 'Delivery of parcels and documents to vessels',
    'panel.05.d': 'Fast forwarding of your parcels, mail and official documents right to the vessel, at anchorage or at the quay, with confirmation of delivery.',
    'panel.06.t': 'Supply of spare parts',
    'panel.06.d': 'Sourcing, purchasing and delivery of spare parts for vessels, with coordination designed to limit the downtime of your units.',
    'panel.07.t': 'Transit',
    'panel.07.d': 'Management of the transit formalities for your goods and support with the documentary procedures involved in their movement.',
    'panel.08.t': 'Logistics',
    'panel.08.d': 'Coordination of the complete logistics chain: reception, temporary storage, preparation and dispatch of your goods.',
    'panel.09.t': 'Handling',
    'panel.09.d': 'Organization of port handling operations, loading and unloading, in coordination with the port operators.',
    'panel.10.t': 'Transport',
    'panel.10.d': 'Forwarding of your goods and equipment by land, from the port to their destination and back.',
    'panel.11.t': 'Import-export',
    'panel.11.d': 'Support for your import and export operations, in liaison with your suppliers, your clients and the parties involved in the chain.',
    'panel.12.t': 'Shipping',
    'panel.12.d': 'Coordination of vessel movements and the associated commercial operations, for port calls that are prepared and free of surprises.',
    'panel.13.t': 'Commercial representation',
    'panel.13.d': 'Representation of your commercial interests on the ground: a local presence, follow-up of your partners and a relay for your operations across the sub-region.',
    'panel.14.t': 'Maritime, port and logistics consulting',
    'panel.14.d': 'An experienced perspective on your projects and operations: feasibility, organization, choice of partners and implementation of procedures.',

    /* ---------- Nos valeurs (cartes et détails, accueil + à propos) ---------- */
    'val.transparency.t': 'Transparency',
    'val.transparency.d': 'Clarity and openness.',
    'val.transparency.long': 'Acting with clarity and openness. We favour honest, accessible communication with our clients, partners and collaborators. We guarantee the reliability of the information, the traceability of our operations and clear management of our commitments.',
    'val.integrity.t': 'Integrity',
    'val.integrity.d': 'Ethics and responsibility.',
    'val.integrity.long': 'Making ethics our principle of action. We place honesty, impartiality and respect for the rules at the heart of our activities. We are committed to fighting all fraudulent practices and to complying with the legal and regulatory obligations of the maritime sector.',
    'val.trust.t': 'Trust',
    'val.trust.d': 'Reliability and commitment.',
    'val.trust.long': 'Building lasting relationships. We develop professional relationships founded on mutual respect, reliability and keeping our word. The satisfaction of our clients and the loyalty of our partners are priorities.',
    'val.safety.t': 'Safety',
    'val.safety.d': 'Protection and prevention.',
    'val.safety.long': 'Protecting people, property and the environment. We make risk prevention a priority in each of our operations. We ensure compliance with safety standards, the protection of people, the preservation of goods and the reduction of the environmental impacts of our activities.',
    'val.performance.t': 'Performance',
    'val.performance.d': 'Efficiency and operational excellence.',
    'val.performance.long': 'Aiming for excellence in each of our operations. We continually seek efficiency, quality and improvement in our services. We mobilize our skills and resources to offer reliable, competitive maritime solutions tailored to the needs of our clients.',
    'alt.deck': 'View from the deck of a vessel during a side-by-side operation',
    'alt.val.transparency': 'Team meeting in a glass-walled office overlooking a container port',
    'alt.val.integrity': 'Handshake between partners in front of the cranes of a port terminal',
    'alt.val.trust': 'Crew on the navigation bridge of a vessel',
    'alt.val.safety': 'Workers in helmets and safety vests facing a container ship at berth',
    'alt.val.performance': 'Aerial view of a container terminal with vessels at berth',

    /* ---------- Accueil ---------- */
    'title.home': 'Sealinks LTD · Home — Night Radar Variant',
    'meta.home': 'Sealinks LTD, maritime solutions and port logistics in Lomé, Togo: ship-to-ship operations, maritime consignment, crew changes, transit and logistics.',
    'home.readout': '06°08′ N — 001°13′ E · Lomé, Togo · Round-the-clock watch',
    'home.h1': 'Complete <span class="glow-word">maritime</span> solutions, at the quay and out at sea',
    'home.lead': 'Through tailored maritime solutions, we support our clients and partners with rigour, professionalism and commitment. Our approach rests on three fundamental values (TIT): Transparency, Integrity and Trust, supported by two essential requirements: Safety and Performance.',
    'home.btn.services': 'Discover our services',
    'home.btn.contact': 'Contact us',
    'home.strip.cons': 'Consignment',
    'home.strip.crew': 'Crews',
    'home.strip.log': 'Logistics',
    'kicker.who': '<span class="kicker-dot" aria-hidden="true"></span>Who we are',
    'home.intro.h2': 'A maritime operator anchored in Lomé',
    'home.intro.p1': 'Sealinks LTD is a maritime services and logistics company. We step in wherever vessels need reliable support: equipment for ship-to-ship operations, assistance during the port call, crew movements and the forwarding of goods.',
    'home.intro.p2': 'Our knowledge of the field and of local procedures allows us to prepare every operation rigorously, then carry it out in coordination with captains, port authorities and the partners involved.',
    'home.intro.p3': 'Founded on 14 October 2026, Sealinks is a new company, anchored in Lomé. Our area of operation covers the cities and countries of West Africa, and we rely on partnerships around the world, notably in London and America.',
    'home.sig.1': 'Rental of equipment for ship-to-ship operations',
    'home.sig.2': 'Consignment and assistance for vessels in port',
    'home.sig.3': 'Crew changes and delivery of parcels on board',
    'home.sig.4': 'Logistics, transit and transport of your goods',
    'home.intro.cta': 'Learn more',
    'alt.home.intro': 'Side aerial view of two vessels during a transfer operation, with a tugboat and a platform in the distance',
    'home.cap.intro': '<span class="cap-dot" aria-hidden="true"></span>Signal 01 — Transfer operations in the Lomé anchorage',
    'home.panel02.d': 'Representation of your vessels with the port authorities and complete coordination of the port call, from the arrival of the vessel to its departure.',
    'home.note': 'A specific need? Every operation has its constraints. Tell us about your need: we will work out the right solution with you, in full transparency. <a href="contact.html">Let’s talk about it</a>',
    'home.watch.h2': 'The watch, in pictures',
    'home.watch.lead': 'Operations carried out by our teams, from the anchorage to the open sea, by day and by night.',
    'alt.sts.top': 'Top-down view of two tankers moored side by side in the open sea',
    'home.cap.1': '<span class="cap-dot" aria-hidden="true"></span>Transfer between tankers',
    'alt.platform.home': 'Jack-up offshore platform seen from the sky, in the middle of the ocean',
    'home.cap.2': '<span class="cap-dot" aria-hidden="true"></span>Support for offshore operations',
    'alt.tug': 'Two vessels moored side by side, assisted by a tugboat',
    'home.cap.3': '<span class="cap-dot" aria-hidden="true"></span>Assistance and towing',
    'alt.sts.rear.sun': 'Rear aerial view of two tankers side by side under a bright sun',
    'home.cap.4': '<span class="cap-dot" aria-hidden="true"></span>Operations out at sea',
    'home.values.h2': 'Our values',
    'home.values.lead': 'Three fundamental values (TIT): Transparency, Integrity and Trust, supported by two essential requirements: Safety and Performance.',
    'home.values.more': 'Discover our values in detail',
    'home.cta.h2': 'A vessel in port, an operation to prepare?',
    'home.cta.p': 'Tell us about your need, we will get back to you quickly.',

    /* ---------- Services ---------- */
    'title.services': 'Sealinks LTD · Services — Night Radar Variant',
    'meta.services': 'The services of Sealinks LTD in Lomé: rental of ship-to-ship equipment, maritime consignment, brokerage, crew changes, transit, logistics, handling, transport and maritime consulting.',
    'svc.h1': 'Our <span class="glow-word">services</span>',
    'svc.lead': 'Fourteen activities serving vessels, crews and cargo, grouped into three areas of expertise.',
    'svc.index': '<span class="kicker-dot" aria-hidden="true"></span>Services index',
    'svc.g1.sub': 'The heart of our business: preparing and carrying out vessel operations, at anchorage, offshore and during the port call.',
    'svc.panel02.d': 'Representation of your vessels with the port authorities and the relevant services, coordination of the port call and follow-up of the formalities, from the arrival of the vessel to its departure.',
    'svc.g2.sub': 'The continuation of your operations on land: your goods receive the same level of rigour as your vessels.',
    'svc.off.h2': 'Alongside operations at sea, including offshore',
    'svc.off.lead': 'Our teams support operations carried out offshore, where coordination and the reliability of the equipment make all the difference.',
    'alt.platform.svc': 'Jack-up offshore platform seen from the sky, surrounded by the ocean',
    'svc.cap.1': '<span class="cap-dot" aria-hidden="true"></span>Fig. 01 · Offshore support — Jack-up platform offshore',
    'svc.cap.2': '<span class="cap-dot" aria-hidden="true"></span>Fig. 02 · Top-down view — Two tankers side by side, during the transfer',
    'svc.g3.sub': 'Commercial support and field-based advice for players in the maritime, port and logistics sectors.',
    'svc.plus.t': 'A specific need?',
    'svc.plus.d': 'Every operation has its constraints. Tell us about your need: we will work out the right solution with you, in full transparency.',
    'svc.cta.h2': 'Let’s discuss your next operation',
    'svc.cta.p': 'A transfer, a port call, a crew change: tell us what you are preparing.',

    /* ---------- À propos ---------- */
    'title.about': 'Sealinks LTD · About — Night Radar Variant',
    'meta.about': 'Sealinks LTD, a maritime services and logistics company based in Lomé, Togo: ship-to-ship operations, consignment, logistics and maritime consulting in West Africa.',
    'about.kicker': '<span class="kicker-dot" aria-hidden="true"></span>The company',
    'about.h1': 'About <span class="glow-word">us</span>',
    'about.lead': 'Sealinks LTD, a maritime services and logistics company founded on 14 October 2026 in Lomé, serving vessels, crews and cargo, in Togo and West Africa.',
    'alt.sts.rear': 'Rear aerial view of two tankers moored side by side in the open sea',
    'about.cap.1': '<span class="cap-dot" aria-hidden="true"></span>Fig. 01 · In the open sea — Two tankers side by side, rear aerial view',
    'about.k01': '<span class="kicker-dot" aria-hidden="true"></span>01 · Our company',
    'about.s1.h2': 'The link between your vessels and the shore',
    'about.s1.p1': 'Sealinks LTD, whose registered company name in Togo is Sealinks SARL U, is a maritime services and logistics company based in Lomé. Our name says what we do: creating the link between vessels, crews, goods and everyone waiting for them ashore.',
    'about.s1.p2': 'We work in ship-to-ship operations, maritime consignment, crew changes, the supply of spare parts and the delivery of parcels on board, as well as transit, handling and transport. This diversity allows us to take charge of a port call or an operation as a whole, rather than in pieces.',
    'about.s1.p3': 'Sealinks is a new company, founded on 14 October 2026: there is therefore no history to tell yet, no key figures or team to present. Here we present the essentials: our description, our activities and the values that guide each of our operations.',
    'alt.tug.sea': 'Two vessels moored side by side in the open sea, assisted by a tugboat',
    'about.cap.2': '<span class="cap-dot" aria-hidden="true"></span>Fig. 02 · Assistance — Vessels alongside, tugboat in support',
    'about.k02': '<span class="kicker-dot" aria-hidden="true"></span>02 · How we work',
    'about.s2.h2': 'Prepare ashore, succeed at sea',
    'about.s2.p1': 'A successful maritime operation is decided before the first mooring. We prepare every intervention in advance: equipment checked, coordination done with captains and the authorities, documents ready. When the day comes, the team follows the operation step by step and remains reachable until it is completed.',
    'about.s2.p2': 'Our area of operation covers the Port of Lomé and its roadstead, the cities and countries of West Africa, and we rely on partnerships around the world, notably in London and America. For every request, we state clearly what we can take on and within what timeframes, so that our clients can plan with confidence.',
    'about.k03': '<span class="kicker-dot" aria-hidden="true"></span>03 · Our values',
    'about.s3.h2': 'Our values',
    'about.values.lead': 'Our fundamental (TIT) values, supported by two essential requirements.',
    'about.k04': '<span class="kicker-dot" aria-hidden="true"></span>04 · Official framework',
    'about.s4.h2': 'The corporate purpose of the company',
    'about.objet.1': 'The rental of equipment intended for ship-to-ship operations, the organization of crew changes, transit, shipping, maritime consignment, logistics, handling, commercial representation, maritime brokerage, transport, the supply of spare parts for vessels, the delivery of parcels and documents to vessels, import-export, and consulting in the maritime, port and logistics fields.',
    'about.objet.2': 'And generally, all commercial, industrial, financial, movable or immovable transactions relating directly or indirectly, in whole or in part, to any of the objects of the company or to any other similar or related objects.',
    'about.cta.h2': 'Let’s work together on your next port call',
    'about.cta.p': 'Tell us about your vessel, your cargo or your operation: we will get back to you quickly.',

    /* ---------- Contact ---------- */
    'title.contact': 'Sealinks LTD · Contact — Night Radar Variant',
    'meta.contact': 'Contact Sealinks LTD in Lomé, Togo, for your ship-to-ship operations, the consignment of your vessels, your crew changes and your maritime logistics.',
    'contact.kicker': '<span class="kicker-dot" aria-hidden="true"></span>Write to us',
    'contact.h1': 'Contact',
    'contact.lead': 'A port call to prepare, a ship-to-ship operation, a crew change: write to us, we will get back to you quickly.',
    'contact.info.t': 'Contact details',
    'contact.lbl.address': 'Address',
    'contact.lbl.phone': 'Phone',
    'contact.lbl.email': 'Email',
    'contact.lbl.hours': 'Opening hours',
    'contact.val.hours': 'Monday – Friday: 8:00 – 17:30<br>Saturday: 9:00 – 13:30',
    'contact.wa.text': 'For an urgent request related to an ongoing operation, write to us directly on WhatsApp.',
    'contact.wa.btn': 'Write on WhatsApp',
    'contact.wa.aria': 'Contact Sealinks on WhatsApp',
    'contact.zone.t': 'Area of operation',
    'contact.zone.text': 'Port of Lomé and Lomé roadstead, Togo. Cities and countries of West Africa, and partnerships around the world, notably in London and America.',
    'contact.form.t': 'Send us your request',
    'contact.form.note': 'Describe your need, then choose sending by email or by WhatsApp: your request goes directly to the Sealinks team.',
    'contact.f.name': 'Full name',
    'contact.ph.name': 'Your name',
    'contact.f.company': 'Company',
    'contact.ph.company': 'Your company name',
    'contact.f.email': 'Email',
    'contact.ph.emailinput': 'you@company.com',
    'contact.f.phone': 'Phone',
    'contact.ph.phoneinput': 'Your number',
    'contact.f.need': 'Your need',

    'title.faq': 'Sealinks LTD · FAQ — Frequently asked questions',
    'meta.faq': 'Answers to frequently asked questions about Sealinks LTD in Lomé, Togo: maritime services, quote requests, ship-to-ship operations, crew changes, coverage areas and opening hours.',
    'faq.kicker': 'Frequently asked questions',
    'faq.h1': 'FAQ',
    'faq.lead': 'Answers to the questions we are asked most often about our services, our coverage areas and how an operation unfolds.',
    'faq.q1': 'What services does Sealinks offer?',
    'faq.a1': 'Sealinks supports ships and their crews at every stage of the port call: equipment rental for ship-to-ship operations, maritime agency (consignation), crew changes and parcel delivery on board, logistics, transit and goods transport, as well as maritime brokerage. The full list of our activities is on the Services page.',
    'faq.q2': 'How do I request a quote?',
    'faq.a2': 'Click on “Request a quote” and fill in the form describing your operation: ship, planned dates, port and precise needs. You can also reach us directly on WhatsApp or by email. We study your request and reply with a tailored proposal.',
    'faq.q3': 'Which areas do you cover?',
    'faq.a3': 'We are based in Lomé, Togo, and our area of intervention covers Togo and West Africa. We also rely on partnerships worldwide, notably in London and in the Americas.',
    'faq.q4': 'How does a ship-to-ship operation unfold?',
    'faq.a4': 'It all starts with your request: we study the need, then we prepare the operation and conduct it in coordination with the captains, the port authorities and the partners concerned, through to the end of the port call.',
    'faq.q5': 'Do you rent equipment for ship-to-ship operations?',
    'faq.a5': 'Yes. Equipment rental for ship-to-ship operations is one of our main services. Tell us the type of operation and the planned dates, and we will propose the right equipment.',
    'faq.q6': 'Can you arrange a crew change?',
    'faq.a6': 'Yes. We arrange crew changes, as well as the delivery of parcels and spare parts on board ships, in port or at anchorage.',
    'faq.q7': 'What are your opening hours?',
    'faq.a7': 'Our offices are open Monday to Friday from 8:00 to 17:30 and Saturday from 9:00 to 13:30. At sea, our watch is permanent: for an operation in progress, we remain reachable at any time.',
    'faq.q8': 'How can we reach you quickly?',
    'faq.a8': 'The fastest way is WhatsApp on +228 90 01 25 26. You can also call us on +228 90 01 25 26 or +228 91 20 97 97, or write to Ltdsealinks@gmail.com.',
    'faq.cta.t': 'Can’t find your answer?',
    'faq.cta.d': 'Write to us or request a quote: we reply to you directly.',
    'contact.send.email': 'Send by email',
    'contact.send.wa': 'Send by WhatsApp',
    'contact.opt.0': 'Quote request',
    'contact.opt.1': 'Ship-to-ship operation',
    'contact.opt.2': 'Maritime consignment',
    'contact.opt.3': 'Crew change',
    'contact.opt.4': 'Logistics and transit',
    'contact.opt.5': 'Spare parts or parcels for a vessel',
    'contact.opt.6': 'Other request',
    'contact.f.message': 'Message',
    'contact.ph.message': 'Describe your operation or your request: vessel, planned dates, port, specific needs.',
    'contact.submit': 'Send the request',
    'contact.feedback': 'Thank you, your request has been sent. The Sealinks team will reply to you directly.'

  };

  var FR = {};     // contenu HTML français capturé dans la page (fait foi)
  var FRATTR = {}; // attributs français capturés (placeholder, alt, aria-label, content)
  var ATTR_FOR = [
    ['data-i18n-ph', 'placeholder'],
    ['data-i18n-alt', 'alt'],
    ['data-i18n-aria', 'aria-label'],
    ['data-i18n-meta', 'content']
  ];

  function capture() {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (k && !(k in FR)) FR[k] = els[i].innerHTML;
    }
    var aels = document.querySelectorAll('[data-i18n-ph], [data-i18n-alt], [data-i18n-aria], [data-i18n-meta]');
    for (var j = 0; j < aels.length; j++) {
      for (var m = 0; m < ATTR_FOR.length; m++) {
        var key = aels[j].getAttribute(ATTR_FOR[m][0]);
        if (key && !(key in FRATTR)) FRATTR[key] = aels[j].getAttribute(ATTR_FOR[m][1]);
      }
    }
  }

  function apply(lang) {
    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var k = els[i].getAttribute('data-i18n');
      if (!k) continue;
      if (lang === 'en' && EN[k] != null) els[i].innerHTML = EN[k];
      else if (FR[k] != null) els[i].innerHTML = FR[k];
    }
    var aels = document.querySelectorAll('[data-i18n-ph], [data-i18n-alt], [data-i18n-aria], [data-i18n-meta]');
    for (var j = 0; j < aels.length; j++) {
      for (var m = 0; m < ATTR_FOR.length; m++) {
        var key = aels[j].getAttribute(ATTR_FOR[m][0]);
        if (!key) continue;
        if (lang === 'en' && EN[key] != null) aels[j].setAttribute(ATTR_FOR[m][1], EN[key]);
        else if (FRATTR[key] != null) aels[j].setAttribute(ATTR_FOR[m][1], FRATTR[key]);
      }
    }
    document.documentElement.setAttribute('lang', lang);
    var btns = document.querySelectorAll('.lang-btn');
    for (var b = 0; b < btns.length; b++) {
      var active = btns[b].getAttribute('data-setlang') === lang;
      if (active) btns[b].classList.add('active'); else btns[b].classList.remove('active');
      btns[b].setAttribute('aria-pressed', active ? 'true' : 'false');
    }
  }

  function setLang(lang) {
    try { localStorage.setItem('sealinks-lang', lang); } catch (e) {}
    apply(lang);
  }

  capture();
  var saved = 'fr';
  try { saved = localStorage.getItem('sealinks-lang') || 'fr'; } catch (e) {}
  if (saved !== 'en') saved = 'fr';
  apply(saved);

  var btns = document.querySelectorAll('.lang-btn');
  for (var b = 0; b < btns.length; b++) {
    btns[b].addEventListener('click', function () {
      setLang(this.getAttribute('data-setlang'));
    });
  }
})();
