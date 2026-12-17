/* Automation Academy — catalogue des ressources affichées sur l'accueil.
   Pour ajouter une page : copier un bloc, changer les champs, et dessiner une petite vignette SVG (320×180).
   type : "aide" (page d'explication) ou "outil" (page interactive). bientot: true = carte grisée, sans lien. */
window.AA_THEMES = [
  { id: 'jumeaux', nom: 'Jumeaux numériques', url: 'jumeaux-numeriques/' },
  { id: 'grafcet', nom: 'GRAFCET', bientot: true },
  { id: 'logique', nom: 'Logique combinatoire', bientot: true },
  { id: 'pneu', nom: 'Électropneumatique', bientot: true },
  { id: 'api', nom: 'Programmation API', bientot: true }
];

(function () {
  /* Petites briques de dessin pour les vignettes. Les couleurs suivent le thème clair ou sombre. */
  var S = function (inner) {
    return '<svg viewBox="0 0 320 180" role="img" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">' +
      '<defs><pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="var(--grid)"/></pattern></defs>' +
      '<rect width="320" height="180" fill="url(#g)"/>' + inner + '</svg>';
  };
  var box = function (x, y, w, h, t, hi) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="6" fill="' + (hi ? 'var(--accent)' : 'var(--panel)') + '" stroke="var(--ink)" stroke-width="2"/>' +
      '<text x="' + (x + w / 2) + '" y="' + (y + h / 2 + 5) + '" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="13" fill="' + (hi ? 'var(--accent-ink)' : 'var(--ink)') + '">' + t + '</text>';
  };

  var thumbs = {
    comprendre: S(
      box(18, 62, 78, 52, 'TIA') +
      box(121, 62, 78, 52, 'API', true) +
      box(224, 62, 78, 52, 'SIMIT') +
      '<path d="M96 88h25M199 80h25M224 96h-25" stroke="var(--ink)" stroke-width="2" fill="none" marker-end="url(#a)"/>' +
      '<defs><marker id="a" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L8 4L0 8z" fill="var(--ink)"/></marker></defs>' +
      '<text x="211" y="72" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="var(--muted)">%Q</text>' +
      '<text x="211" y="112" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="10" fill="var(--muted)">%I</text>' +
      '<text x="160" y="150" text-anchor="middle" font-family="IBM Plex Sans,sans-serif" font-size="13" fill="var(--ink2)">programme · API virtuel · modèle</text>'),
    convoyeur: S(
      '<rect x="30" y="104" width="220" height="14" rx="7" fill="var(--ink)"/>' +
      '<circle cx="37" cy="111" r="5" fill="var(--panel)"/><circle cx="243" cy="111" r="5" fill="var(--panel)"/>' +
      '<rect x="150" y="72" width="38" height="32" rx="3" fill="var(--accent)"/>' +
      '<rect x="262" y="78" width="40" height="20" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/><rect x="246" y="84" width="16" height="8" fill="var(--ink)"/>' +
      '<path d="M60 60v38M210 60v38" stroke="var(--muted)" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="60" y="54" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--ink2)">-BG1</text>' +
      '<text x="210" y="54" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--ink2)">-BG2</text>' +
      '<path d="M30 150h40v-12h40v12h60v-12h40v12h80" fill="none" stroke="var(--accent)" stroke-width="2"/>'),
    analog: S(
      '<path d="M40 150H290M40 150V25" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M40 150L280 35" stroke="var(--accent)" stroke-width="3"/>' +
      '<circle cx="184" cy="81" r="6" fill="var(--accent)"/>' +
      '<path d="M184 81V150M184 81H40" stroke="var(--muted)" stroke-dasharray="4 3"/>' +
      '<text x="184" y="168" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--ink2)">16 588</text>' +
      '<text x="46" y="74" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--ink2)">3,0 bar</text>' +
      '<text x="290" y="168" text-anchor="end" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--muted)">27 648</text>'),
    soon: S('<text x="160" y="98" text-anchor="middle" font-family="IBM Plex Sans Condensed,sans-serif" font-size="22" fill="var(--muted)">Bientôt</text>')
  };

  window.AA_CATALOGUE = [
    {
      titre: 'Comprendre les jumeaux numériques',
      resume: 'Modèle, ombre et jumeau numérique ; la chaîne TIA Portal, PLCSIM Advanced et SIMIT ; méthode de mise en service virtuelle.',
      url: 'jumeaux-numeriques/comprendre.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'jumeau numérique digital twin simit plcsim tia mise en service virtuelle vibn couplage', thumb: thumbs.comprendre
    },
    {
      titre: 'Simulateur : convoyeur avec éjecteur',
      resume: 'Un petit jumeau numérique dans le navigateur : force les sorties, observe les capteurs, lance le cycle et trouve la panne cachée.',
      url: 'jumeaux-numeriques/simulateur-convoyeur.html', type: 'outil', theme: 'jumeaux',
      motsCles: 'simulateur convoyeur vérin capteur entrées sorties forçage chronogramme diagnostic panne grafcet', thumb: thumbs.convoyeur
    },
    {
      titre: 'Mise à l\u2019échelle analogique',
      resume: 'Convertir une valeur brute 0…27 648 en grandeur physique (et inversement), avec le calcul pas à pas et le code SCL NORM_X / SCALE_X.',
      url: 'jumeaux-numeriques/mise-a-echelle.html', type: 'outil', theme: 'jumeaux',
      motsCles: 'analogique mise à l\'échelle norm_x scale_x 27648 4-20 mA 0-10 V capteur pression niveau simit', thumb: thumbs.analog
    },
    { titre: 'GRAFCET pas à pas', resume: 'Étapes, transitions, actions : lire et construire un GRAFCET.', theme: 'grafcet', type: 'aide', bientot: true, thumb: thumbs.soon },
    { titre: 'Tables de vérité et Karnaugh', resume: 'Simplifier une équation logique et vérifier le résultat.', theme: 'logique', type: 'outil', bientot: true, thumb: thumbs.soon },
    { titre: 'Diagramme des phases', resume: 'Lire et tracer les mouvements d\u2019une séquence de vérins.', theme: 'pneu', type: 'outil', bientot: true, thumb: thumbs.soon }
  ];
})();
