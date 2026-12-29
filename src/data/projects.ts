import type { Localized } from "../i18n/types";

export type ProjectCategory = "front" | "fullstack";

export interface Project {
  id: string;
  name: string;
  year: string;
  category: ProjectCategory;
  /** Accent used by the card artwork. */
  accent: string;
  context: Localized;
  summary: Localized;
  /** Technical decisions shown in the "Under the hood" tab. */
  engine: Localized<string[]>;
  stack: string[];
  demo?: string;
  repo?: string;
  /** Optional screenshot placed in /public/projects. */
  image?: string;
  /** Description of the screenshot. */
  imageAlt?: Localized;
  /** CSS object-position for the image (default: "top"). */
  imagePosition?: "top" | "center";
}

export const projects: Project[] = [
  {
    id: "garden-of-foosa",
    name: "The Garden of Foosa",
    year: "2026",
    category: "fullstack",
    accent: "#34d399",
    image: "/projects/garden-of-foosa.webp",
    imageAlt: {
      fr: "Page d'accueil de The Garden of Foosa : une terrasse en bois entourée de verdure, avec un fauteuil suspendu",
      en: "The Garden of Foosa home page: a timber deck surrounded by greenery, with a hanging egg chair",
    },
    context: { fr: "Projet client · en cours", en: "Client project · in progress" },
    summary: {
      fr: "Site de réservation en ligne pour un gîte à Sydney, un projet client en cours : calendrier et devis automatique, paiement Stripe et PayPal, e-mails de confirmation et back-office du propriétaire.",
      en: "Online booking site for a guest house in Sydney, a client project in progress: calendar and automatic quote, Stripe and PayPal payments, confirmation emails and an owner back office.",
    },
    engine: {
      fr: [
        "Architecture découplée : front React sur Cloudflare Pages, API Node.js sur Render, PostgreSQL sur Neon",
        "Intégration de deux prestataires de paiement : Stripe et PayPal",
        "Qualité outillée : tests Vitest et Playwright, pipeline CI/CD sur GitHub Actions",
        "Tests menés par un agent IA et audit de sécurité",
        "Prévu : synchronisation avec le calendrier Airbnb, pour aligner les disponibilités et éviter les doubles réservations",
      ],
      en: [
        "Decoupled architecture: React front-end on Cloudflare Pages, Node.js API on Render, PostgreSQL on Neon",
        "Two payment providers integrated: Stripe and PayPal",
        "Quality built in: Vitest and Playwright tests, CI/CD pipeline on GitHub Actions",
        "Testing run by an AI agent, plus a security audit",
        "Planned: sync with the Airbnb calendar, to align availability and avoid double bookings",
      ],
    },
    stack: ["React", "TypeScript", "Node.js", "Neon", "Stripe", "PayPal", "Zod", "API Groq", "Vitest", "Playwright"],
  },
  {
    id: "tadara",
    name: "Tadara",
    year: "2026",
    category: "fullstack",
    accent: "#60a5fa",
    image: "/projects/tadara.webp",
    context: { fr: "Landing page · lettre offerte", en: "Landing page · free letter" },
    summary: {
      fr: "Site d'inscription à un abonnement de lettres pour enfants sur l'héritage de la civilisation arabo-musulmane. Je l'ai développé seul : chaque inscrit reçoit la première lettre par e-mail.",
      en: "Sign-up site for a kids' letter subscription about the heritage of Arab-Muslim civilisation. I built it on my own: each subscriber receives the first letter by email.",
    },
    engine: {
      fr: [
        "Landing React 19 et TypeScript, animée avec GSAP, Lenis et SplitType",
        "API Express : inscriptions validées avec Zod et enregistrées dans PostgreSQL via Prisma",
        "Lettre n°1 envoyée avec Brevo, et ajout à la liste d'actualités si le consentement est donné",
        "Lien de désinscription signé, et nouvel envoi automatique si l'e-mail n'est pas parti",
      ],
      en: [
        "React 19 and TypeScript landing, animated with GSAP, Lenis and SplitType",
        "Express API: sign-ups validated with Zod and stored in PostgreSQL through Prisma",
        "Letter n°1 sent with Brevo, and the address added to the news list when consent is given",
        "Signed unsubscribe link, and an automatic retry when the email fails to send",
      ],
    },
    stack: ["React", "TypeScript", "Express", "Prisma", "PostgreSQL", "Brevo"],
    demo: "https://tadara.funooni.fr",
  },
  {
    id: "kommit",
    name: "Kommit",
    year: "2026",
    category: "fullstack",
    accent: "#fb923c",
    image: "/projects/kommit.webp",
    imageAlt: {
      fr: "Page d'accueil de Kommit : « Prêt(e) pour ton daily standup ? », avec les boutons de connexion et de création de compte",
      en: "Kommit home page asking “Ready for your daily standup?” in French, with sign-in and sign-up buttons",
    },
    context: { fr: "Configuration Claude Code · projet d'équipe", en: "Claude Code setup · team project" },
    summary: {
      fr: "Application qui résume grâce à l'IA les points quotidiens d'une équipe, développée à plusieurs. Je mets en avant ici la façon dont j'encadre mon assistant IA.",
      en: "App that uses AI to summarise a team's daily check-ins, built with others. What I highlight here is how I guide my AI assistant.",
    },
    engine: {
      fr: [
        "Règles de comportement écrites, appliquées par Claude Code",
        "Skill start-ticket : passe le ticket en DOING sur le board Notion, crée la branche et rappelle le livrable",
        "Skills handoff et recap : passation de contexte entre sessions, confrontée à l'état Git réel",
      ],
      en: [
        "Written behaviour rules, applied by Claude Code",
        "start-ticket skill: moves the ticket to DOING on the Notion board, creates the branch and recalls the deliverable",
        "handoff and recap skills: context passed between sessions, checked against the real Git state",
      ],
    },
    stack: ["Claude Code", "Skills", "MCP", "Notion", "Git"],
    repo: "https://github.com/SniOpy/kommit-perso",
  },
  {
    id: "colourpig",
    name: "Colourpig",
    year: "2026",
    category: "front",
    accent: "#f472b6",
    image: "/projects/colourpig.webp",
    context: { fr: "E-commerce · Shopify Hydrogen", en: "E-commerce · Shopify Hydrogen" },
    summary: {
      fr: "Site e-commerce d'une marque australienne de coloration capillaire réutilisable. Prototype livré en une semaine, puis migré vers Shopify Hydrogen.",
      en: "E-commerce site for an Australian reusable hair-colour brand. Prototype delivered in one week, then migrated to Shopify Hydrogen.",
    },
    engine: {
      fr: [
        "Sélecteur de variantes interactif relié à une galerie d'images",
        "Animations au défilement et vidéo en parallaxe",
        "Composants organisés pour faire évoluer le site sans réécriture",
        "Migration vers Shopify Hydrogen : catalogue et commandes gérés dans Shopify",
      ],
      en: [
        "Interactive variant picker bound to an image gallery",
        "Scroll-driven animations and parallax video",
        "Components structured so the site can evolve without rewrites",
        "Migration to Shopify Hydrogen: catalogue and orders managed in Shopify",
      ],
    },
    stack: ["React", "TypeScript", "Shopify Hydrogen", "Vercel"],
    demo: "https://colourpig-preview.vercel.app/",
  },
  {
    id: "dabago",
    name: "DabaGo",
    year: "2026",
    category: "fullstack",
    accent: "#e9b949",
    image: "/projects/dabago.webp",
    imagePosition: "center",
    context: { fr: "Application de livraison · Maroc", en: "Delivery app · Morocco" },
    summary: {
      fr: "Application de livraison entre particuliers et commerçants : les livreurs reçoivent des missions, suivent le trajet sur une carte et encaissent à la livraison.",
      en: "Delivery app connecting individuals and merchants: couriers receive missions, follow the route on a map and collect payment on delivery.",
    },
    engine: {
      fr: [
        "Espace livreur : tableau de bord, missions pas à pas, historique et profil",
        "Carte Leaflet / OpenStreetMap avec les points de retrait et de livraison",
        "Calcul du montant à encaisser : produit, frais de livraison et frais de service",
        "API Express + TypeScript + PostgreSQL : JWT, validation des entrées, limitation de débit",
      ],
      en: [
        "Courier space: dashboard, step-by-step missions, history and profile",
        "Leaflet / OpenStreetMap map with pickup and drop-off points",
        "Amount-to-collect breakdown: product, delivery fee and service fee",
        "Express + TypeScript + PostgreSQL API: JWT, input validation, rate limiting",
      ],
    },
    stack: ["TypeScript", "Leaflet", "Express", "PostgreSQL", "JWT"],
    repo: "https://github.com/SniOpy/sifta-backend",
  },
  {
    id: "madapes",
    name: "Madapes Agency",
    year: "2026",
    category: "front",
    accent: "#a855f7",
    image: "/projects/madapes.webp",
    context: { fr: "Site vitrine · acquisition", en: "Showcase site · acquisition" },
    summary: {
      fr: "Site de mon agence : identité premium, landing pages orientées conversion et un « Lab » de démos interactives.",
      en: "My agency's website: premium identity, conversion-focused landing pages and a “Lab” of interactive demos.",
    },
    engine: {
      fr: [
        "Design tokens en variables CSS, réutilisés dans ce portfolio",
        "Démos interactives (Lab) et carrousels accessibles",
        "Bilingue FR / EN",
        "Tracking des conversions et campagnes Google Ads",
      ],
      en: [
        "Design tokens as CSS variables, reused in this portfolio",
        "Interactive demos (Lab) and accessible carousels",
        "Bilingual FR / EN",
        "Conversion tracking and Google Ads campaigns",
      ],
    },
    stack: ["HTML", "CSS", "JavaScript", "Google Ads", "GTM"],
    demo: "https://www.madapes-agency.com",
    repo: "https://github.com/SniOpy/madapes-v2",
  },
];

