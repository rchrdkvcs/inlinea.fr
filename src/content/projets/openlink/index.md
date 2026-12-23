---
title: "Des liens courts qui restent à vous."
client: "Openlink"
sector: "Produit maison, open source"
service: outils-sur-mesure
year: 2026
summary: "Un outil pour créer, diriger et mesurer des liens courts et des QR codes. En ligne, ou installé sur votre propre serveur."
cover: ./accueil.webp
coverAlt: "Page d’accueil d’Openlink, avec le titre « Short links you own »"
url: https://opnlnk.app
stack: ["Laravel", "Inertia", "Vue 3", "TypeScript", "PostgreSQL", "Redis"]
order: 2
---

## Le contexte

Openlink est notre propre produit. On l’a conçu, développé et publié en open source, sous licence MIT : tout le monde peut lire le code, l’utiliser et le modifier.

## Le défi

Un lien court finit sur une affiche, un emballage ou une carte de visite. Une fois imprimé, on ne peut plus le changer. Mieux vaut donc garder la main sur le domaine, sur les données et sur l’endroit où mène le lien.

## Ce qu’on a fait

**Un lien se pilote après coup.** On peut changer sa destination, le programmer, le protéger par un mot de passe ou limiter le nombre de visites. L’historique permet de revenir à une version précédente.

**Le QR code fait partie du même outil.** On le dessine, on vérifie qu’il se lit bien, puis on l’exporte en PNG ou en SVG pour l’impression.

**Chacun travaille dans son espace.** Les équipes ont leurs domaines, leurs dossiers et leurs rôles. Une API et des webhooks relient Openlink aux autres logiciels.

![Les fonctions d’Openlink : règles d’accès, domaines, équipes, surveillance des destinations, API et pages de liens](./fonctions.webp)

Les statistiques comptent les visites, les scans et les conversions, sans créer de profil des visiteurs.

## Ce que ça permet

La même application s’utilise de deux façons : en ligne, sans rien installer, ou sur son propre serveur avec Docker. Un export CSV suffit pour repartir avec ses liens.
