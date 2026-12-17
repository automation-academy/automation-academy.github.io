# Automation Academy

Site statique d'aides et d'outils interactifs pour les apprentis automaticiens. Premier thème : les jumeaux numériques.

Adresse (GitHub Pages) : https://jjfournier.github.io/automation-academy/

## Structure

```
index.html                         Accueil : recherche, filtres, cartes des ressources
assets/css/site.css                Style commun (clair et sombre, mobile)
assets/js/site.js                  Menu mobile, sommaire, quiz
assets/js/catalogue.js             Liste des ressources affichées sur l'accueil
assets/img/favicon.svg
jumeaux-numeriques/
  index.html                       Page du thème
  comprendre.html                  Aide : modèle, ombre, jumeau ; TIA Portal, PLCSIM Advanced, SIMIT ; méthode
  simulateur-convoyeur.html        Outil : convoyeur avec éjecteur (forçage, cycle, chronogramme, défaut mystère)
  mise-a-echelle.html              Outil : valeur brute 0…27 648 <-> grandeur physique, code SCL
  cuve-comprendre.html             Aide : niveau d'une cuve (bilan, Torricelli, équilibre, τ), pistes SCL et SIMIT
  simulateur-cuve.html             Outil : cuve avec vanne d'entrée et de sortie, pas de calcul réglable
```

## Ajouter une page

1. Copier une page existante du même genre (aide ou outil) dans le dossier du thème.
2. Ajouter un bloc dans `assets/js/catalogue.js` (titre, résumé, lien, type, thème, mots-clés, vignette).
3. Pour un nouveau thème, l'ajouter aussi à `AA_THEMES` dans le même fichier.

Après une modification de `site.css`, `site.js` ou `catalogue.js`, changer le numéro `?v=…` dans les pages HTML (sinon les navigateurs gardent l'ancienne version en cache jusqu'à 10 minutes).

La couleur d'accent se change à un seul endroit : `--accent` dans `assets/css/site.css`.

## Publication avec GitHub Pages

Dans **Settings → Pages**, choisir la branche `main` et le dossier `/ (root)`.

## À savoir

Les pages fonctionnent entièrement dans le navigateur : pas de compte, pas de base de données, rien n'est enregistré ni envoyé.
