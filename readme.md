# Portfolio — Kevin Bruet

Portfolio personnel bilingue (FR/EN), en HTML, CSS et JavaScript, sans framework.
Il présente mon parcours, mes compétences et mes projets de cybersécurité et de développement.

**Site en ligne :** https://portfolio-6wak.onrender.com

## Fonctionnalités
- Contenu piloté par les données : tous les textes FR/EN vivent dans `js/data.js`, `js/script.js` génère les pages.
- Thème sombre par défaut avec bascule clair/sombre mémorisée, et choix de langue mémorisé.
- Accessible au clavier : menu, cartes et formulaire utilisables sans souris, mouvement réduit respecté.
- Formulaire de contact via Formspree avec champ anti-spam.

## Structure
```
Portfolio/
├── index.html, profil.html, skills.html, projects.html, contact.html
├── css/style.css      # design system (variables CSS, thèmes, responsive)
├── js/data.js         # contenu FR/EN (profil, compétences, projets)
├── js/script.js       # rendu, thème, langue, menu, formulaire
└── assets/            # images et CV (PDF)
```

## Lancer en local
```bash
git clone https://github.com/Kevinepitech-oss/Portfolio.git
cd Portfolio
python3 -m http.server 8000   # puis ouvrir http://localhost:8000
```

## Personnaliser
- Textes, projets, compétences : `js/data.js` (sections `fr` et `en`).
- Couleurs et thèmes : variables en haut de `css/style.css`.
- CV : remplacer `assets/CVBRUET.pdf`.

## Déploiement
Site statique hébergé sur Render, redéployé à chaque push sur `main`.

## Licence
MIT.