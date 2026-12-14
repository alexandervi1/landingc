import type { Dict } from './types';

export const en: Dict = {
  meta: {
    title: 'Alexander Villalva — Full Stack Software Engineer · Ecuador',
    description:
      'Full stack software engineer based in Ecuador. I build complete web applications: data model, API, interface and deployment.',
  },
  a11y: {
    skip: 'Skip to content',
    menu: 'Menu',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
  },
  nav: { projects: 'Projects', about: 'About', lab: 'Lab', cta: "Let's talk" },
  hero: {
    role: 'Software engineering',
    title: ['Software', 'that holds up', 'in production.'],
    lead: 'I am Alexander Villalva. I build complete web applications: data model, API, interface and deployment.',
    ctaPrimary: 'See projects',
    ctaSecondary: 'Contact',
    artLabel: 'ASCII — 001',
    artMeta: 'torus / 24 fps',
    artAlt: 'ASCII animation of a rotating torus.',
    scroll: 'Scroll',
  },
  projects: {
    label: 'Projects',
    heading: 'Recent work',
    intro: 'Projects I have taken from idea to delivery.',
    link: 'View case',
    labels: {
      context: 'Context',
      role: 'What I built',
      decision: 'Technical decision',
      result: 'Result',
      precision: 'Data precision',
      stack: 'Stack',
      year: 'Year',
      links: 'Links',
    },
  },
  about: {
    label: 'About',
    heading: 'About',
    photoAlt:
      'Alexander Villalva in profile, wearing a coat and sunglasses, against a city skyline at sunset.',
    facts: [
      { label: 'Experience', value: 'Freelance since 2024, working alongside other developers' },
      { label: 'Work mode', value: 'Remote · UTC-5' },
      { label: 'Location', value: 'Ecuador' },
      { label: 'Languages', value: 'Spanish native · English preparing for B2' },
      { label: 'Availability', value: 'Open to freelance projects' },
    ],
    paragraphs: [
      'Software engineer. I cover the full lifecycle — problem definition, data model, API, interface and deployment — and deliver systems someone else can operate and maintain.',
      'I work with explicit decisions and agreed scope.',
    ],
    stack: { daily: 'Daily use', known: 'Familiar with' },
    cta: { email: 'Email me', github: 'GitHub', linkedin: 'LinkedIn' },
  },
  lab: {
    label: 'Creative lab',
    heading: 'Experiments',
    intro:
      'Small systems I build to understand the medium: geometry, characters and motion. Each piece has its own rules; none of it is decoration.',
    experiments: {
      ascii: {
        number: 'EXP-001',
        title: 'ASCII motion',
        body: 'A 3D torus projected character by character. Change density and contrast to see how the form changes its reading.',
        tags: ['ascii', '3d', 'canvas'],
        density: 'Density',
        contrast: 'Contrast',
        alt: 'ASCII animation of a rotating torus.',
      },
      optical: {
        number: 'EXP-002',
        title: 'Optical field',
        body: 'Rings deformed by time and the cursor. Optical geometry with no images or dependencies.',
        tags: ['canvas 2d', 'op art', 'pointer'],
        alt: 'Optical field of distorted concentric rings.',
      },
    },
  },
  engineering: {
    label: 'Engineering',
    heading: 'What I build',
    intro: 'Specialties and the tools I use to carry them out, without a wall of logos.',
    groups: [
      {
        title: 'Full-stack',
        body: 'Complete applications: data model, API, interface and deployment. One person across the whole path.',
        stack: 'TypeScript · Node · SQL · React · Astro',
      },
      {
        title: 'Frontend engineering',
        body: 'Fast, accessible interfaces with consistent style systems and a focus on interaction detail.',
        stack: 'Astro · React · Tailwind · HTML/CSS',
      },
      {
        title: 'APIs and data',
        body: 'REST APIs with validation and explicit errors; SQL modelling and queries that hold up with real data.',
        stack: 'Node · FastAPI · MySQL · SQLite',
      },
      {
        title: 'Infrastructure and delivery',
        body: 'Containers, continuous integration and edge deployment. I automate what repeats.',
        stack: 'Docker · CI/CD · Cloudflare Workers',
      },
      {
        title: 'Applied AI',
        body: 'Retrieval augmentation and local models for concrete tasks, without depending on a black box.',
        stack: 'Python · RAG · local LLMs',
      },
      {
        title: 'Creative coding',
        body: 'Generative systems and procedural art I use to test interface ideas outside the template.',
        stack: 'Canvas · ASCII',
      },
    ],
  },
  contact: {
    label: 'Contact',
    heading: 'Shall we build something?',
    lead: 'Open to freelance projects and remote collaborations. I reply within 24 hours.',
    emailCta: 'hola@alexandervillalva.uk',
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Message sent. I reply within 24 hours.',
      error: 'Could not send. Email me at hola@alexandervillalva.uk.',
      errorValidation:
        'Check the fields and the privacy box. Nothing you wrote has been cleared.',
      errorRate:
        'You have sent several messages in a row. Wait a minute and try again; your text is still here.',
      errorNetwork:
        'Could not reach the server. Check your connection and try again; your text is still here.',
      errorName: 'Enter your name (at least 2 characters).',
      errorEmail: 'Enter a valid email, for example name@domain.com.',
      errorMessage: 'Tell me a bit more: at least 20 characters.',
      errorConsent: 'Tick the box to accept the privacy notice.',
      noscript:
        'The form also works without JavaScript: submitting it takes you to a confirmation page. If you would rather not use it, email me at',
      consent: {
        lead: 'I accept the',
        link: 'privacy notice',
        tail: 'and the processing of my data to answer this message.',
      },
      altLead: 'If you would rather not use the form, email me at',
    },
    socials: [
      { id: 'github', label: 'GitHub' },
      { id: 'linkedin', label: 'LinkedIn' },
    ],
  },
  footer: {
    rights: 'Alexander Villalva',
    location: 'Ecuador',
    privacy: 'Privacy',
  },
};
