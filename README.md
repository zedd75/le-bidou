# Site vitrine "Le Bidou" — site du restaurant

Site vitrine d'un bistrot traditionnel parisien, codé de manière a ce que l'utilisateur puisse interragir avec le plus de **simplicité** possible.
Fait en **React**, découpé en fichiers séparés, **sans installation** ni serveur.

## Lancer le site

Double-clique simplement sur **`index.html`**.
Il s'ouvre dans ton navigateur. (Une connexion internet est nécessaire au premier
chargement : React est récupéré depuis un CDN.)

## Les onglets

- **Accueil** — présentation de l'univers du restaurant (le Hero + 3 paragraphes)
- **Entrées / Plats / Desserts / Boissons** — la carte, catégorie par catégorie

## Comment c'est organisé

```
le-bidou/
├── index.html              ← la page + l'ordre de chargement des scripts
└── src/
    ├── styles.css          ← TOUT le design Art déco
    ├── bootstrap.js         ← outils partagés (l'objet global "Bidou")
    ├── data/
    │   └── menu.js          ← 👉 les plats et les prix (à éditer ici)
    ├── components/          ← les briques réutilisables
    │   ├── Navbar.js        ← le menu du haut avec les onglets
    │   ├── Hero.js          ← la grande bannière d'accueil
    │   ├── Presentation.js  ← les paragraphes de présentation
    │   ├── MenuItem.js      ← une ligne de plat (nom .... prix)
    │   ├── MenuSection.js   ← une catégorie entière (réutilisée 4×)
    │   └── Footer.js        ← le pied de page
    ├── pages/
    │   └── Accueil.js       ← la page d'accueil (assemble Hero + Presentation)
    ├── App.js               ← le chef d'orchestre (gère l'onglet actif)
    └── main.js              ← démarre l'application React
```

## Où modifier quoi ?

- **Un prix, un plat, une boisson** → `src/data/menu.js` uniquement.
- **Les couleurs / le style** → `src/styles.css` (les variables en haut du fichier).
- **Le texte de présentation** → `src/components/Presentation.js`.
- **Les coordonnées / horaires** → `src/components/Footer.js`.
- **Ajouter un onglet** → le tableau `ONGLETS` dans `src/components/Navbar.js`.

## Astuce apprentissage

Le flux est volontairement simple à suivre :
`main.js` démarre → `App.js` décide quel onglet montrer → il assemble les
`components`. Chaque fichier a un seul rôle, expliqué en commentaire tout en haut.
