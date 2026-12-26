/* Automation Academy — script commun : menu mobile, année du pied de page, sommaire actif. */
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.bar nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
    });
  }
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Vignettes des cartes d'entrée : <span class="thumb" data-thumb="nom">, dessins dans catalogue.js. */
  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-thumb]').forEach(function (el) {
      el.innerHTML = (window.AA_THUMBS || {})[el.dataset.thumb] || '';
    });
  });

  /* Sommaire des pages d'aide : surligne la section visible, referme le sommaire mobile après un clic. */
  var toc = document.querySelector('.toc');
  if (toc && 'IntersectionObserver' in window) {
    var links = {};
    toc.querySelectorAll('a[href^="#"]').forEach(function (a) {
      links[a.getAttribute('href').slice(1)] = a;
      a.addEventListener('click', function () {
        var d = toc.querySelector('details');
        if (d && window.matchMedia('(max-width:900px)').matches) d.open = false;
      });
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && links[e.target.id]) {
          Object.keys(links).forEach(function (k) { links[k].classList.remove('on'); });
          links[e.target.id].classList.add('on');
        }
      });
    }, { rootMargin: '-80px 0px -60% 0px' });
    Object.keys(links).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  /* Un lien vers un bloc dépliable (…#lavage-1) l'ouvre et le place en haut de l'écran. */
  function ouvrirBloc() {
    var id = decodeURIComponent(location.hash.slice(1));
    var d = id && document.getElementById(id);
    if (d && d.tagName === 'DETAILS') {
      d.open = true;
      d.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }
  ouvrirBloc();
  window.addEventListener('load', ouvrirBloc);
  window.addEventListener('hashchange', ouvrirBloc);

  /* Exemples en CONT, LOG et SCL : un onglet choisi vaut pour toute la page. Sans script, tout reste visible. */
  function langage(l) {
    document.querySelectorAll('.langs [data-l]').forEach(function (e) {
      if (e.tagName === 'BUTTON') e.setAttribute('aria-pressed', String(e.dataset.l === l));
      else e.hidden = e.dataset.l !== l;
    });
  }
  if (document.querySelector('.langs')) {
    langage('CONT');
    document.addEventListener('click', function (ev) {
      var b = ev.target.closest('.langs button[data-l]');
      if (!b) return;
      var y = b.getBoundingClientRect().top;
      langage(b.dataset.l);
      window.scrollBy({ top: b.getBoundingClientRect().top - y, behavior: 'instant' });
    });
  }

  /* Quiz : <div class="q" data-ok="1"> avec des <button> ; data-ok = index de la bonne réponse (0 = première). */
  document.querySelectorAll('.q').forEach(function (q) {
    var ok = parseInt(q.dataset.ok, 10);
    var fb = q.querySelector('.fb');
    q.querySelectorAll('.opts button').forEach(function (b, i) {
      b.addEventListener('click', function () {
        q.querySelectorAll('.opts button').forEach(function (x) { x.classList.remove('ok', 'ko'); });
        b.classList.add(i === ok ? 'ok' : 'ko');
        if (fb) fb.textContent = i === ok ? (q.dataset.yes || 'Juste !') : (q.dataset.no || 'Pas tout à fait. Relis la section et réessaie.');
      });
    });
  });
})();
