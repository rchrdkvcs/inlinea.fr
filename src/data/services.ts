import type { SceneName } from "../lib/scenes";
import type { ThemeName } from "../lib/themes";

export interface FaqItem {
  question: string;
  answer: string;
}

export const serviceSlugs = [
  "creation-site-internet",
  "application-web-sur-mesure",
  "outils-sur-mesure",
  "refonte-site-internet",
  "design-produit",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export interface Service {
  slug: ServiceSlug;
  /** Short label for navigation, cards and the contact form. */
  name: string;
  /** Illustration on the home page, and its colours. */
  scene: SceneName;
  theme: ThemeName;
  cardTitle: string;
  cardText: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  h1Accent: string;
  intro: string;
  /** Reassurance bullets next to the form. */
  points: string[];
  /** Shown as "À partir de …" when set. */
  startingPrice?: string;
  problemsTitle: string;
  problems: { title: string; text: string }[];
  includedTitle: string;
  included: { title: string; text: string }[];
  faqs: FaqItem[];
}

export const services: Service[] = [
  {
    slug: "creation-site-internet",
    name: "Site internet",
    scene: "site",
    theme: "blue",
    cardTitle: "Un site qui donne envie de vous contacter.",
    cardText: "Site vitrine ou site de marque, dessiné pour votre activité, rapide sur mobile et préparé pour Google.",
    seoTitle: "Création de site internet à Rennes | Inlinea",
    seoDescription:
      "Création de site internet sur mesure à Rennes : design, développement et référencement réunis chez un seul interlocuteur. Parlez-nous de votre projet.",
    h1: "Création de site internet à Rennes.",
    h1Accent: "Pensé pour convaincre.",
    intro:
      "On conçoit et on développe un site à l’image de votre entreprise, qui explique clairement ce que vous faites et donne à vos visiteurs une bonne raison de vous écrire.",
    points: [
      "Un design créé pour vous, pas un modèle recoloré",
      "Des pages rapides, lisibles sur mobile",
      "Les bases du référencement posées dès le départ",
    ],
    problemsTitle: "Un site devrait vous aider à vendre. Pas juste exister.",
    problems: [
      {
        title: "On ne vous trouve pas",
        text: "Vos clients cherchent votre métier sur Google et tombent sur vos concurrents. Chaque service mérite une page claire, structurée autour de ce que les gens cherchent vraiment.",
      },
      {
        title: "On ne comprend pas ce que vous faites",
        text: "Un visiteur décide très vite de rester ou de partir. On travaille d’abord votre message : à qui vous vous adressez, ce que vous proposez, pourquoi vous.",
      },
      {
        title: "On ne vous contacte pas",
        text: "Un bon site mène quelque part. Appels à l’action, preuves, formulaire court : chaque page guide vers la prochaine étape.",
      },
    ],
    includedTitle: "Tout ce qu’il faut pour être en ligne, et le rester.",
    included: [
      { title: "Cadrage et structure", text: "Vos objectifs, vos clients, les pages utiles et leur contenu." },
      { title: "Design sur mesure", text: "Des maquettes à valider avant la première ligne de code." },
      { title: "Développement", text: "Un site léger, accessible et adapté à tous les écrans." },
      { title: "Référencement technique", text: "Titres, structure, données pour les moteurs, plan du site." },
      { title: "Mise en ligne", text: "Nom de domaine, hébergement et vérifications avant l’ouverture." },
      { title: "Prise en main", text: "On vous montre comment le site fonctionne et comment le faire vivre." },
    ],
    faqs: [
      {
        question: "Combien coûte un site internet ?",
        answer:
          "Cela dépend surtout du nombre de pages, des fonctionnalités et des contenus déjà prêts. Décrivez-nous votre besoin : vous recevrez un devis détaillé, poste par poste, avant tout engagement.",
      },
      {
        question: "Combien de temps faut-il ?",
        answer:
          "Le délai dépend du périmètre et du temps nécessaire pour réunir textes et photos. On fixe un calendrier avec vous dès le cadrage, étape par étape.",
      },
      {
        question: "Mon site sera-t-il premier sur Google ?",
        answer:
          "Personne ne peut honnêtement le garantir. On pose des bases solides : pages rapides, contenu structuré, balisage propre. La position dépend ensuite de la concurrence, de votre contenu et du temps.",
      },
      {
        question: "Est-ce que je pourrai modifier le site moi-même ?",
        answer:
          "Oui, si vous en avez besoin. On définit au cadrage ce que vous voulez gérer seul, puis on choisit la solution adaptée.",
      },
    ],
  },
  {
    slug: "application-web-sur-mesure",
    name: "Application web",
    scene: "app",
    theme: "light",
    cardTitle: "Une application taillée pour votre métier.",
    cardText:
      "Espace client, réservation, plateforme, premier produit à tester : on construit ce que les logiciels du marché ne font pas.",
    seoTitle: "Développement d’application web à Rennes | Inlinea",
    seoDescription:
      "Développement d’applications web sur mesure à Rennes : espace client, plateforme, MVP. Du cadrage à la mise en ligne avec un seul interlocuteur.",
    h1: "Développement d’application web sur mesure.",
    h1Accent: "De l’idée au produit.",
    intro:
      "Vous avez une idée de produit ou un besoin que les logiciels existants couvrent mal. On la cadre, on la dessine et on la développe avec vous, par étapes utilisables.",
    points: [
      "Un prototype à manipuler avant de développer",
      "Une première version centrée sur l’essentiel",
      "Une base technique claire, prête à évoluer",
    ],
    problemsTitle: "Quand le logiciel du marché ne suffit plus.",
    problems: [
      {
        title: "Vous payez pour 200 fonctions et en utilisez 5",
        text: "Les logiciels généralistes imposent leur logique. Une application sur mesure reprend la vôtre, et seulement ce qui vous sert.",
      },
      {
        title: "Votre idée est claire, pas la suite",
        text: "Par où commencer, quoi développer d’abord, quoi laisser de côté : le cadrage transforme une intuition en un périmètre réaliste.",
      },
      {
        title: "Vous craignez le projet sans fin",
        text: "On découpe en étapes courtes. Vous voyez le produit avancer, vous testez, et vous décidez de la suite en connaissance de cause.",
      },
    ],
    includedTitle: "Du premier schéma au produit en ligne.",
    included: [
      { title: "Cadrage produit", text: "Utilisateurs, parcours, priorités et périmètre de la première version." },
      { title: "Prototype", text: "Des écrans cliquables pour valider les parcours avant de coder." },
      { title: "Développement", text: "Interface, base de données, comptes, droits d’accès et paiement si besoin." },
      { title: "Connexions", text: "Des échanges avec vos outils existants quand ils proposent une API." },
      { title: "Tests", text: "Les parcours importants vérifiés avant chaque mise en ligne." },
      { title: "Évolutions", text: "Une base documentée pour ajouter la suite sans tout refaire." },
    ],
    faqs: [
      {
        question: "Combien coûte une application web ?",
        answer:
          "Le budget dépend du nombre de parcours, des profils d’utilisateurs et des connexions à d’autres outils. Le cadrage sert à isoler une première version utile, puis à la chiffrer précisément.",
      },
      {
        question: "Faut-il un cahier des charges ?",
        answer:
          "Non. Quelques phrases sur le problème à résoudre suffisent pour un premier échange. On rédige ensuite le périmètre ensemble.",
      },
      {
        question: "Application web ou application mobile ?",
        answer:
          "Une application web fonctionne dans le navigateur, sur ordinateur comme sur téléphone, sans passer par les stores. C’est souvent le bon point de départ. Si votre usage demande autre chose, on vous le dira.",
      },
      {
        question: "À qui appartient le code ?",
        answer:
          "À vous, une fois le projet réglé. Vous récupérez le code source et les accès, et restez libre de confier la suite à quelqu’un d’autre.",
      },
    ],
  },
  {
    slug: "outils-sur-mesure",
    name: "Outil métier & automatisation",
    scene: "tools",
    theme: "blue",
    cardTitle: "Moins de saisie. Moins d’oublis.",
    cardText: "On relie vos outils et on automatise ce que vous refaites chaque semaine à la main.",
    seoTitle: "Outil métier et automatisation sur mesure | Inlinea",
    seoDescription:
      "Automatisez vos tâches répétitives avec un outil métier sur mesure : Google Sheets, API, connexions entre logiciels. Studio indépendant à Rennes.",
    h1: "Outils métier et automatisation sur mesure.",
    h1Accent: "Votre temps vaut mieux.",
    intro:
      "Copier des lignes d’un tableau à l’autre, relancer à la main, recompter en fin de mois. On construit l’outil qui le fait pour vous, à partir de votre façon de travailler.",
    points: [
      "On part de vos outils actuels, pas d’une table rase",
      "Une solution que votre équipe comprend",
      "Un premier gain visible avant d’aller plus loin",
    ],
    problemsTitle: "Si vous le faites chaque semaine, ça s’automatise peut-être.",
    problems: [
      {
        title: "Le tableur est devenu une usine",
        text: "Des onglets partout, des formules que personne n’ose toucher. On garde ce qui marche et on remet le reste d’aplomb.",
      },
      {
        title: "La même information, saisie trois fois",
        text: "Devis, facturation, suivi : vos outils ne se parlent pas. Une connexion bien placée évite la double saisie et les erreurs qui vont avec.",
      },
      {
        title: "Tout repose sur une personne",
        text: "Quand elle s’absente, plus rien n’avance. Un outil clair rend le processus visible et utilisable par toute l’équipe.",
      },
    ],
    includedTitle: "Une solution simple, expliquée de bout en bout.",
    included: [
      { title: "Observation", text: "On regarde comment vous travaillez réellement, étape par étape." },
      {
        title: "Choix de la solution",
        text: "Script, tableur amélioré, connexion entre logiciels ou petit outil dédié.",
      },
      { title: "Développement", text: "Construction et tests sur vos cas réels, y compris les exceptions." },
      { title: "Alertes", text: "Vous êtes prévenu quand quelque chose demande votre attention." },
      { title: "Documentation", text: "Le fonctionnement est écrit, en français et sans jargon." },
      { title: "Prise en main", text: "On accompagne les personnes qui utiliseront l’outil au quotidien." },
    ],
    faqs: [
      {
        question: "Faut-il changer tous nos logiciels ?",
        answer:
          "Rarement. On commence par relier ou compléter ce que vous utilisez déjà. Remplacer un outil n’est utile que s’il bloque vraiment.",
      },
      {
        question: "Que peut-on automatiser ?",
        answer:
          "Les tâches régulières qui suivent des règles claires : relances, rapports, création de documents, synchronisation entre deux outils. Décrivez-nous la vôtre, on vous dira si cela vaut le coup.",
      },
      {
        question: "Et si notre façon de travailler change ?",
        answer:
          "L’outil est conçu pour rester compréhensible et modifiable. Les réglages courants restent accessibles, et les évolutions se font par petites étapes.",
      },
    ],
  },
  {
    slug: "refonte-site-internet",
    name: "Refonte de site",
    scene: "redesign",
    theme: "light",
    cardTitle: "Le même métier. Un site à la hauteur.",
    cardText: "Votre site date, rame ou ne rapporte rien ? On garde ce qui marche et on reprend le reste.",
    seoTitle: "Refonte de site internet à Rennes | Inlinea",
    seoDescription:
      "Refonte de site internet à Rennes : design actuel, pages plus rapides et référencement préservé grâce à une migration préparée. Parlons de votre site.",
    h1: "Refonte de site internet à Rennes.",
    h1Accent: "Repartez du bon pied.",
    intro:
      "Un site vieillissant fait douter avant même le premier contact. On analyse l’existant, on conserve ce qui a de la valeur et on reconstruit un site qui vous ressemble aujourd’hui.",
    points: [
      "Un état des lieux avant toute décision",
      "Vos adresses de pages redirigées vers les nouvelles",
      "Un design neuf, vos contenus utiles conservés",
    ],
    problemsTitle: "Les signes qu’il est temps de refaire votre site.",
    problems: [
      {
        title: "Vous hésitez à donner l’adresse",
        text: "Votre entreprise a évolué, votre site non. Il montre une version de vous qui n’existe plus.",
      },
      {
        title: "Il est lent ou illisible sur téléphone",
        text: "Une page qui tarde ou qu’il faut agrandir avec les doigts, et le visiteur repart. C’est aussi un mauvais signal pour Google.",
      },
      {
        title: "Plus personne ne sait le modifier",
        text: "Prestataire parti, extensions obsolètes, accès perdus. On remet les choses à plat et on vous rend les clés.",
      },
    ],
    includedTitle: "Une refonte sans perdre ce que vous avez construit.",
    included: [
      { title: "État des lieux", text: "Pages, contenus, vitesse, référencement : ce qu’on garde et ce qu’on change." },
      { title: "Nouvelle structure", text: "Un plan du site réorganisé autour de vos clients." },
      { title: "Nouveau design", text: "Des maquettes à valider avant le développement." },
      { title: "Développement", text: "Un site rapide, accessible, adapté à tous les écrans." },
      { title: "Migration", text: "Reprise des contenus et redirection des anciennes adresses." },
      { title: "Suivi au lancement", text: "Vérification des pages et des erreurs après la bascule." },
    ],
    faqs: [
      {
        question: "Vais-je perdre mon référencement ?",
        answer:
          "Une refonte peut faire bouger vos positions, surtout si elle est mal préparée. On recense les pages qui comptent, on redirige les anciennes adresses et on surveille les erreurs après la mise en ligne.",
      },
      {
        question: "Mon site reste-t-il en ligne pendant les travaux ?",
        answer: "Oui. Le nouveau site est construit à part. La bascule se fait une fois que vous l’avez validé.",
      },
      {
        question: "Faut-il tout refaire ?",
        answer: "Pas toujours. Si un travail ciblé suffit, on vous le dira après l’état des lieux.",
      },
    ],
  },
  {
    slug: "design-produit",
    name: "Design UX/UI",
    scene: "design",
    theme: "dark",
    cardTitle: "Du sens. Et du caractère.",
    cardText: "Identité, interfaces et prototypes : on clarifie votre produit et on lui donne une allure.",
    seoTitle: "Design UX/UI et identité visuelle à Rennes | Inlinea",
    seoDescription:
      "Design d’interface, UX et identité visuelle à Rennes. Des maquettes et prototypes clairs, réalistes à développer. Studio indépendant Inlinea.",
    h1: "Design UX/UI et identité visuelle.",
    h1Accent: "Clair, et mémorable.",
    intro:
      "Une interface réussie se comprend sans mode d’emploi et se reconnaît du premier coup d’œil. On travaille les deux, avec un prototype que vous pouvez montrer et tester.",
    points: [
      "Des maquettes réalistes à développer",
      "Un prototype à partager avec votre équipe",
      "Des choix expliqués, pas une affaire de goût",
    ],
    problemsTitle: "Le design commence là où vos utilisateurs hésitent.",
    problems: [
      {
        title: "Vos utilisateurs se perdent",
        text: "Trop d’options, trop d’étapes. On reprend les parcours pour que l’action importante soit aussi la plus évidente.",
      },
      {
        title: "Votre image ne suit pas",
        text: "Logo, couleurs, documents, site : rien ne va ensemble. On pose un langage visuel cohérent, simple à appliquer.",
      },
      {
        title: "Vos développeurs devinent",
        text: "Une maquette incomplète coûte cher au moment de coder. On conçoit aussi les états d’erreur, les écrans vides et le mobile.",
      },
    ],
    includedTitle: "De la première piste au fichier prêt à développer.",
    included: [
      { title: "Cadrage", text: "Vos utilisateurs, leurs tâches et les objectifs du produit." },
      { title: "Parcours", text: "Les écrans nécessaires et l’enchaînement le plus court." },
      { title: "Direction visuelle", text: "Typographie, couleurs, ton : une identité qui vous distingue." },
      { title: "Maquettes", text: "Les écrans clés, sur ordinateur et sur mobile." },
      { title: "Prototype", text: "Une version cliquable pour recueillir de vrais retours." },
      { title: "Passage au code", text: "Des composants documentés, ou le développement par nos soins." },
    ],
    faqs: [
      {
        question: "Travaillez-vous avec notre équipe de développement ?",
        answer:
          "Oui. On livre des maquettes complètes et on reste disponible pendant l’intégration. On peut aussi développer nous-mêmes.",
      },
      {
        question: "Peut-on commencer par un seul parcours ?",
        answer:
          "Oui, c’est souvent une bonne idée. Reprendre l’étape qui bloque le plus permet de juger le résultat avant d’aller plus loin.",
      },
      {
        question: "Faites-vous uniquement des logos ?",
        answer:
          "L’identité visuelle fait partie de nos projets, en général liée à un site ou à un produit. Si vous cherchez uniquement un logo, parlons-en : on vous dira si l’on est les bonnes personnes.",
      },
    ],
  },
];

export const getService = (slug: ServiceSlug) => services.find((service) => service.slug === slug)!;
export const serviceHref = (slug: ServiceSlug) => `/expertises/${slug}/`;
