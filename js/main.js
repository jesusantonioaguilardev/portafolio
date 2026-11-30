(function () {
  'use strict';

  // Textos en inglés. El español vive en el HTML y se guarda al cargar.
  var EN = {
    'skip': 'Skip to projects',
    'menu': 'Menu',
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.skills': 'Skills',
    'nav.contact': 'Contact',
    'hero.role': 'Full-stack Developer · Web · Mobile',
    'hero.punch': 'Your idea deserves to launch. I build the rocket.',
    'hero.lead': 'Complete applications, from the database and the server to the screen, made in Hermosillo, Sonora, Mexico.',
    'hero.cta1': 'See projects',
    'hero.cta2': 'Contact',
    'about.title': 'About me',
    'about.p1': 'I am a full-stack developer studying Computer Systems Engineering at the Instituto Tecnológico de Hermosillo. I work across every layer of a project: databases with PostgreSQL and SQL Server, APIs with Node.js and NestJS, web dashboards with JavaScript and Android apps with Kotlin.',
    'about.p2': 'Many of my projects revolve around health and my city. I am looking to grow as a junior software developer on a team where I can contribute from day one.',
    'about.edu.t': 'Education',
    'about.edu.d': 'Computer Systems Engineering · Instituto Tecnológico de Hermosillo',
    'about.hack.t': 'Hackathons',
    'about.hack.d': 'NASA Space Apps Challenge 2026 · ELOISE, team SahuaroSpace',
    'projects.title': 'Projects',
    'umbral.alt': 'Sign-in screen of the Umbral web dashboard',
    'umbral.p': 'A platform for gated communities: QR access control, fees and billing, community and reports. Residents create passes for their visitors and send them over WhatsApp; at the gate, the guard scans the QR code. Management works from a web dashboard. The app, the dashboard and the database share a single Supabase project.',
    'umbral.l1': 'Web dashboard',
    'umbral.l2': 'App code',
    'umbral.l3': 'Dashboard code',
    'eco.alt': 'EcoTrace dashboard with the map of Hermosillo, trucks on their routes and the progress of each route',
    'eco.p': 'Team project for the Smart City Hackathon 2026. A web dashboard for waste collection companies that shows in real time where the trucks are, how much they have collected, the progress of each route and any incidents. It includes a web app for drivers, installable on their phones, with GPS and photo receipts, plus role-based sign-in and CSV reports. It is a working prototype with simulated data.',
    'eco.note': 'Private team repository.',
    'eloise.alt': 'Home screen of the ELOISE app with the character Luma and vital signs',
    'eloise.p': 'Team project for the NASA Space Apps Challenge 2026. A companion with its own voice and personality talks with astronauts while the system watches radiation, oxygen, heart rate, sleep and mood, and alerts the flight surgeon in time. It includes an Android app, a web dashboard for the flight surgeon and a server that generates the replies and voices.',
    'eloise.l1': 'Code',
    'sentia.alt': 'Design of the SentIA home screen',
    'sentia.cap': 'Interface design',
    'sentia.p1': 'An AI-assisted emotional support app. It does not diagnose or replace professional care.',
    'sentia.p2': 'It began as a team prototype for a Software Engineering course: an Android app for the patient and monitoring software for the psychologist, with real-time alerts and an emergency button. I am now continuing it as a Flutter app with a NestJS backend, currently in its first stage.',
    'sentia.l1': 'App code',
    'sentia.l2': 'Course prototype',
    'sonora.alt': 'Map of Hermosillo neighborhoods with the reforestation report for one of them',
    'sonora.p': 'An urban reforestation simulator for Hermosillo. Tap a neighborhood on the map to see its population, density, usable land and estimated temperature, along with how many trees to plant and which native species to use, such as ironwood and sweet acacia.',
    'sonora.l1': 'Open the simulator',
    'sonora.l2': 'Code',
    'altos.alt': 'Home page of the editorial version of the Clínica Los Altos website',
    'altos.t': 'Clínica Los Altos',
    'altos.p': 'Two website proposals for a mental health and addiction clinic in Hermosillo: a modern redesign and an editorial version. Both are available in Spanish and English and adapt to phones.',
    'altos.l1': 'Editorial version',
    'altos.l2': 'Modern redesign',
    'ameb.alt': 'Home page of the AMEB website with a medical team performing an endoscopy',
    'ameb.p': 'Website for the Mexican Association of Bariatric Endoscopy: who they are, membership, board of directors and a member directory filtered by specialty, updated from a single data file.',
    'ameb.l1': 'Visit the site',
    'ameb.l2': 'Code',
    'conc.alt': 'Six of the sample websites: barbershop, gym, bakery, veterinary clinic, event garden and auto repair shop',
    'conc.t': 'Web design concepts',
    'conc.p': 'Eleven sample websites for fictional businesses across different industries: psychology, dentistry, restaurant, barbershop, gym, florist, bakery, veterinary clinic, event garden, photo studio and auto repair. Each has its own style and a useful feature for the business, such as bookings, quote calculators or WhatsApp orders.',
    'conc.l1': 'See the concepts',
    'skills.title': 'Skills',
    'skills.lang': 'Languages',
    'skills.mobile': 'Mobile',
    'skills.back': 'Backend and data',
    'skills.tools': 'Tools',
    'contact.title': 'Contact',
    'contact.lead': 'Get a quote for your project.',
    'contact.mail': 'Email',
    'contact.phone': 'Phone and WhatsApp',
    'contact.city': 'City',
    'quote.t': 'Request your quote',
    'quote.p': 'I build websites, mobile apps and custom systems for businesses and professionals. Tell me about your idea and I will prepare a quote.',
    'quote.wa': 'Get a quote on WhatsApp',
    'quote.mail': 'Send an email',
    'wa.text': 'Get a quote',
    'wa.label': 'Message me on WhatsApp',
    'contact.cityv': 'Hermosillo, Sonora, Mexico'
  };

  var META = {
    es: { title: document.title, desc: document.querySelector('meta[name="description"]').content },
    en: {
      title: 'Jesús Antonio Aguilar Corrales · Full-stack developer',
      desc: 'Portfolio of Jesús Antonio Aguilar Corrales, full-stack web and mobile developer in Hermosillo, Sonora, Mexico.'
    }
  };

  var textNodes = document.querySelectorAll('[data-i18n]');
  var altNodes = document.querySelectorAll('[data-i18n-alt]');
  var labelNodes = document.querySelectorAll('[data-i18n-label]');
  var waLinks = document.querySelectorAll('[data-wa]');
  var WA_NUMBER = '526621448882';
  var WA_TEXT = {
    es: 'Hola Jesús, vi tu portafolio y me gustaría cotizar un proyecto.',
    en: 'Hi Jesús, I saw your portfolio and would like a quote for a project.'
  };
  textNodes.forEach(function (el) { el.dataset.es = el.textContent; });
  altNodes.forEach(function (el) { el.dataset.esAlt = el.alt; });
  labelNodes.forEach(function (el) { el.dataset.esLabel = el.getAttribute('aria-label'); });

  function setLang(lang) {
    if (lang !== 'en') lang = 'es';
    textNodes.forEach(function (el) {
      var key = el.dataset.i18n;
      el.textContent = lang === 'en' && EN[key] ? EN[key] : el.dataset.es;
    });
    altNodes.forEach(function (el) {
      var key = el.dataset.i18nAlt;
      el.alt = lang === 'en' && EN[key] ? EN[key] : el.dataset.esAlt;
    });
    labelNodes.forEach(function (el) {
      var key = el.dataset.i18nLabel;
      el.setAttribute('aria-label', lang === 'en' && EN[key] ? EN[key] : el.dataset.esLabel);
    });
    waLinks.forEach(function (a) {
      a.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(WA_TEXT[lang]);
    });
    document.documentElement.lang = lang;
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]').content = META[lang].desc;
    document.querySelectorAll('[data-lang]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
    });
    try { localStorage.setItem('lang', lang); } catch (e) { /* sin almacenamiento */ }
  }

  var initial = new URLSearchParams(location.search).get('lang');
  if (!initial) { try { initial = localStorage.getItem('lang'); } catch (e) { initial = null; } }
  setLang(initial || 'es');

  document.querySelectorAll('[data-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.dataset.lang); });
  });

  // Menú en celular
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  function closeMenu() { nav.classList.remove('is-open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', function (e) { if (e.target.tagName === 'A') closeMenu(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });

  // Borde de la barra al hacer scroll
  var topbar = document.getElementById('topbar');
  function onScroll() { topbar.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.getElementById('year').textContent = new Date().getFullYear();

  // Cielo estrellado
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('canvas.sky').forEach(function (canvas) {
    var ctx = canvas.getContext('2d');
    var stars = [];
    function build() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = canvas.offsetWidth, h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.round(w * h / 2600);
      stars = [];
      for (var i = 0; i < count; i++) {
        stars.push({
          x: Math.random() * w, y: Math.random() * h,
          r: Math.random() < 0.08 ? 1.3 + Math.random() * 0.8 : 0.4 + Math.random() * 0.8,
          a: 0.35 + Math.random() * 0.6,
          s: 0.4 + Math.random() * 1.6, p: Math.random() * Math.PI * 2
        });
      }
    }
    function draw(t) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var a = still ? st.a : st.a * (0.6 + 0.4 * Math.sin(t / 1000 * st.s + st.p));
        ctx.globalAlpha = a;
        ctx.fillStyle = st.r > 1.2 ? '#ffffff' : '#cfe0ff';
        ctx.beginPath(); ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2); ctx.fill();
      }
    }
    var visible = true;
    function loop(t) { if (visible) draw(t); if (!still) requestAnimationFrame(loop); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(canvas);
    }
    build(); draw(0);
    if (!still) requestAnimationFrame(loop);
    var timer;
    window.addEventListener('resize', function () {
      clearTimeout(timer);
      timer = setTimeout(function () { build(); draw(performance.now()); }, 150);
    });
  });
})();
