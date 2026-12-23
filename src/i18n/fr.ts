import type { Dictionary } from './types';
import { applyTypography } from './typography';

// Tous les textes français du site. La structure est identique à en.ts.
// Écrire avec des espaces normales : les espaces insécables sont ajoutées automatiquement.

const LETMELENS_URL = 'https://www.letmelens.com/satea-almallouhi';
const LETMELENS_REPO = 'https://github.com/SateaMall/Photographic-Portfolio-Manager';
const ML_DRIVE_URL = 'https://drive.google.com/drive/folders/17DcHbUSssG3ZmoPG9PckYUmQe_I69vxq?usp=sharing';

const fr: Dictionary = {
  meta: {
    title: 'Mohamad Satea ALMALLOUHI, ingénieur logiciel à Montpellier',
    description:
      'Ingénieur logiciel à Montpellier : applications web full-stack en Java/Spring Boot, React et Python, applications LLM et RAG. Projets, parcours et CV.',
    ogLocale: 'fr_FR',
    ogImageAlt: 'Mohamad Satea ALMALLOUHI, ingénieur logiciel à Montpellier',
  },

  ui: {
    skipLink: 'Aller au contenu',
    navLabel: 'Navigation principale',
    otherLanguage: { short: 'EN', label: 'English version', href: '/en/' },
    currentLanguage: 'FR',
    languageSwitchLabel: 'Langue',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    figuresLabel: 'Chiffres clés',
    stackLabel: 'Technologies',
    linksLabel: 'Liens',
    placeholder: 'Capture à venir',
    footer: 'Mohamad Satea ALMALLOUHI',
  },

  nav: {
    projects: 'Projets',
    background: 'Parcours',
    skills: 'Compétences',
    contact: 'Contact',
  },

  hero: {
    name: 'Mohamad Satea ALMALLOUHI',
    title: 'Ingénieur logiciel, Montpellier',
    summary:
      "Je conçois des applications web full-stack en Java/Spring Boot, React et Python, et je me tourne vers l'IA : applications LLM, RAG et les chaînes de données qui les alimentent.",
    availability: ['Permis B', 'Mobile partout en France, déplacements possibles'],
    lookingFor: "Ouvert aux postes d'ingénieur logiciel partout en France, en priorité dans l'IA.",
    ctaLetMeLens: { label: 'Voir LetMeLens', href: LETMELENS_URL },
    cvFr: { label: 'CV (FR)', href: '/cv/CV_ALMALLOUHI_FR.pdf' },
    cvEn: { label: 'CV (EN)', href: '/cv/CV_ALMALLOUHI_EN.pdf' },
  },

  projects: {
    heading: 'Projets',
    items: [
      {
        id: 'letmelens',
        title: 'LetMeLens',
        period: 'Depuis décembre 2025',
        context: 'Projet personnel en production',
        description:
          "Plateforme SaaS de portfolios photo, en production, que j'ai conçue, développée et que j'exploite seul. Comptes et profils, albums, portfolios personnalisables, statistiques. Authentification OAuth2 / OpenID Connect avec Spring Security en plus de la connexion par e-mail, chaîne de traitement d'images (import, compression, métadonnées, plusieurs versions de chaque photo pour un affichage rapide), base de données et index conçus par mes soins, déploiement Docker Compose derrière Nginx, intégration continue avec Jenkins.",
        figures: [],
        stack: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'React', 'TypeScript', 'PostgreSQL', 'Docker', 'Nginx', 'Jenkins'],
        links: [
          { label: 'Voir le site', href: LETMELENS_URL },
          { label: 'Code source', href: LETMELENS_REPO },
        ],
        media: {
          kind: 'image',
          src: '/images/letmelens-portfolio.png',
          alt: 'Page portfolio de Mohamad Satea ALMALLOUHI sur LetMeLens',
        },
      },
      {
        id: 'assistant',
        title: 'Assistant IA de LetMeLens',
        subtitle: 'Chatbot RAG auto-hébergé',
        period: 'Novembre 2026',
        description:
          "Un chatbot RAG qui répond aux questions des visiteurs sur LetMeLens et sur son créateur. J'ai rédigé la base de connaissances en Markdown et développé un service Python FastAPI avec LangChain : embeddings Qwen3-Embedding stockés dans PostgreSQL/pgvector, réponses générées par un modèle Qwen 2B via Ollama, sur un serveur sans GPU et sans fournisseur d'IA externe. Un job d'indexation séparé ne recalcule que les documents modifiés, et l'API lit les vecteurs avec un compte en lecture seule. Les réponses s'affichent en streaming dans un widget React/TypeScript.",
        figures: [
          "179 questions d'évaluation : 99 % de réussite à k=6, 85 % à k=1",
          'Évaluation relancée par Jenkins avant chaque mise en production, bloquée sous 90 %',
          'Recherche vectorielle en 0,2 s environ',
          '4 services Docker Compose derrière Nginx, avec limitation de débit',
          'Aucune question stockée (RGPD)',
        ],
        stack: ['Python', 'FastAPI', 'LangChain', 'Ollama', 'Qwen', 'pgvector', 'PostgreSQL', 'React', 'TypeScript', 'Docker', 'Nginx'],
        links: [
          // Le widget s'ouvre avec le bouton de message sur la page LetMeLens.
          { label: 'Essayer sur LetMeLens', href: LETMELENS_URL },
          { label: 'Code source', href: LETMELENS_REPO },
        ],
        opensChat: true,
        media: {
          kind: 'image',
          src: '/images/letmelens-assistant.png',
          alt: "Widget de l'assistant IA sur LetMeLens",
        },
      },
      {
        id: 'observatoire',
        title: 'Observatoire statistique des fake news',
        period: '2024',
        context: 'LIRMM, CNRS',
        description:
          "Un outil web d'analyse statistique des fake news, conçu au LIRMM (CNRS) pour valoriser les données de recherche d'une doctorante, puis déployé par l'institut allemand GESIS. J'ai extrait 74 000 vérifications de faits du graphe de connaissances ClaimsKG en SPARQL (client paginé, cache Redis), filtré les données incomplètes issues du web scraping selon l'usage de chaque graphique, et développé les API REST en Flask qui alimentent les graphiques interactifs, l'export CSV et une recherche avancée.",
        figures: ['74 000 vérifications de faits', '15 sources', 'Collaboration franco-allemande'],
        stack: ['Python', 'Flask', 'SPARQL', 'Redis', 'Pandas', 'Angular'],
        links: [
          { label: 'Outil en ligne', href: 'https://data.gesis.org/claimskg/statistical_observatory/' },
          { label: 'Code source', href: 'https://github.com/SateaMall/ClaimsKG-Statistical-Repository' },
        ],
        media: {
          kind: 'image',
          src: '/images/observatoire.png',
          alt: "Graphiques de l'Observatoire statistique des fake news",
        },
      },
      {
        id: 'detection-fake-news',
        title: 'Détection de fake news par machine learning',
        period: '2024',
        context: 'Master 1, projet à trois',
        description:
          "Un banc d'essai pour classer des articles de presse (jeu de données CLEF 2022 CheckThat!) en vrai, faux, mixte ou autre. Pipelines scikit-learn comparant 7 classifieurs, le sac de mots et TF-IDF en n-grammes, avec et sans réduction de dimension (SVD), et les 31 combinaisons de prétraitement NLTK, sur 3 tâches de classification. Résultat principal : le choix du modèle pèse bien plus que le prétraitement (environ 15 points contre 2).",
        figures: [
          "77,9 % d'exactitude en vrai contre faux (SVM sur TF-IDF), contre 63 % pour la classe majoritaire",
        ],
        stack: ['Python', 'scikit-learn', 'NLTK', 'Pandas', 'Google Colab'],
        links: [{ label: 'Notebooks et résultats (Google Drive)', href: ML_DRIVE_URL }],
        media: {
          kind: 'chart',
          caption: "Résultats du banc d'essai sur le jeu de données CLEF 2022 CheckThat!",
          groups: [
            {
              title: 'Exactitude en vrai contre faux',
              scale: 100,
              bars: [
                { label: 'SVM sur TF-IDF', value: 77.9, display: '77,9 %' },
                { label: 'Classe majoritaire', value: 63, display: '63 %' },
              ],
            },
            {
              title: "Écart de score selon ce que l'on change",
              scale: 15,
              bars: [
                { label: 'Le modèle', value: 15, display: 'environ 15 points' },
                { label: 'Le prétraitement', value: 2, display: 'environ 2 points' },
              ],
            },
          ],
        },
      },
    ],

    otherHeading: 'Autres projets',
    others: [
      {
        title: 'Assistant IA de ce portfolio',
        context: 'Projet personnel, décembre 2026',
        description:
          "Chatbot RAG qui répond ici aux questions sur mon parcours : un agent Microsoft Foundry (GPT-6 Luna, File Search), appelé par une fonction Azure en Python. Réponses en streaming, identité managée à la place d'une clé d'API, limites de débit.",
        links: [{ label: 'Code source', href: 'https://github.com/SateaMall/SateaMall.github.io/tree/main/portfolio-chat-function' }],
      },
      {
        title: 'Entrepôt de données Apple Store',
        context: 'Master 1, projet à quatre',
        description:
          'Modélisation en étoile de deux data marts (ventes, stocks) et requêtes analytiques en SQL Oracle (ROLLUP, CUBE).',
        links: [{ label: 'Code source', href: 'https://github.com/SateaMall/Apple-Data-WareHouse' }],
      },
      {
        title: 'Hôtellerie',
        context: 'Master 1',
        description:
          'Architecture distribuée : services de réservation REST en Java Spring, interrogés par une agence de voyage qui compare les prix.',
        links: [{ label: 'Code source', href: 'https://github.com/SateaMall/RestHotelService' }],
      },
      {
        title: 'Hairbrb',
        context: 'Master 1, en binôme',
        description:
          "Site de réservation de logements inspiré d'Airbnb, avec calendrier de disponibilités (Angular, Node.js, MongoDB).",
        links: [{ label: 'Code source', href: 'https://github.com/SateaMall/Hairbrb' }],
      },
      {
        title: 'Inteco',
        context: 'Master 1, en binôme',
        description: 'Application Android de mise en relation entre candidats et recruteurs (Java, Firebase).',
        links: [
          { label: 'Code source', href: 'https://github.com/tony-nguyen1/Inteco' },
          { label: 'Démo vidéo', href: 'https://youtu.be/t7TYONoK8DU' },
        ],
      },
      {
        title: 'Cabinet vétérinaire réparti',
        context: 'Master 1',
        description: 'Application client-serveur en Java RMI.',
        links: [{ label: 'Code source', href: 'https://github.com/SateaMall/RMIVeterinaire' }],
      },
    ],
  },

  background: {
    heading: 'Parcours',
    experienceHeading: 'Expériences',
    experiences: [
      {
        role: 'Ingénieur logiciel full-stack',
        org: 'LetMeLens (projet indépendant)',
        place: 'Montpellier',
        period: 'Depuis décembre 2025',
        stack: [
          'Java',
          'Spring Boot',
          'Spring Security',
          'Hibernate',
          'OAuth2 / OpenID Connect',
          'React',
          'TypeScript',
          'PostgreSQL',
          'Python',
          'FastAPI',
          'LangChain',
          'Ollama',
          'RAG',
          'pgvector',
          'Docker Compose',
          'Nginx',
          'Jenkins',
          'CI/CD',
        ],
        see: {
          text: 'Voir les projets :',
          links: [
            { label: 'LetMeLens', href: '#letmelens' },
            { label: 'Assistant IA de LetMeLens', href: '#assistant' },
          ],
        },
      },
      {
        role: 'Ingénieur logiciel',
        org: 'Ivalua',
        place: 'Montpellier',
        period: 'Septembre 2024 à août 2025',
        description:
          "Progiciel SaaS de gestion des achats (Source-to-Pay). Développement, tests et mise en production des évolutions pour deux grands comptes ; investigation d'incidents des logs au code puis à la base de données, avec débogage SQL ; pilotage d'une montée de version majeure pour un grand compte, trois mois du freeze au Go Live, puis hypercare.",
        stack: [
          'C#',
          '.NET',
          'Angular',
          'SQL Server',
          'SaaS',
          'Source-to-Pay',
          'Débogage SQL',
          'Mise en production',
          'Montée de version',
        ],
      },
      {
        role: 'Développeur full-stack en recherche',
        org: 'LIRMM (CNRS)',
        place: 'Montpellier',
        period: '2024 (6 mois)',
        stack: ['Python', 'Flask', 'API REST', 'SPARQL', 'Graphe de connaissances', 'Redis', 'Pandas', 'Angular'],
        see: {
          text: 'Voir le projet :',
          links: [{ label: 'Observatoire statistique des fake news', href: '#observatoire' }],
        },
      },
    ],
    educationHeading: 'Formation',
    education: [
      {
        title: 'Licence et Master Informatique, parcours Génie logiciel, option Data & IA',
        place: 'Faculté des sciences de Montpellier',
        period: '2020 à 2025',
      },
      {
        title: 'Formation Microsoft AI-103, applications et agents IA sur Azure',
        period: 'En cours',
      },
      {
        title: 'Certification Codebashing : développement sécurisé et gestion des vulnérabilités',
        period: '2025',
      },
      {
        title: "Diplôme d'études en langue française, avec bourse de mérite",
        place: 'Université Sorbonne Nouvelle, Paris',
        period: '2019 à 2020',
      },
    ],
  },

  skills: {
    heading: 'Compétences',
    groups: [
      { name: 'Langages', items: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'C#'] },
      { name: 'Back-end', items: ['Spring Boot', 'Spring Security', 'Hibernate', 'FastAPI', 'Flask', '.NET'] },
      { name: 'Front-end', items: ['React', 'Angular'] },
      {
        name: 'IA et données',
        items: ['LangChain', 'Ollama', 'RAG', 'pgvector', 'scikit-learn', 'NLTK', 'Pandas', 'SPARQL'],
      },
      {
        name: 'Bases de données',
        items: ['PostgreSQL', 'SQL Server', 'Oracle', 'Redis', 'MongoDB', 'MySQL'],
      },
      { name: 'DevOps', items: ['Docker', 'Docker Compose', 'Nginx', 'Jenkins', 'CI/CD', 'Git', 'Linux'] },
      { name: 'Langues', items: ['Français C2', 'Anglais C1', 'Arabe, langue maternelle'] },
    ],
    learningHeading: 'Ce que je veux approfondir',
    learning: [
      'Applications LLM et agents IA (LangChain, Azure AI)',
      'RAG, embeddings et recherche vectorielle',
      'Back-ends Python, développement full-stack et chaînes de données',
      'Cloud et conteneurs (Docker, Kubernetes)',
    ],
  },

  engagements: {
    heading: "Engagements et centres d'intérêt",
    items: [
      {
        title: 'Le Vieux Biclou, Montpellier',
        period: 'Depuis 2025',
        text: 'Réparation et recyclage de vélos, événements.',
      },
      {
        title: 'WWOOF',
        period: '2022 et 2026',
        text: 'Maraîchage et transformation de légumes en ferme biologique.',
      },
      {
        title: 'Photographie',
        period: '',
        text: 'Premier prix régional du concours photo du CROUS, expositions à la Mairie de Montpellier et à la Maison des relations internationales.',
      },
    ],
  },

  contact: {
    heading: 'Contact',
    email: 'sate3.mallouhi@gmail.com',
    linkedin: { label: 'LinkedIn', href: 'https://linkedin.com/in/satea-almallouhi' },
    github: { label: 'GitHub', href: 'https://github.com/SateaMall' },
    location: 'Basé à Montpellier, mobile partout en France, déplacements possibles, permis B.',
  },

  chat: {
    launcher: 'Une question sur mon parcours ?',
    tag: 'Assistant IA',
    heroText: 'Mon chatbot RAG répond à vos questions sur mon parcours et mes projets.',
    heroButton: 'Lui poser une question',
    tryHere: 'Essayer ici (version Azure)',
    title: 'Assistant IA',
    subtitle: 'Chatbot RAG, modèle GPT sur Azure',
    close: "Fermer l'assistant",
    intro:
      'Posez une question sur mon parcours, mes projets ou le fonctionnement de ce chatbot. Celui de LetMeLens utilise un modèle auto-hébergé.',
    examplesLabel: 'Exemples de questions',
    examples: [
      "Qu'est-ce que LetMeLens ?",
      'Quels projets en IA a-t-il réalisés ?',
      'Comment fonctionne ce chatbot ?',
    ],
    inputLabel: 'Votre question',
    placeholder: 'Votre question',
    send: 'Envoyer',
    stop: 'Stop',
    counterLabel: 'caractères',
    privacy:
      "Ce site n'enregistre pas vos questions. Elles sont traitées par Microsoft Azure, dans l'UE, pour générer les réponses.",
    you: 'Vous :',
    assistant: 'Assistant :',
    pending: 'Réponse en cours…',
    stopped: 'Réponse interrompue.',
    errors: {
      unavailable: "L'assistant est indisponible pour le moment.",
      tooLong: 'La question est trop longue : 500 caractères au maximum.',
      rateLimited: "Trop de questions en peu de temps. Merci d'attendre une minute avant de réessayer.",
    },
  },
};

export default applyTypography(fr, 'fr');
