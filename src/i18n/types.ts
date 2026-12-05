export type Locale = 'fr' | 'en';

export interface Link {
  label: string;
  href: string;
}

/** Capture d'écran placée dans public/ (chemin commençant par /images/...). */
export interface ImageMedia {
  kind: 'image';
  src: string;
  alt: string;
}

/** Planche de chiffres dessinée en HTML (projet sans capture). */
export interface ChartMedia {
  kind: 'chart';
  caption: string;
  groups: {
    title: string;
    /** Valeur maximale de l'échelle, pour la longueur des barres. */
    scale: number;
    bars: { label: string; value: number; display: string }[];
  }[];
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  period: string;
  context?: string;
  description: string;
  figures: string[];
  stack: string[];
  links: Link[];
  /** Affiche le bouton « Essayer ici » qui ouvre l'assistant IA du portfolio. */
  opensChat?: boolean;
  media: ImageMedia | ChartMedia;
}

export interface OtherProject {
  title: string;
  context: string;
  description: string;
  links: Link[];
}

export interface Experience {
  role: string;
  org: string;
  place: string;
  period: string;
  description?: string;
  /** Mots-clés affichés en étiquettes (technologies, domaines, tâches). */
  stack?: string[];
  /** Renvoi vers des projets de la page (ancres). */
  see?: { text: string; links: Link[] };
}

export interface Education {
  title: string;
  place?: string;
  period: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogLocale: string;
    ogImageAlt: string;
  };
  ui: {
    skipLink: string;
    navLabel: string;
    otherLanguage: { short: string; label: string; href: string };
    currentLanguage: string;
    languageSwitchLabel: string;
    githubLabel: string;
    linkedinLabel: string;
    figuresLabel: string;
    stackLabel: string;
    linksLabel: string;
    placeholder: string;
    footer: string;
  };
  nav: { projects: string; background: string; skills: string; contact: string };
  hero: {
    name: string;
    title: string;
    summary: string;
    /** Petite liste sous le résumé (permis, mobilité). */
    availability: string[];
    lookingFor: string;
    ctaLetMeLens: Link;
    cvFr: Link;
    cvEn: Link;
  };
  projects: {
    heading: string;
    items: Project[];
    otherHeading: string;
    others: OtherProject[];
  };
  background: {
    heading: string;
    experienceHeading: string;
    experiences: Experience[];
    educationHeading: string;
    education: Education[];
  };
  skills: {
    heading: string;
    groups: { name: string; items: string[] }[];
    learningHeading: string;
    learning: string[];
  };
  engagements: {
    heading: string;
    items: { title: string; period: string; text: string; link?: Link }[];
  };
  contact: {
    heading: string;
    email: string;
    linkedin: Link;
    github: Link;
    location: string;
  };
  /** Textes de l'interface de l'assistant IA (les réponses du modèle ne sont pas traduites). */
  chat: {
    launcher: string;
    /** Petite étiquette au-dessus du bouton flottant et devant la ligne de l'en-tête. */
    tag: string;
    /** Ligne d'invitation sous les boutons de l'en-tête de page. */
    heroText: string;
    heroButton: string;
    tryHere: string;
    title: string;
    subtitle: string;
    close: string;
    intro: string;
    examplesLabel: string;
    examples: string[];
    inputLabel: string;
    placeholder: string;
    send: string;
    stop: string;
    counterLabel: string;
    privacy: string;
    you: string;
    assistant: string;
    pending: string;
    stopped: string;
    errors: {
      unavailable: string;
      tooLong: string;
      rateLimited: string;
    };
  };
}
