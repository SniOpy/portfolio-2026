export const fr = {
  meta: {
    title: "Soufiane Ibnaïche — Développeur full stack React / TypeScript & IA agentique",
    description: "Soufiane Ibnaïche — Développeur full stack React / TypeScript & IA agentique",
  },
  nav: {
    projects: "Projets",
    agentic: "Agentique",
    lab: "Lab",
    product: "Mon plus",
    skills: "Compétences",
    contact: "Contact",
    source: "Code du site",
    switchTo: "English",
  },
  hero: {
    status: "Disponible · freelance ou CDI · remote / IDF / Tanger",
    role: "Développeur full stack React / TypeScript & IA agentique",
    pitch:
      "Je développe des applications web en React, TypeScript et Node.js avec un workflow agentique : Claude Code, configuré avec mes propres règles, skills et hooks, intervient du ticket à la pull request. L'IA accélère la livraison, je garde la main sur l'architecture et la qualité.",
    ctaProjects: "Voir mes projets",
    ctaCv: "Télécharger mon CV",
    photoAlt: "Portrait de Soufiane Ibnaïche",
    meta: ["Composants typés", "Animations accessibles", "Mobile-first", "Claude Code & MCP"],
  },
  stack: {
    eyebrow: "Stack",
  },
  projects: {
    eyebrow: "Projets",
    title: "Des projets en production, pas des tutos.",
    intro:
      "La stack principale (React, TypeScript, Node.js) ressort en violet. Ouvrez « Sous le capot » pour voir les choix techniques.",
    filters: { all: "Tous", front: "Front-end", fullstack: "Full stack" },
    tabs: { overview: "Aperçu", engine: "Sous le capot" },
    demo: "Démo",
    code: "Code",
    privateRepo: "Code privé",
    archive: "Anciens projets",
    screenshot: "Capture d'écran du projet",
    open: "Voir le projet",
    close: "Fermer",
  },
  agentic: {
    eyebrow: "Agentique",
    title: "Du ticket à la pull request, avec des agents.",
    flow: {
      label: "Étapes du workflow",
      steps: [
        { title: "Ticket Notion", detail: "" },
        { title: "start-ticket", detail: "branche" },
        { title: "Claude Code", detail: "+ mes règles" },
        { title: "Tests en CI", detail: "" },
        { title: "PR relue", detail: "" },
        { title: "Merge", detail: "" },
      ],
    },
    skill: {
      description: "Démarre un ticket Notion et prépare sa branche.",
      steps: [
        "Trouve le ticket sur le board. En cas de doute, demande.",
        "Passe son statut en DOING.",
        "Crée la branche <identifiant>-<slug> depuis dev, sinon main.",
        "Rappelle le livrable attendu.",
      ],
    },
    proof: {
      label: "Tadara en chiffres",
      stats: [
        { value: "12", label: "jours" },
        { value: "21", label: "pull requests" },
        { value: "3", label: "dépôts" },
      ],
    },
    conclusion: "Ce ne sont pas des prompts magiques : ce sont des règles écrites, des tests et une relecture humaine à chaque PR.",
    training: "Formation Claude Code en entreprise (ViDev)",
  },
  lab: {
    eyebrow: "Lab",
    title: "Trois démos pour juger mes animations React.",
    intro:
      "Aucune librairie d'animation : uniquement des hooks maison (FLIP, pointer events, scroll progress) qui respectent le réglage « réduire les animations ».",
    shade: {
      title: "Sélecteur de teintes",
      hint: "Inspiré du projet Colourpig : indicateur partagé animé en FLIP.",
      label: "Teinte",
    },
    reorder: {
      title: "Liste réordonnable",
      hint: "Glissez les cartes, ou utilisez ↑ ↓ au clavier.",
      moveUp: "Monter",
      moveDown: "Descendre",
      items: ["Analyser le besoin", "Maquetter", "Développer", "Tester", "Mettre en ligne"],
    },
    scroll: {
      title: "Animation pilotée par le scroll",
      hint: "La progression du scroll pilote chaque carte (useScrollProgress).",
      steps: ["Composant", "Hook", "Contexte", "Interface"],
    },
  },
  product: {
    eyebrow: "Mon plus",
    title: "Un développeur qui pense produit et conversion.",
    text: "Je gère des campagnes Google Ads pour plusieurs clients via mon agence, et j'ai approfondi le sujet en janvier 2026 avec une formation chez Digibusiness. Ça change ma façon de développer : je sais ce qui fait qu'une interface convertit, je mets en place le suivi des conversions (GA4, Google Tag Manager) et je mesure l'impact de ce que je livre.",
    caseText: "Un exemple parmi mes clients : une entreprise de prestation de services. Avec un budget de 2 000 € par mois, ses campagnes ont généré en six mois des demandes de devis allant jusqu'à 120 000 €.",
    agency: "Voir mon agence",
    result: {
      label: "Étude de cas · prestation de services",
      upTo: "Jusqu'à",
      of: "de demandes de devis pour ce client",
      stats: [
        { label: "Budget publicitaire", value: "2 000 € / mois" },
        { label: "Durée", value: "6 mois" },
      ],
    },
  },
  skills: {
    eyebrow: "Compétences",
    title: "Ce que je sais faire, et où je l'ai fait.",
    intro: "Des compétences tirées de mes projets en production et de mes clients, pas d'une liste de mots-clés.",
    hard: {
      label: "Hard skills",
      groups: [
        {
          title: "Front-end",
          items: ["React", "TypeScript", "Vite", "Tailwind CSS", "Shopify Hydrogen", "Intégration de maquettes", "Animations accessibles"],
        },
        {
          title: "Back-end",
          items: ["Node.js", "Express", "Fastify", "API REST", "PostgreSQL", "Prisma", "Zod", "JWT", "Architecture en couches"],
        },
        {
          title: "IA agentique",
          items: ["Claude Code", "Rules, skills, agents, hooks", "MCP", "Workflow du ticket à la PR", "Agents de test", "Tickets avec règles métier"],
        },
        {
          title: "Qualité et déploiement",
          items: ["Smoke tests manuels", "Smoke tests automatisés (Playwright)", "Git / GitHub", "Multi-dépôts", "Vercel", "Cloudflare Pages", "Render", "Notion"],
        },
        {
          title: "Marketing digital",
          items: ["Google Ads", "GA4 / GTM", "Suivi des conversions", "Landing pages orientées conversion"],
        },
      ],
    },
    soft: {
      label: "Soft skills",
      items: [
        { title: "Autonomie", proof: "J'ai développé seul tout le site Tadara, du front au back, en 12 jours." },
        { title: "Esprit entrepreneurial", proof: "J'ai fondé Madapes Agency en 2024 et je gère mes propres clients." },
        { title: "Relation client et pédagogie", proof: "J'accompagne des clients qui ne sont pas du métier et je traduis leur besoin en solution technique." },
        { title: "Sens du résultat", proof: "Je pense conversions et retour sur investissement, pas seulement code." },
        { title: "Force de proposition", proof: "Pour Colourpig, j'ai proposé un prototype React puis une intégration Shopify Hydrogen." },
        { title: "Rigueur et organisation", proof: "Je travaille par tickets, avec un workflow structuré et des conventions écrites." },
        { title: "Transparence", proof: "Les comptes et abonnements sont au nom du client, pour qu'il reste autonome." },
        { title: "Apprentissage continu", proof: "Formations O'Clock, ViDev (React, Claude Code en entreprise) et Digibusiness (Google Ads)." },
      ],
    },
    languages: {
      label: "Langues",
      items: ["Français : natif", "Anglais : B1 vers B2"],
    },
  },
  contact: {
    eyebrow: "Contact",
    title: "Un projet React / Node ou IA agentique ? Parlons-en.",
    text: "Disponible en freelance ou en CDI : télétravail, hybride en Île-de-France ou Tanger.",
    linkedin: "Écrire sur LinkedIn",
    email: "M'envoyer un e-mail",
  },
  footer: {
    built: "Construit avec React, TypeScript, Vite et Tailwind — sans librairie d'animation.",
  },
};

export type Dict = typeof fr;
