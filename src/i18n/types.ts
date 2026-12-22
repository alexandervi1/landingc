export const locales = ['es', 'en'] as const;
export type Locale = (typeof locales)[number];
export type ProjectId = 'yuyay' | 'entretela' | 'tienda-online' | 'unity';
export type SocialId = 'github' | 'linkedin';

export interface Dict {
  meta: { title: string; description: string };
  a11y: { skip: string; menu: string; themeToLight: string; themeToDark: string };
  nav: { projects: string; about: string; build: string; cta: string };
  hero: {
    identity: string;
    title: [string, string, string];
    lead: string;
    ctaPrimary: string;
    ctaSecondary: string;
    artLabel: string;
    artMeta: string;
    artAlt: string;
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
      demo: string;
      repo: string;
    };
  };
  about: {
    label: string;
    heading: string;
    photoAlt: string;
    facts: { label: string; value: string }[];
    paragraphs: string[];
    stack: { known: string };
    cta: { email: string; github: string; linkedin: string };
  };
  engineering: {
    label: string;
    heading: string;
    intro: string;
    /** `proof` enlaza un caso publicado (`project`) o una dirección externa (`href`). */
    groups: {
      title: string;
      body: string;
      proof: { label: string; project?: string; href?: string };
      stack: string[];
    }[];
  };
  // Notas: cuando existan artículos propios, añadir aquí un bloque `notes`
  // y una sección <Notes /> entre Projects y Contact en ambas páginas.
  contact: {
    label: string;
    heading: string;
    lead: string;
    emailCta: string;
    copy: { button: string; ariaLabel: string; copied: string; error: string };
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
      consent: { lead: string; link: string; tail: string };
    };
    socials: { id: SocialId; label: string }[];
  };
  footer: { rights: string; location: string; privacy: string };
}
