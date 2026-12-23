# inlinea.fr

Site du studio Inlinea, construit avec Astro et déployé sur Azure Static Web Apps.

```sh
npm install
npm run dev
npm run build    # vérifie les types, puis construit le site dans dist/
npm run format   # met le code en forme
```

## Où modifier quoi

| Élément                                                       | Fichier                |
| ------------------------------------------------------------- | ---------------------- |
| E-mail, téléphone, profils, mentions légales                  | `src/config/site.ts`   |
| Expertises, prix de départ (`startingPrice`), FAQ par service | `src/data/services.ts` |
| Réalisations                                                  | `src/content/projets/` |

## Illustrations

Tout ce qui bouge passe par `src/lib/motion.ts` : une animation s'arrête hors de l'écran, en pause et pour les visiteurs qui préfèrent moins de mouvement.

| Rôle                                                     | Fichier                                 |
| -------------------------------------------------------- | --------------------------------------- |
| Moteur des blocs, contexte WebGL partagé                 | `src/lib/blocks.ts`, `src/lib/webgl.ts` |
| Illustrations des expertises, carte, projets sans visuel | `src/lib/scenes.ts`                     |
| Allée de blocs en haut des pages                         | `src/lib/avenue.ts`                     |
| Page qui se construit dans « Notre approche »            | `src/lib/page-blocks.ts`                |
| Mot « inlinea » du pied de page                          | `src/lib/wordmark.ts`                   |

Les couleurs viennent de `src/styles/global.css`.

## Hébergement

`public/staticwebapp.config.json` règle les redirections, le cache et la page 404. Garder `"trailingSlash": "auto"` : avec `always`, Azure ajoute aussi une barre oblique aux fichiers et les scripts ne se chargent plus.

## Publier une réalisation

1. Créer un dossier dans `src/content/projets/` : son nom devient l'adresse de la page. Y copier `_modele.md` sous le nom `index.md`.
2. Remplir l'en-tête et les quatre parties du récit.
3. Placer les captures dans le dossier (format 16:10, 2400 px de large pour le visuel principal, 1440 px dans le récit), puis ajouter `cover: ./accueil.webp` et `coverAlt`.
4. Supprimer `draft: true`.

Les brouillons sont visibles avec `npm run dev` et dans les aperçus de pull request, jamais en production. Sans projet publié, la section, le menu et les pages « Réalisations » disparaissent.

## Variables de build

Toutes facultatives, à définir dans GitHub (Settings, Secrets and variables, Actions, Variables).

| Variable                       | Rôle                                                                                                                             |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_FORM_ENDPOINT`         | Adresse qui reçoit le formulaire en JSON (Formspree ou équivalent). Sans elle, le formulaire prépare un e-mail.                  |
| `PUBLIC_GOOGLE_TAG_ID`         | Balise Google (`AW-…` ou `G-…`). Active le bandeau de consentement.                                                              |
| `PUBLIC_GOOGLE_ADS_CONVERSION` | Conversion (`AW-…/libellé`), envoyée quand une demande part par `PUBLIC_FORM_ENDPOINT` et que le visiteur a accepté les cookies. |
