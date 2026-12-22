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
  nav: { projects: 'Projects', about: 'About', build: 'What I build', cta: "Let's talk" },
  hero: {
    identity: 'Alexander Villalva · Full stack engineer · Ecuador',
    title: ['Web applications', 'from idea', 'to deployment.'],
    lead: 'I take care of the data model, the API, the interface and going live. With Yuyay, my team won first place in Neurosciences at PIC 2026.',
    ctaPrimary: 'See projects',
    ctaSecondary: "Let's talk",
    artLabel: 'AV monogram',
    artMeta: 'ascii / raymarching',
    artAlt: 'The initials AV in 3D, drawn with ASCII characters in emerald, violet and gold.',
  },
  projects: {
    label: 'Projects',
    heading: 'Recent work',
    intro: 'An award-winning prototype built with a team, and a complete personal application.',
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
      demo: 'Try the demo',
      repo: 'Repository',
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
      { label: 'Languages', value: 'Native Spanish · Technical English, B1 working toward B2' },
      { label: 'Availability', value: 'Open to freelance projects' },
    ],
    paragraphs: [
      'Software engineer. I cover the full lifecycle — problem definition, data model, API, interface and deployment — and deliver systems someone else can operate and maintain.',
      'I work with explicit decisions and agreed scope.',
    ],
    stack: { known: 'Also worked with' },
    cta: { email: "Let's talk", github: 'GitHub', linkedin: 'LinkedIn' },
  },
  engineering: {
    label: 'Engineering',
    heading: 'What I build',
    intro:
      'What I can do on your project, and where to see it already done.',
    groups: [
      {
        title: 'Complete applications',
        body: 'From the data model to going live. For Entretela I built the store, the workshop panel, the tests and the deployment.',
        proof: { label: 'See Entretela', project: 'entretela' },
        stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
      },
      {
        title: 'Web interfaces',
        body: 'Fast, accessible screens designed for phones first. For Yuyay I built the flow and two of its five activities.',
        proof: { label: 'See Yuyay', project: 'yuyay' },
        stack: ['React', 'TypeScript', 'Astro', 'Tailwind'],
      },
      {
        title: 'APIs and business rules',
        body: 'The logic a business cannot get wrong. In Entretela, the delivery date is worked out from the workshop’s queue.',
        proof: { label: 'See how I solved it', project: 'entretela' },
        stack: ['Node', 'FastAPI', 'Laravel', 'SQL'],
      },
      {
        title: 'Deployment and automation',
        body: 'Releases with no manual steps. Every change to this site runs its tests and, if they pass, publishes itself.',
        proof: { label: 'See this site’s code', href: 'https://github.com/alexandervi1/landingc' },
        stack: ['Docker', 'GitHub Actions', 'Cloudflare'],
      },
      {
        title: 'Applied AI',
        body: 'Models that solve one concrete task and respect the data. Yuyay measures gestures on the phone itself, without uploading video.',
        proof: { label: 'See how it works', project: 'yuyay' },
        stack: ['Python', 'RAG', 'Local LLMs', 'MediaPipe'],
      },
    ],
  },
  contact: {
    label: 'Contact',
    heading: 'Shall we build something?',
    lead: 'Open to freelance projects and remote collaborations. I reply within 24 hours.',
    emailCta: 'hola@alexandervillalva.uk',
    copy: {
      button: 'Copy',
      ariaLabel: 'Copy email',
      copied: 'Email copied to clipboard.',
      error: 'Could not copy. Select the email and copy it.',
    },
    form: {
      name: 'Name',
      email: 'Email',
      message: 'Message',
      submit: 'Send message',
      sending: 'Sending…',
      success: 'Message sent. I reply within 24 hours.',
      error: 'Could not send. Please try again.',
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
      consent: {
        lead: 'I accept the',
        link: 'privacy notice',
        tail: 'and the processing of my data to answer this message.',
      },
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
