# Portfolio de Nansome Obed Soumé

Portfolio statique multipage réalisé en HTML, CSS et JavaScript. Aucun outil de
build ni installation de dépendances n'est nécessaire.

## Structure du projet

```text
portfolio/
├── public/                 # Fichiers publiés sur le web
│   ├── index.html
│   ├── a-propos.html
│   ├── services.html
│   ├── competences.html
│   ├── realisations.html
│   ├── contact.html
│   ├── robots.txt
│   └── assets/
│       ├── css/style.css
│       ├── img/
│       └── js/main.js
├── docs/                   # Notes et vérifications internes
│   └── CONTENUS-A-COMPLETER.md
├── netlify.toml            # Dossier publié par Netlify
└── README.md
```

Le dossier `public/` est la racine du site déployé. Les pages HTML restent à sa
racine pour garder des liens simples et des URL directes. Les documents du
projet restent en dehors du site publié.

## Pages

- `public/index.html` : présentation et aperçu des domaines
- `public/a-propos.html` : parcours et formation
- `public/services.html` : domaines techniques
- `public/competences.html` : compétences, outils et langues
- `public/realisations.html` : projets de formation
- `public/contact.html` : coordonnées avec liens directs e-mail et téléphone

Les styles sont centralisés dans `public/assets/css/style.css`. Le script
`public/assets/js/main.js` gère le menu mobile, les animations d'apparition,
l'aperçu agrandi des photos et l'année du pied de page. La préférence système
de réduction des animations est respectée.

## Mettre à jour le contenu

Les informations du profil proviennent du CV et des précisions fournies pour
les mises à jour, notamment le niveau d’étude et le stage. La page Réalisations
présente les photos déposées dans `Nouveau dossier/`, copiées dans
`public/assets/img/projects/`, avec des descriptions basées sur les éléments
visibles. Aucun client ni résultat n'est nommé sans confirmation.

Les éléments qui demandent confirmation avant publication sont listés dans
`docs/CONTENUS-A-COMPLETER.md`.

Les coordonnées sont répétées dans les pieds de page des six pages : mettez-les
à jour également dans `public/contact.html` si elles changent. Le contact se
fait par liens `mailto:` et `tel:` ; aucun formulaire n'est présent.

## Référencement

Chaque page possède un titre et une description uniques ainsi que des métadonnées
Open Graph et Twitter. La page d'accueil contient aussi des données structurées
`Person`, limitées aux informations confirmées du CV.

Les URL canoniques, les URL Open Graph et l'image de partage absolues utilisent
l'adresse Netlify actuelle. `public/sitemap.xml` liste les six pages et est
référencé dans `public/robots.txt`. Mettre à jour ces URL si le site passe sur
un domaine personnalisé.

## Prévisualiser et publier

Pour une prévisualisation locale, ouvrez `public/index.html` dans un navigateur.
Avec Netlify Drop, déposez directement le dossier `public/`. Pour un déploiement
connecté à Git, `netlify.toml` configure `public/` comme dossier publié. Aucun
build n'est requis.

## Accessibilité

Le site comporte un lien d'accès direct au contenu, des textes alternatifs pour
les images et des états de focus visibles. Les animations respectent
`prefers-reduced-motion`. Les photos des réalisations s'ouvrent en grand au clic
et l'aperçu peut être fermé avec Échap.
