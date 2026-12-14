export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export type ProjectId = 'parking' | 'mariscos' | 'unity';
export type SocialId = 'github' | 'linkedin';

export interface Dict {
  meta: { title: string; description: string };
  a11y: { skip: string; menu: string; themeToLight: string; themeToDark: string };
  nav: { projects: string; about: string; lab: string; cta: string };
  hero: {
    role: string;
    title: [string, string, string];
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    artLabel: string;
    artMeta: string;
    artAlt: string;
    scroll: string;
  };
  projects: {
    label: string;
    heading: string;
    intro: string;
    link: string;
    labels: {
      context: string;
      role: string;
      decision: string;
      result: string;
      precision: string;
      stack: string;
      year: string;
      links: string;
    };
  };
  about: {
    label: string;
    heading: string;
    photoAlt: string;
    facts: { label: string; value: string }[];
    paragraphs: string[];
    stack: { daily: string; known: string };
    cta: { email: string; github: string; linkedin: string };
  };
  lab: {
    label: string;
    heading: string;
    intro: string;
    experiments: {
      ascii: {
        number: string;
        title: string;
        body: string;
        tags: string[];
        density: string;
        contrast: string;
        alt: string;
      };
      optical: {
        number: string;
        title: string;
        body: string;
        tags: string[];
        alt: string;
      };
    };
  };
  engineering: {
    label: string;
    heading: string;
    intro: string;
    groups: { title: string; body: string; stack: string }[];
  };
  // Notas: cuando existan artículos propios, añadir aquí un bloque `notes`
  // y una sección <Notes /> entre Projects y Contact en ambas páginas.
  contact: {
    label: string;
    heading: string;
    lead: string;
    emailCta: string;
    form: {
      name: string;
      email: string;
      message: string;
      submit: string;
      sending: string;
      success: string;
      error: string;
      errorValidation: string;
      errorRate: string;
      errorNetwork: string;
      errorName: string;
      errorEmail: string;
      errorMessage: string;
      errorConsent: string;
      noscript: string;
      consent: { lead: string; link: string; tail: string };
      altLead: string;
    };
    socials: { id: SocialId; label: string }[];
  };
  footer: { rights: string; location: string; privacy: string };
}
