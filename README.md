# VIDE MAISON SOUGMAHOUSE : site vitrine (React + Vite)

## Commandes
- `npm install` : installe les dépendances
- `npm run dev` : serveur de développement
- `npm run build` : build de production (dossier `dist/`)

## Structure
- `src/sections/` : Hero, About, Services, VideoSection, Gallery, Contact
- `src/components/` : Navbar, Footer, Logo, Button, SectionTitle, WhatsAppButton, VideoPlayer, Scene, MobileBar
- `src/data/` : `site.js` (coordonnées), `services.js` (services confirmés), `gallery.js`
- `src/styles/` : `global.css`, `animations.css` (+ un fichier CSS par composant)
- `public/` : `favicon.svg`, `logo.svg` (fond clair), `logo-light.svg` (fond sombre)

## Photos
Les visuels actuels sont des illustrations (non contractuelles). Pour de vraies photos :
placez-les dans `public/gallery/` puis ajoutez `src: '/gallery/nom.jpg'` dans `src/data/gallery.js`.

## Formulaire (Formspree) : À ACTIVER
1. Créez un formulaire sur formspree.io (destinataire : sougmahouse@hotmail.com).
2. Copiez l'identifiant (fin de `https://formspree.io/f/XXXXXXXX`).
3. En local : copiez `.env.example` en `.env`, renseignez `VITE_FORMSPREE_ID`.
4. Sur Netlify : Site configuration > Environment variables > `VITE_FORMSPREE_ID`, puis redéployez.
Tant que l'identifiant est vide, le formulaire valide les champs puis invite à utiliser WhatsApp ou le téléphone.

## Netlify
`netlify.toml` fournit la commande (`npm run build`) et le dossier (`dist`). Après mise en ligne, ajoutez `og:url` et `og:image` dans `index.html`.
