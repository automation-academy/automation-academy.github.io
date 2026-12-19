/* Automation Academy — catalogue des ressources affichées sur l'accueil.
   Pour ajouter une page : copier un bloc, changer les champs, et dessiner une petite vignette SVG (320×180).
   type : "aide" (page d'explication) ou "outil" (page interactive). bientot: true = carte grisée, sans lien. */
window.AA_THEMES = [
  { id: 'jumeaux', nom: 'Jumeaux numériques', url: 'jumeaux-numeriques/' }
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
    cuve: S(
      '<path d="M110 40V150H210V40" fill="none" stroke="var(--ink)" stroke-width="3"/>' +
      '<rect x="112" y="88" width="96" height="60" fill="var(--accent)" opacity=".75"/>' +
      '<path d="M40 30H150V48" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M76 22l12 8-12 8zM100 22l-12 8 12 8z" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M210 140H290" stroke="var(--ink)" stroke-width="3"/><path d="M236 132l12 8-12 8zM260 132l-12 8 12 8z" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M228 104q20-40 56-52" fill="none" stroke="var(--accent)" stroke-width="2.5"/>' +
      '<text x="30" y="60" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink2)">Qe</text><text x="262" y="168" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink2)">Qs</text><text x="160" y="122" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="13" fill="var(--accent-ink)">h</text>'),
    brasserie: S(
      '<path d="M40 50V140H110V50" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="42" y="80" width="66" height="58" fill="var(--accent)" opacity=".75"/>' +
      '<circle cx="165" cy="95" r="24" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="165" y="100" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="13" fill="var(--ink)">Y/Δ</text>' +
      '<rect x="220" y="96" width="30" height="44" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="262" y="96" width="30" height="44" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/>' +
      '<path d="M210 148H300" stroke="var(--ink)" stroke-width="3"/>' +
      '<text x="75" y="40" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--ink2)">-BL1…3</text><text x="256" y="84" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="11" fill="var(--ink2)">20 L</text>'),
    derivee: S(
      '<path d="M40 150H290M40 150V25" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M40 150L120 70H200L280 110" fill="none" stroke="var(--accent)" stroke-width="3"/>' +
      '<path d="M70 120H100V90" fill="none" stroke="var(--warn)" stroke-width="2.5"/>' +
      '<text x="200" y="50" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="16" fill="var(--ink)">dV/dt</text>'),
    integrale: S(
      '<path d="M40 150H290M40 150V25" stroke="var(--ink)" stroke-width="2"/>' +
      '<path d="M40 150V80H150V110H260V150Z" fill="var(--accent)" opacity=".35"/><path d="M40 80H150V110H260" fill="none" stroke="var(--accent)" stroke-width="3"/>' +
      '<text x="210" y="55" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="16" fill="var(--ink)">∫ Q dt</text>'),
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
    {
      titre: 'Le niveau d\u2019une cuve : comment et pourquoi',
      resume: 'Bilan entrée − sortie, intégrateur, écoulement libre (Torricelli), niveau d\u2019équilibre, constante de temps ; et comment le simuler en SCL et dans SIMIT.',
      url: 'jumeaux-numeriques/cuve-comprendre.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'cuve réservoir niveau débit vanne bilan intégrateur torricelli racine équilibre constante de temps premier ordre euler int simit scl', thumb: thumbs.cuve
    },
    {
      titre: 'Simulateur de cuve',
      resume: 'Règle les vannes d\u2019entrée et de sortie, choisis le type de sortie et regarde le niveau monter, se stabiliser ou déborder.',
      url: 'jumeaux-numeriques/simulateur-cuve.html', type: 'outil', theme: 'jumeaux',
      motsCles: 'cuve simulateur niveau vanne débit équilibre pompe gravité pas de calcul euler', thumb: thumbs.cuve
    },
    {
      titre: 'Projet : la brasserie',
      resume: 'Les éléments de la brasserie un par un : la physique de chaque équipement et les fonctions SIMIT pour le modéliser.',
      url: 'jumeaux-numeriques/projets/brasserie.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'brasserie mandat cuve eau chaude thermostat étoile triangle moulin malt trémie débitmètre impulsions fût chambre froide 7 segments bcd simit', thumb: thumbs.brasserie
    },
    {
      titre: 'Fonctions SIMIT',
      resume: 'Une fiche par fonction : rôle, entrées et sorties, paramètres, un essai simple et où elle sert dans les projets.',
      url: 'jumeaux-numeriques/fonctions/index.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'simit fonction composant int selection compare delay pulse counter rs_ff and or not pushbutton switch binary display connector glossaire', thumb: thumbs.comprendre
    },
    {
      titre: 'La dérivée : à quelle vitesse ça change ?',
      resume: 'Comprendre dV/dt sans avoir jamais vu de dérivée : la vitesse de remplissage d\u2019une cuve, la pente d\u2019une courbe, un graphique à manipuler.',
      url: 'jumeaux-numeriques/derivee.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'dérivée vitesse pente variation delta dv/dt maths débit cuve', thumb: thumbs.derivee
    },
    {
      titre: 'L\u2019intégrale : combien en tout ?',
      resume: 'Comprendre l\u2019intégrale et l\u2019intégrateur INT : additionner des petits morceaux, l\u2019aire sous la courbe, un graphique à manipuler.',
      url: 'jumeaux-numeriques/integrale.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'intégrale somme aire accumulation int intégrateur maths débit volume', thumb: thumbs.integrale
    }
  ];
})();
