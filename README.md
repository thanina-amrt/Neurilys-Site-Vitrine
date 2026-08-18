# Neurilys — Site vitrine

Site vitrine de Neurilys, construit avec **Next.js 16 (App Router)**,
**TypeScript**, **Tailwind CSS v4** et **Framer Motion**.

## Arborescence

```
neurilys-website/
├── app/
│   ├── layout.tsx        # Layout racine, polices (Space Grotesk, Inter, IBM Plex Mono), métadonnées SEO
│   ├── page.tsx           # Assemble les sections dans l'ordre voulu par le CEO
│   └── globals.css        # Design tokens (couleurs, thème Tailwind v4)
├── components/
│   ├── Header.tsx          # Nav sticky + menu mobile
│   ├── Hero.tsx             # Section d'accueil (promesse + visuel signature)
│   ├── NeuralEye.tsx        # Composant signature : œil animé au motif neuronal (SVG + Framer Motion)
│   ├── About.tsx            # "Qui sommes-nous" — histoire des fondateurs (AVANT le produit)
│   ├── Expertise.tsx         # Crédibilité clinique (parcours Dr Terranti, AP-HP…)
│   ├── Approach.tsx          # "Notre technologie" — DM + IA (introduit APRÈS la crédibilité)
│   ├── Vision.tsx             # Vision Algérie / Afrique
│   ├── Contact.tsx             # Formulaire + coordonnées réelles
│   └── Footer.tsx
└── public/
    └── logo.svg            # Votre logo (à mettre à jour si vous ajoutez le motif neuronal)
```

L'ordre des sections dans `app/page.tsx` suit exactement la consigne du
CEO : on met en avant les **compétences et la crédibilité** de l'équipe
(`About`, `Expertise`) avant de parler du **produit** (`Approach`).

## Palette de couleurs

Définie dans `app/globals.css`, réutilisable partout via des classes
Tailwind (`bg-blue`, `text-mint`, `bg-navy`, `text-grey`, `bg-ink`,
`bg-paper`…) :

| Nom     | Hex       | Usage                                   |
|---------|-----------|------------------------------------------|
| blue    | `#1B6FC9` | Accent principal, CTA, liens             |
| mint    | `#6BF2C4` | Accent IA / signal, hover, motif neuronal|
| navy    | `#123A66` | Fond de section sombre, titres           |
| grey    | `#9AA5B1` | Texte discret, bordures                  |
| ink     | `#081524` | Fond très sombre (hero, tech)            |
| paper   | `#F7F9FB` | Fond clair                               |

## Installer et lancer le projet

### 1. Prérequis

- **Node.js 20 ou plus récent** — vérifiez avec `node -v`. Si besoin,
  installez-le via [nodejs.org](https://nodejs.org) ou `nvm`.
- **VS Code** (ou l'éditeur de votre choix).

### 2. Extensions VS Code recommandées (facultatif mais utile)

- **Tailwind CSS IntelliSense** (`bradlc.vscode-tailwindcss`) — autocomplétion des classes.
- **ESLint** (`dbaeumer.vscode-eslint`) — lint en direct.
- **Prettier** (`esbenp.prettier-vscode`) — formatage (facultatif).

### 3. Installation

```bash
cd neurilys-website
npm install
```

### 4. Lancer en développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

> Les polices Google Fonts (Space Grotesk, Inter, IBM Plex Mono) sont
> chargées automatiquement par `next/font` au premier lancement — une
> connexion internet est nécessaire la première fois.

### 5. Build de production

```bash
npm run build
npm start
```

Le projet est configuré en export statique (`next.config.js` →
`output: "export"`), ce qui génère un dossier `out/` déployable
n'importe où (Vercel, Netlify, un simple hébergement statique, etc.)

## À personnaliser avant mise en ligne

- **Formulaire de contact** (`components/Contact.tsx`) : c'est un
  gabarit visuel, il n'envoie encore rien. Branchez-le sur un service
  comme [Resend](https://resend.com), [Formspree](https://formspree.io)
  ou votre propre API.
- **Logo** : `public/logo.svg` contient votre logo actuel. Vous pouvez
  y intégrer le motif neuronal dont on a discuté, en cohérence avec le
  composant `NeuralEye.tsx`.
- **Métadonnées SEO / Open Graph** : à compléter dans `app/layout.tsx`
  (image de partage, favicon dédié, `metadataBase`, etc.).
- **Nom de domaine + déploiement** : le plus simple est
  [Vercel](https://vercel.com) (créé par les développeurs de Next.js,
  gratuit pour un site vitrine, déploiement en un clic depuis GitHub).
