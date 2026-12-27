# Automation Academy

Site statique d'aides et d'outils interactifs pour les apprentis automaticiens, en trois rubriques : jumeaux numériques, programmation API, programmation HMI.

Adresse (GitHub Pages) : https://automation-academy.github.io/

## Structure

```
index.html                         Accueil : trois rubriques et recherche dans tout le site
assets/css/site.css                Style commun (clair et sombre, mobile)
assets/js/site.js                  Menu mobile, sommaire, vignettes, quiz
assets/js/catalogue.js             Pages trouvées par la recherche, et vignettes
jumeaux-numeriques/
  index.html                       Deux dossiers : Projets, Qu'est-ce qu'un jumeau numérique ?
  projets/                         Les 16 projets
  elements/, fonctions/            Pages partagées par les projets (rangées dans Projets)
  explications/index.html          Dossier des explications ; ses pages sont restées à leur ancienne adresse :
  comprendre.html, simulateur-convoyeur.html, cuve-comprendre.html, simulateur-cuve.html, derivee.html, integrale.html
  mise-a-echelle.html              Renvoi vers programmation-api/
programmation-api/                 Démarrer un projet, organisation, types, cycle, GRAFCET, GEMMA, temporisations, blocs types, dépannage, PackML, mise à l'échelle (exemples en CONT, LOG et SCL)
programmation-hmi/                 Aide WinCC Unified en sept pages, sans citer de projet
```

## Ajouter une page

1. Copier une page existante du même genre (aide ou outil) dans le dossier de la rubrique.
2. Ajouter un bloc dans `assets/js/catalogue.js` (titre, résumé, lien, type, thème, mots-clés, vignette).
3. Ajouter un lien dans la page d'entrée de la rubrique. Pour une nouvelle rubrique, l'ajouter aussi au menu et à `AA_THEMES` dans le même fichier.

La couleur d'accent se change à un seul endroit : `--accent` dans `assets/css/site.css`.

## Publication avec GitHub Pages

Dans **Settings → Pages**, choisir la branche `main` et le dossier `/ (root)`.

## À savoir

Les pages fonctionnent entièrement dans le navigateur : pas de compte, pas de base de données, rien n'est enregistré ni envoyé.
