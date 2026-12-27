/* Automation Academy — catalogue des ressources affichées sur l'accueil.
   Pour ajouter une page : copier un bloc, changer les champs, et dessiner une petite vignette SVG (320×180).
   type : "aide" (page d'explication) ou "outil" (page interactive). bientot: true = carte grisée, sans lien. */
window.AA_THEMES = [
  { id: 'jumeaux', nom: 'Jumeaux numériques', url: 'jumeaux-numeriques/' },
  { id: 'api', nom: 'Programmation API', url: 'programmation-api/' },
  { id: 'hmi', nom: 'Programmation HMI', url: 'programmation-hmi/' }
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
    /* projets */
    lavage: S('<path d="M130 150V40H240V150" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="157" y="112" width="56" height="18" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><circle cx="170" cy="134" r="7" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><circle cx="200" cy="134" r="7" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="40" y="112" width="56" height="18" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><circle cx="53" cy="134" r="7" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><circle cx="83" cy="134" r="7" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M160 52v28M185 52v28M210 52v28" stroke="var(--accent)" stroke-width="4" stroke-dasharray="6 6"/><path d="M20 148H300" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    maison: S('<path d="M50 90L120 40L190 90M65 82V148H175V82" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="95" y="95" width="50" height="53" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="210" y="125" width="85" height="23" fill="var(--accent)" opacity=".75"/><path d="M210 115V148H295V115" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M20 148H300" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    manege: S('<path d="M160 150V50M80 62H240M80 62V100M120 62V100M200 62V100M240 62V100" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="69" y="100" width="22" height="18" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="109" y="100" width="22" height="18" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="189" y="100" width="22" height="18" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="229" y="100" width="22" height="18" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><path d="M100 150H220" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    parking: S('<rect x="60" y="50" width="60" height="60" rx="8" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="90" y="94" text-anchor="middle" font-family="IBM Plex Sans,sans-serif" font-weight="700" font-size="40" fill="var(--accent-ink)">P</text><path d="M150 148V100L255 72" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="210" y="118" width="56" height="18" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><circle cx="223" cy="140" r="7" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><circle cx="253" cy="140" r="7" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M20 148H300" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    pompage: S('<rect x="50" y="95" width="120" height="53" fill="var(--accent)" opacity=".75"/><path d="M50 60V148H170V60" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="110" cy="125" r="14" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="110" y="130" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink)">P1</text><path d="M110 111V40H285" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M215 30l14 10-14 10zM243 30l-14 10 14 10z" fill="var(--panel)" stroke="var(--ink)" stroke-width="2"/>'),
    silo: S('<path d="M60 30V100L85 130H105L130 100V30" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M62 60V100L86 128H104L128 100V60Z" fill="var(--accent)" opacity=".75"/><rect x="180" y="118" width="34" height="26" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="230" y="118" width="34" height="26" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M95 130V148H300" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    toboggan: S('<path d="M60 150V45H100C160 45 130 100 190 110S230 128 250 128" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="225" y="134" width="75" height="16" fill="var(--accent)" opacity=".75"/><path d="M225 128V150H300V128" fill="none" stroke="var(--ink)" stroke-width="3"/><circle cx="82" cy="32" r="10" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/>'),
    cellule: S('<circle cx="160" cy="92" r="58" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><circle cx="160" cy="52" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="160" y="57" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink)">1</text><circle cx="200" cy="92" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="200" y="97" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink)">2</text><circle cx="160" cy="132" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="160" y="137" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink)">3</text><circle cx="120" cy="92" r="13" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="120" y="97" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink)">4</text>'),
    coaster: S('<path d="M20 145C70 145 70 40 115 40S150 145 195 145S225 80 300 80" fill="none" stroke="var(--ink)" stroke-width="4"/><rect x="35" y="116" width="44" height="18" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="245" y="58" width="44" height="18" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/>'),
    distributeur: S('<rect x="95" y="30" width="130" height="120" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M130 60V78M160 60V78M190 60V78" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="143" y="98" width="34" height="36" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/>'),
    fontaine: S('<path d="M160 130V35M100 130V85M130 130V70M190 130V70M220 130V85" stroke="var(--accent)" stroke-width="9" stroke-linecap="round"/><path d="M50 128C70 158 250 158 270 128Z" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    reacteur: S('<rect x="100" y="85" width="120" height="60" fill="var(--accent)" opacity=".75"/><path d="M100 45V145H220V45" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M160 25V115M135 115H185M60 60H100M220 130H275" fill="none" stroke="var(--ink)" stroke-width="3"/><text x="272" y="60" text-anchor="middle" font-family="IBM Plex Mono,monospace" font-size="12" fill="var(--ink2)">°C</text>'),
    robot: S('<path d="M30 40H290M140 40V78M128 78H152M130 78V90M150 78V90" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="40" y="108" width="54" height="40" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="110" y="108" width="54" height="40" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="180" y="108" width="54" height="40" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="250" y="128" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/>'),
    serre: S('<path d="M60 148V85L160 35L260 85V148Z" fill="none" stroke="var(--ink)" stroke-width="3"/><path d="M100 146V118M100 130q-14-2-14-14 14 0 14 14M100 126q14-2 14-14-14 0-14 14" stroke="var(--accent)" stroke-width="3" fill="none"/><path d="M140 146V118M140 130q-14-2-14-14 14 0 14 14M140 126q14-2 14-14-14 0-14 14" stroke="var(--accent)" stroke-width="3" fill="none"/><path d="M180 146V118M180 130q-14-2-14-14 14 0 14 14M180 126q14-2 14-14-14 0-14 14" stroke="var(--accent)" stroke-width="3" fill="none"/><path d="M220 146V118M220 130q-14-2-14-14 14 0 14 14M220 126q14-2 14-14-14 0-14 14" stroke="var(--accent)" stroke-width="3" fill="none"/>'),
    telesiege: S('<path d="M20 105L300 35M95 86V112M200 60V86" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="75" y="112" width="40" height="20" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="180" y="86" width="40" height="20" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M20 150L110 135L300 90V150Z" fill="var(--line)"/>'),
    /* fin projets */
    /* rubriques */
    'projets': S('<path d="M50 62V44H120L134 60H270V146H50Z" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="74" y="84" width="46" height="38" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="137" y="84" width="46" height="38" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="200" y="84" width="46" height="38" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/>'),
    'api': S('<rect x="60" y="34" width="52" height="112" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="118" y="34" width="38" height="112" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="162" y="34" width="38" height="112" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="206" y="34" width="38" height="112" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M50 152H270" stroke="var(--ink)" stroke-width="4"/><circle cx="130" cy="52" r="4" fill="var(--ok)"/><circle cx="130" cy="68" r="4" fill="var(--muted)"/><circle cx="130" cy="84" r="4" fill="var(--ok)"/><circle cx="144" cy="52" r="4" fill="var(--ok)"/><circle cx="144" cy="68" r="4" fill="var(--ok)"/><circle cx="144" cy="84" r="4" fill="var(--muted)"/><circle cx="174" cy="52" r="4" fill="var(--ok)"/><circle cx="174" cy="68" r="4" fill="var(--ok)"/><circle cx="174" cy="84" r="4" fill="var(--muted)"/><circle cx="188" cy="52" r="4" fill="var(--muted)"/><circle cx="188" cy="68" r="4" fill="var(--ok)"/><circle cx="188" cy="84" r="4" fill="var(--ok)"/><circle cx="218" cy="52" r="4" fill="var(--muted)"/><circle cx="218" cy="68" r="4" fill="var(--ok)"/><circle cx="218" cy="84" r="4" fill="var(--ok)"/><circle cx="232" cy="52" r="4" fill="var(--ok)"/><circle cx="232" cy="68" r="4" fill="var(--muted)"/><circle cx="232" cy="84" r="4" fill="var(--ok)"/><text x="86" y="96" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">CPU</text>'),
    'hmi': S('<rect x="60" y="22" width="200" height="136" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="60" y="22" width="200" height="24" rx="8" fill="var(--ink)"/><circle cx="92" cy="72" r="10" fill="var(--ok)"/><circle cx="92" cy="104" r="10" fill="var(--muted)"/><path d="M112 72H150M112 104H150" stroke="var(--ink2)" stroke-width="4"/><path d="M170 112L190 88L208 98L240 66" fill="none" stroke="var(--accent)" stroke-width="4"/><rect x="74" y="130" width="50" height="18" rx="4" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="135" y="130" width="50" height="18" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="196" y="130" width="50" height="18" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/>'),
    'organiser-programme': S('<rect x="120" y="22" width="80" height="36" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="160" y="45" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">OB1</text><path d="M160 58V80M70 104V80H250V104M160 80V104" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="34" y="104" width="72" height="36" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="70" y="127" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">FB</text><rect x="124" y="104" width="72" height="36" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="160" y="127" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">FC</text><rect x="214" y="104" width="72" height="36" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="250" y="127" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">DB</text>'),
    'grafcet-programme': S('<path d="M100 54V126M88 90H112M136 36H160M136 144H160" stroke="var(--ink)" stroke-width="3"/><rect x="64" y="18" width="72" height="36" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="70" y="24" width="60" height="24" fill="none" stroke="var(--ink)" stroke-width="2"/><rect x="64" y="126" width="72" height="36" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><rect x="160" y="126" width="96" height="36" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="100" y="41" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">0</text><text x="100" y="149" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">1</text><text x="208" y="149" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Avancer</text>'),
    'demarrer-projet': S('<rect x="52" y="40" width="62" height="100" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="83" y="96" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">CPU</text><rect x="122" y="40" width="44" height="100" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="144" y="96" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">DI</text><rect x="172" y="40" width="44" height="100" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="194" y="96" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">DQ</text><rect x="222" y="40" width="44" height="100" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="244" y="96" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">AI</text>'),
    'types-de-donnees': S('<rect x="32" y="62" width="58" height="56" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="61" y="95" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Bool</text><rect x="98" y="62" width="58" height="56" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="127" y="95" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">Int</text><rect x="164" y="62" width="58" height="56" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="193" y="95" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Real</text><rect x="230" y="62" width="58" height="56" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="259" y="95" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Time</text>'),
    'cycle-api': S('<path d="M160 36A54 54 0 1 1 106 90" fill="none" stroke="var(--accent)" stroke-width="7"/><path d="M92 92L106 70L122 92Z" fill="var(--accent)"/><text x="160" y="95" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">CYCLE</text>'),
    'blocs-types': S('<rect x="110" y="34" width="100" height="112" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="110" y="34" width="100" height="28" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="160" y="53" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">FB</text><path d="M66 82H110M66 104H110M66 126H110M210 82H254M210 104H254" stroke="var(--ink)" stroke-width="3"/>'),
    'trouver-une-erreur': S('<path d="M50 90H120M200 90H270" stroke="var(--ok)" stroke-width="5"/><path d="M200 90H270" stroke="var(--panel)" stroke-width="7" stroke-dasharray="8 8"/><circle cx="154" cy="84" r="34" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M179 109L208 138" stroke="var(--ink)" stroke-width="9" stroke-linecap="round"/><path d="M140 70V98M168 70V98" stroke="var(--ko)" stroke-width="5"/>'),
    'trouve-l-erreur': S('<rect x="70" y="28" width="180" height="124" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M90 56H190M90 80H220M90 128H180" stroke="var(--ink2)" stroke-width="5"/><path d="M90 104H160" stroke="var(--ko)" stroke-width="5"/><text x="205" y="112" font-family="IBM Plex Mono,monospace" font-size="34" font-weight="600" text-anchor="middle" fill="var(--ko)">?</text>'),
    'gemma': S('<path d="M136 52H184M220 74V92H136" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="64" y="34" width="72" height="36" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="100" y="57" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">A1</text><rect x="64" y="78" width="72" height="36" rx="5" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="100" y="101" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">A2</text><rect x="184" y="34" width="72" height="36" rx="5" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="220" y="57" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">F1</text><rect x="64" y="126" width="192" height="30" rx="5" fill="var(--panel)" stroke="var(--ko)" stroke-width="3"/><text x="160" y="146" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ko)">D1</text>'),
    'temporisations-compteurs': S('<path d="M80 30V140M120 30V140M160 30V140M200 30V140M240 30V140" stroke="var(--line)" stroke-width="2"/><path d="M50 70H80V40H220V70H280" fill="none" stroke="var(--accent)" stroke-width="4"/><path d="M50 138H160V108H220V138H280" fill="none" stroke="var(--ok)" stroke-width="4"/><text x="34" y="62" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">IN</text><text x="34" y="130" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Q</text>'),
    'packml': S('<path d="M140 58H178M216 76V104M178 122H140M104 104V76" stroke="var(--ink)" stroke-width="3"/><rect x="64" y="40" width="76" height="36" rx="10" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="102" y="63" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Idle</text><rect x="178" y="40" width="76" height="36" rx="10" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="216" y="63" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">Execute</text><rect x="64" y="104" width="76" height="36" rx="10" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="102" y="127" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Stopped</text><rect x="178" y="104" width="76" height="36" rx="10" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="216" y="127" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">Held</text>'),
    'pupitre-variables': S('<rect x="30" y="50" width="100" height="76" rx="6" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><rect x="200" y="50" width="90" height="76" rx="6" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><path d="M130 88H200" stroke="var(--ink)" stroke-width="4" stroke-dasharray="8 5"/><text x="80" y="93" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">HMI</text><text x="245" y="93" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">API</text>'),
    'vues-navigation': S('<rect x="60" y="22" width="200" height="136" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M60 48H260M60 128H260" stroke="var(--ink)" stroke-width="3"/><rect x="78" y="60" width="164" height="56" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2" stroke-dasharray="6 4"/><path d="M127 128V156M193 128V156" stroke="var(--ink)" stroke-width="3"/>'),
    'afficher-etats': S('<circle cx="80" cy="62" r="18" fill="var(--ok)" stroke="var(--ink)" stroke-width="3"/><circle cx="80" cy="118" r="18" fill="var(--muted)" stroke="var(--ink)" stroke-width="3"/><path d="M116 62H170M116 118H170" stroke="var(--ink2)" stroke-width="5"/><rect x="195" y="70" width="90" height="42" rx="4" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><text x="240" y="96" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--ink)">47,4 °C</text>'),
    'commander': S('<rect x="70" y="52" width="180" height="62" rx="10" fill="var(--accent)" stroke="var(--ink)" stroke-width="3"/><text x="160" y="88" font-family="IBM Plex Mono,monospace" font-size="13" text-anchor="middle" fill="var(--accent-ink)">Ouvrir</text><path d="M60 150H120V134H200V150H260" fill="none" stroke="var(--ink)" stroke-width="3"/>'),
    'alarmes': S('<path d="M160 30L232 146H88Z" fill="var(--panel)" stroke="var(--ko)" stroke-width="5" stroke-linejoin="round"/><path d="M160 72V108" stroke="var(--ko)" stroke-width="8" stroke-linecap="round"/><circle cx="160" cy="126" r="5" fill="var(--ko)"/>'),
    'courbes': S('<path d="M50 150H280M50 150V28" stroke="var(--ink)" stroke-width="3"/><path d="M50 66H280" stroke="var(--warn)" stroke-width="2" stroke-dasharray="7 5"/><path d="M50 146C90 146 96 48 134 48S170 76 196 68S240 66 280 66" fill="none" stroke="var(--accent)" stroke-width="4"/>'),
    'simuler-tester': S('<rect x="60" y="22" width="200" height="136" rx="8" fill="var(--panel)" stroke="var(--ink)" stroke-width="3"/><path d="M136 62V118L188 90Z" fill="var(--accent)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/>'),
    /* fin rubriques */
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

  window.AA_THUMBS = thumbs;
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
      url: 'programmation-api/mise-a-echelle.html', type: 'outil', theme: 'api',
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
    /* projets */
    {
      titre: 'Projet : la station de lavage',
      resume: 'Débourbeur, cuve d\u2019eau recyclée, pompe de reprise, vanne d\u2019appoint, pompe haute pression, véhicules et file d\u2019attente, portique de lavage.',
      url: 'jumeaux-numeriques/projets/lavage.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'lavage station de lavage  piste portique et eau recyclée mandat débourbeur cuve d\u2019eau recyclée pompe de reprise vanne d\u2019appoint pompe haute pression véhicules et file d\u2019attente portique de lavage pupitre et doses restantes simit', thumb: thumbs.lavage
    },
    {
      titre: 'Projet : la maison',
      resume: 'Store du salon, capteurs de la maison et météo, pompe de filtration, électrolyseur, compteur d\u2019énergie, badges et personnes présentes.',
      url: 'jumeaux-numeriques/projets/maison.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'maison maison intelligente et piscine mandat store du salon capteurs de la maison et météo pompe de filtration électrolyseur compteur d\u2019énergie badges et personnes présentes pupitre et énergie restante simit', thumb: thumbs.maison
    },
    {
      titre: 'Projet : le manège',
      resume: 'Portillon, mât télescopique, passagers et tourniquets, barres de sécurité et vent, rotation du manège.',
      url: 'jumeaux-numeriques/projets/manege.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'manège manège « chaises volantes » mandat portillon mât télescopique passagers et tourniquets barres de sécurité et vent rotation du manège pupitre et places libres simit', thumb: thumbs.manege
    },
    {
      titre: 'Projet : le parking',
      resume: 'Bâche de relevage, pompes de relevage P1 et P2, réserve d\u2019eau de lavage, vanne de la réserve, concentration de CO, ventilateur, barrières d\u2019entrée et de sortie, véhicules, boucles et bornes.',
      url: 'jumeaux-numeriques/projets/parking.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'parking parking couvert  accès ventilation et relevage des eaux mandat bâche de relevage pompes de relevage p1 et p2 réserve d\u2019eau de lavage vanne de la réserve concentration de co ventilateur barrières d\u2019entrée et de sortie véhicules boucles et bornes pupitre et panneau des places libres simit', thumb: thumbs.parking
    },
    {
      titre: 'Projet : la station de pompage',
      resume: 'Bassin de pompage, pompes de service P1 et P2, pompe d\u2019orage P3, vanne de refoulement de P3, dégrilleur et râteau, débitmètre de refoulement.',
      url: 'jumeaux-numeriques/projets/pompage.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'pompage station de pompage des eaux usées mandat bassin de pompage pompes de service p1 et p2 pompe d\u2019orage p3 vanne de refoulement de p3 dégrilleur et râteau débitmètre de refoulement pupitre et volume pompé simit', thumb: thumbs.pompage
    },
    {
      titre: 'Projet : le silo',
      resume: 'Fosse de réception et trappe, élévateur à godets, silo, vis et trémie d\u2019ensachage, ensacheuse, convoyeur d\u2019accumulation et palette.',
      url: 'jumeaux-numeriques/projets/silo.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'silo silo à granulés et ensachage mandat fosse de réception et trappe élévateur à godets silo vis et trémie d\u2019ensachage ensacheuse convoyeur d\u2019accumulation et palette pupitre et palettes restantes simit', thumb: thumbs.silo
    },
    {
      titre: 'Projet : le toboggan',
      resume: 'Baigneurs : file, tour et descente, bassin de réception, pompe de la piste, débit et piste mouillée.',
      url: 'jumeaux-numeriques/projets/toboggan.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'toboggan toboggan aquatique mandat baigneurs  file tour et descente bassin de réception pompe de la piste débit et piste mouillée pupitre et descentes restantes simit', thumb: thumbs.toboggan
    },
    {
      titre: 'Projet : la cellule',
      resume: 'Table tournante et nids, bridage, vérins de pliage, plongeur et éjecteur, bain de traitement, bac de réception.',
      url: 'jumeaux-numeriques/projets/cellule.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'cellule cellule de pliage et de traitement sur table tournante mandat table tournante et nids bridage vérins de pliage plongeur et éjecteur bain de traitement mesure et commande du bain bac de réception pupitre de commande simit', thumb: thumbs.cellule
    },
    {
      titre: 'Projet : le coaster',
      resume: 'Trains, blocs et freins, station : portillons et barres, lanceur hydraulique, radar de vitesse, huile du lanceur.',
      url: 'jumeaux-numeriques/projets/coaster.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'coaster montagnes russes à lanceur hydraulique mandat trains blocs et freins station  portillons et barres lanceur hydraulique radar de vitesse huile du lanceur mesure de l\u2019huile et ventilateur pupitre de commande simit', thumb: thumbs.coaster
    },
    {
      titre: 'Projet : le distributeur',
      resume: 'Carrousel et emplacements, gobelets et retrait, doseurs de poudre, eau chaude et débitmètre, chaudière.',
      url: 'jumeaux-numeriques/projets/distributeur.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'distributeur distributeur de boissons à carrousel mandat carrousel et emplacements gobelets et retrait doseurs de poudre eau chaude et débitmètre chaudière mesure et commande de la chaudière pupitre et monnayeur simit', thumb: thumbs.distributeur
    },
    {
      titre: 'Projet : la fontaine',
      resume: 'Petits jets, grand jet central, tempo de la musique, lecteur de musique, vent, nuit et bassin.',
      url: 'jumeaux-numeriques/projets/fontaine.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'fontaine fontaine musicale mandat petits jets grand jet central mesure de pression et vitesse tempo de la musique lecteur de musique vent nuit et bassin pupitre de commande simit', thumb: thumbs.fontaine
    },
    {
      titre: 'Projet : le réacteur',
      resume: 'Vannes de dosage et de vidange, débitmètres A, B et C, cuve du réacteur, agitateur, température et réaction.',
      url: 'jumeaux-numeriques/projets/reacteur.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'réacteur réacteur discontinu mandat vannes de dosage et de vidange débitmètres a b et c cuve du réacteur agitateur température et réaction mesure de température et vanne de vapeur pupitre de commande simit', thumb: thumbs.reacteur
    },
    {
      titre: 'Projet : la cellule robotisée',
      resume: 'Robot portique, machines-outils 1 à 3, portes et étaux, convoyeur d\u2019entrée et palette, air comprimé.',
      url: 'jumeaux-numeriques/projets/robot.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'robot cellule robotisée  portique et trois machines mandat robot portique machines-outils 1 à 3 portes et étaux convoyeur d\u2019entrée et palette air comprimé mesure de pression et vitesse du compresseur pupitre de commande simit', thumb: thumbs.robot
    },
    {
      titre: 'Projet : la serre',
      resume: 'Humidité des quatre zones, vannes des zones, pompe et pression d\u2019arrosage, climat de la serre, ouvrant de toiture, position de l\u2019ouvrant et anémomètre.',
      url: 'jumeaux-numeriques/projets/serre.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'serre serre horticole automatisée mandat humidité des quatre zones vannes des zones pompe et pression d\u2019arrosage climat de la serre ouvrant de toiture position de l\u2019ouvrant et anémomètre mesure de température et chauffage pupitre de commande et météo simit', thumb: thumbs.serre
    },
    {
      titre: 'Projet : le télésiège',
      resume: 'Câble, entraînement et frein, roues, glissement et sièges, portillons d\u2019embarquement, skieurs, bassin de neige de culture.',
      url: 'jumeaux-numeriques/projets/telesiege.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'télésiège télésiège et bassin de neige de culture mandat câble entraînement et frein roues glissement et sièges portillons d\u2019embarquement skieurs bassin de neige de culture mesure de niveau et vitesse de la pompe pupitre de commande simit', thumb: thumbs.telesiege
    },
    /* fin projets */
    /* rubriques */
    {
      titre: 'HMI : pupitre, liaison et variables',
      resume: 'Ajouter le pupitre, le relier à l\u2019API, préparer le bloc d\u2019échange et créer les variables HMI.',
      url: 'programmation-hmi/pupitre-variables.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal pupitre comfort liaison connection hmi tags variables db cycle acquisition linear scaling mise à l\u2019échelle', thumb: thumbs['pupitre-variables']
    },
    {
      titre: 'HMI : vues et navigation',
      resume: 'Répartir l\u2019information en vues, construire un cadre fixe avec une fenêtre de vue et des boutons de navigation.',
      url: 'programmation-hmi/vues-navigation.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal vues screens navigation screen window changescreen cadre en-tête couleurs ergonomie start screen', thumb: thumbs['vues-navigation']
    },
    {
      titre: 'HMI : afficher un état ou une valeur',
      resume: 'Textes, voyants, champs de valeur et symboles animés : quels objets choisir et comment les relier aux variables.',
      url: 'programmation-hmi/afficher-etats.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal voyant circle rectangle text i/o field dynamisation visible processvalue outputformat décimales unité', thumb: thumbs['afficher-etats']
    },
    {
      titre: 'HMI : commander et régler',
      resume: 'Bouton maintenu, bouton de choix, consigne : choisir le bon évènement et éviter les commandes dangereuses.',
      url: 'programmation-hmi/commander.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal bouton button press release settagvalue enabled consigne mode manuel commande arrêt d\u2019urgence', thumb: thumbs['commander']
    },
    {
      titre: 'HMI : alarmes',
      resume: 'Déclarer une alarme, écrire un texte utile, afficher la liste et comprendre l\u2019acquittement.',
      url: 'programmation-hmi/alarmes.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal alarme alarm discrete trigger acquittement classe warning notification alarm control défaut', thumb: thumbs['alarmes']
    },
    {
      titre: 'HMI : courbes',
      resume: 'Montrer l\u2019évolution d\u2019une mesure avec une courbe : réglage des axes et lecture.',
      url: 'programmation-hmi/courbes.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal courbe trend control tendance axe échelle température régulation consigne', thumb: thumbs['courbes']
    },
    {
      titre: 'HMI : compiler, simuler, tester',
      resume: 'Compiler le HMI, préparer le runtime sur le PC, lancer la simulation et dérouler les essais.',
      url: 'programmation-hmi/simuler-tester.html', type: 'aide', theme: 'hmi',
      motsCles: 'hmi wincc unified pupitre tia portal compiler compile simulation runtime plcsim webrh mot de passe encrypted transfer essais protocole', thumb: thumbs['simuler-tester']
    },
    {
      titre: 'API : démarrer un projet',
      resume: 'Créer le projet, choisir la CPU, remplir la table de variables et simuler sans automate, avec un module d\u2019entrées à explorer.',
      url: 'programmation-api/demarrer-projet.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 nouveau projet créer cpu matériel configuration firmware référence module adresse table de variables tag mnémonique nom nommer plcsim simuler simulation charger', thumb: thumbs['demarrer-projet']
    },
    {
      titre: 'API : organiser un programme',
      resume: 'OB, FC, FB et DB : à quoi sert chaque bloc, et une méthode en 5 étapes pour passer de la machine au programme.',
      url: 'programmation-api/organiser-programme.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 ob fc fb db instance bloc organisation structure structurer main ob1 interface multi-instance réutiliser cont log scl', thumb: thumbs['organiser-programme']
    },
    {
      titre: 'API : types de données',
      resume: 'Bool, Int, Real, Time, structures et UDT : choisir la bonne boîte, avec un Int à manipuler bit par bit.',
      url: 'programmation-api/types-de-donnees.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 type de données bool int dint real time struct structure udt conversion convert round trunc débordement division entier pourcentage', thumb: thumbs['types-de-donnees']
    },
    {
      titre: 'API : le cycle de l\u2019API au ralenti',
      resume: 'Avance pas à pas : lecture des entrées, programme, écriture des sorties. On voit enfin pourquoi une double affectation ne marche pas.',
      url: 'programmation-api/cycle-api.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 cycle api scrutation scan mémoire image entrées sorties double affectation ob1 temps de cycle ob80 watchdog', thumb: thumbs['cycle-api']
    },
    {
      titre: 'API : du GRAFCET au programme',
      resume: 'Traduire un cycle étape par étape en CONT, LOG et SCL, avec un chariot à faire rouler et une panne à trouver.',
      url: 'programmation-api/grafcet-programme.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 grafcet cycle séquence étape transition action case chariot séquentiel sr bascule cont log scl surveillance', thumb: thumbs['grafcet-programme']
    },
    {
      titre: 'API : GEMMA : les modes de marche',
      resume: 'Marche, arrêt, manuel, arrêt d\u2019urgence, redémarrage : choisir les modes d\u2019une machine, les essayer sur un schéma et les programmer.',
      url: 'programmation-api/gemma.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 gemma modes de marche arrêt urgence manuel automatique défaillance réarmement mise en position initiale sécurité', thumb: thumbs['gemma']
    },
    {
      titre: 'API : temporisations, compteurs et fronts',
      resume: 'Simulateur TON, TOF, TP, CTU, CTD, CTUD, R_TRIG et F_TRIG : appuie, regarde le chronogramme, puis lis le code en CONT, LOG et SCL.',
      url: 'programmation-api/temporisations-compteurs.html', type: 'outil', theme: 'api',
      motsCles: 'api automate tia portal step 7 ton tof tp ctu ctd ctud r_trig f_trig temporisation timer compteur counter front montant descendant retard impulsion chronogramme simulateur', thumb: thumbs['temporisations-compteurs']
    },
    {
      titre: 'API : fiches de blocs types',
      resume: 'Moteur, vanne, vérin, alarme : les entrées, les sorties, le comportement attendu et les tests, avec un banc d\u2019essai pour comparer.',
      url: 'programmation-api/blocs-types.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 bloc type fb moteur vanne vérin alarme interface test essai banc défaut acquittement surveillance', thumb: thumbs['blocs-types']
    },
    {
      titre: 'API : trouver une erreur',
      resume: 'Une méthode et quatre outils de TIA Portal : visualisation en ligne, table de visualisation, références croisées et tampon de diagnostic.',
      url: 'programmation-api/trouver-une-erreur.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 erreur panne dépannage diagnostic visualisation en ligne online monitoring table watch références croisées cross-references tampon buffer stop forçage', thumb: thumbs['trouver-une-erreur']
    },
    {
      titre: 'API : trouve l\u2019erreur',
      resume: 'Sept petits programmes, sept défauts cachés. Lis ce qui se passe, regarde le code en CONT, LOG ou SCL et trouve la cause.',
      url: 'programmation-api/trouve-l-erreur.html', type: 'outil', theme: 'api',
      motsCles: 'api automate tia portal step 7 erreur exercice jeu défaut caché bug double affectation front instance bascule sr rs division', thumb: thumbs['trouve-l-erreur']
    },
    {
      titre: 'API : PackML : les états d\u2019une machine',
      resume: 'Le standard des lignes d\u2019emballage, simplifié à 5 états, avec un simulateur où seules les commandes permises sont actives.',
      url: 'programmation-api/packml.html', type: 'aide', theme: 'api',
      motsCles: 'api automate tia portal step 7 packml omac isa tr88 état stopped idle execute held aborted suspended machine emballage', thumb: thumbs['packml']
    },
    {
      titre: 'Éléments des projets',
      resume: 'Cuve, pompe, vérin, convoyeur, pupitre… : la physique de chaque équipement et comment le modéliser.',
      url: 'jumeaux-numeriques/elements/index.html', type: 'aide', theme: 'jumeaux',
      motsCles: 'éléments équipement cuve pompe vanne vérin convoyeur moteur capteur simit', thumb: thumbs.projets
    },
    /* fin rubriques */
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
