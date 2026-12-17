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
