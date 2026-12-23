# inlinea.fr

Site du studio Inlinea, construit avec Astro et déployé sur Azure Static Web Apps.

```sh
npm install
npm run dev
npm run build
```

## Où modifier quoi

| Élément | Fichier |
| --- | --- |
| E-mail, téléphone, profils, mentions légales | `src/config/site.ts` |
| Expertises, prix de départ (`startingPrice`), FAQ par service | `src/data/services.ts` |
| Réalisations | `src/content/projets/*.md` |

## Publier une réalisation

1. Renommer un des fichiers `projet-N.md` : le nom du fichier devient l'adresse de la page.
2. Remplir l'en-tête et les quatre parties du récit.
3. Placer le visuel à côté du fichier, puis ajouter `cover: ./visuel.png` et `coverAlt`.
4. Supprimer `draft: true`.

Les brouillons sont visibles avec `npm run dev` et dans les aperçus de pull request, jamais en production. Sans projet publié, la section, le menu et les pages « Réalisations » disparaissent.

## Variables de build

Toutes facultatives, à définir dans GitHub (Settings, Secrets and variables, Actions, Variables).

| Variable | Rôle |
| --- | --- |
| `PUBLIC_FORM_ENDPOINT` | Adresse qui reçoit le formulaire en JSON (Formspree ou équivalent). Sans elle, le formulaire prépare un e-mail. |
| `PUBLIC_GOOGLE_TAG_ID` | Balise Google (`AW-…` ou `G-…`). Active le bandeau de consentement. |
| `PUBLIC_GOOGLE_ADS_CONVERSION` | Conversion envoyée à chaque demande (`AW-…/libellé`). |