/** Earlier work, listed apart below the main grid (newest first). */
export const archivedProjects: Project[] = [
  {
    id: "ecotrend",
    name: "EcoTrend",
    year: "2025",
    category: "fullstack",
    accent: "#4ade80",
    image: "/projects/ecotrend.webp",
    context: { fr: "E-commerce full stack", en: "Full-stack e-commerce" },
    summary: {
      fr: "Boutique en ligne éco-responsable : catalogue filtrable, panier dynamique, fiches produits et authentification.",
      en: "Eco-friendly online store: filterable catalogue, dynamic cart, product pages and authentication.",
    },
    engine: {
      fr: [
        "Front React + Vite avec React Router et styled-components",
        "API REST Node.js / Express sécurisée par JWT",
        "Base PostgreSQL, mots de passe hashés avec bcrypt",
        "Front déployé sur Vercel, API et base sur Render",
      ],
      en: [
        "React + Vite front-end with React Router and styled-components",
        "Node.js / Express REST API secured with JWT",
        "PostgreSQL database, passwords hashed with bcrypt",
        "Front-end on Vercel, API and database on Render",
      ],
    },
    stack: ["React", "Express", "PostgreSQL", "JWT"],
    repo: "https://github.com/SniOpy/ecoTrend",
  },
  {
    id: "crazee-burger",
    name: "Crazee Burger",
    year: "2024",
    category: "front",
    accent: "#fb923c",
    image: "/projects/crazee-burger.webp",
    context: { fr: "Application de commande en ligne", en: "Online ordering app" },
    summary: {
      fr: "Application de commande en ligne avec un mode admin : chaque utilisateur gère son propre menu, synchronisé en temps réel.",
      en: "Online ordering app with an admin mode: each user manages their own menu, synced in real time.",
    },
    engine: {
      fr: [
        "Hooks personnalisés pour isoler la logique métier",
        "Design system avec styled-components",
        "Synchronisation temps réel avec Firebase Firestore",
        "Chaque merge validé en revue de code par un lead dev",
      ],
      en: [
        "Custom hooks to isolate business logic",
        "Design system with styled-components",
        "Real-time sync with Firebase Firestore",
        "Every merge approved in code review by a lead developer",
      ],
    },
    stack: ["React", "Vite", "styled-components", "Firebase"],
    demo: "https://crazee-burger-eta-nine.vercel.app",
    repo: "https://github.com/SniOpy/crazee-burger",
  },
  {
    id: "odog",
    name: "O'Dog Next Door",
    year: "2023",
    category: "fullstack",
    accent: "#38bdf8",
    image: "/projects/odog.webp",
    context: { fr: "Application web · équipe de 5", en: "Web app · team of 5" },
    summary: {
      fr: "Application de garde partagée d'animaux entre voisins : profils, recherche géolocalisée, réservations et messagerie.",
      en: "Shared pet-sitting app between neighbours: profiles, geolocated search, bookings and messaging.",
    },
    engine: {
      fr: [
        "État global avec Redux Toolkit, formulaires validés avec Yup",
        "Carte interactive avec React Leaflet",
        "API Express + PostgreSQL, sessions stockées dans Redis",
        "Scrum en équipe : sprints, daily, revues de code",
      ],
      en: [
        "Global state with Redux Toolkit, forms validated with Yup",
        "Interactive map with React Leaflet",
        "Express + PostgreSQL API, sessions stored in Redis",
        "Team Scrum: sprints, dailies, code reviews",
      ],
    },
    stack: ["React", "Redux Toolkit", "Leaflet", "Express", "PostgreSQL", "Redis"],
    repo: "https://github.com/SniOpy/Dog-Next-door-",
  },
];

export const stack = [
  "React",
  "TypeScript",
  "Vite",
  "Tailwind CSS",
  "Node.js",
  "Express",
  "Fastify",
  "PostgreSQL",
  "Shopify Hydrogen",
  "Playwright",
  "Git / GitHub",
  "Claude Code",
  "MCP",
  "Google Ads",
  "GA4 / GTM",
] as const;

/** Core stack, highlighted on project chips. Display order is the array above. */
export const CORE_STACK: Readonly<Record<string, number>> = {
  React: 3,
  TypeScript: 3,
  Express: 2,
  "Node.js": 2,
  PostgreSQL: 1,
  Vite: 1,
  "Tailwind CSS": 1,
  "Redux Toolkit": 1,
};
