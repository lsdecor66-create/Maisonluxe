# MaisonLuxe 🏠

Boutique en ligne de décoration d'intérieur, meubles et électroménager.

## Lancer en local

```bash
npm install
npm run dev
```

Ouvrez http://localhost:5173 dans votre navigateur.

## Déployer sur Vercel

1. Créez un compte sur https://vercel.com
2. Importez ce dépôt GitHub
3. Vercel détecte automatiquement Vite — cliquez Deploy
4. Votre boutique est en ligne !

## Structure du projet

```
maisonluxe/
├── src/
│   ├── App.jsx       ← Votre boutique (produits, panier, etc.)
│   ├── main.jsx      ← Point d'entrée React
│   └── index.css     ← Styles globaux
├── index.html
├── package.json
└── vite.config.js
```

## Personnaliser vos produits

Ouvrez `src/App.jsx` et modifiez le tableau `PRODUCTS` en haut du fichier.
