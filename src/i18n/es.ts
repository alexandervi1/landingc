import type { Dict } from './types';

export const es: Dict = {
  meta: {
    title: 'Alexander Villalva — Ingeniero de software full stack · Ecuador',
    description:
      'Ingeniero de software full stack en Ecuador. Construyo aplicaciones web completas: modelo de datos, API, interfaz y despliegue.',
  },
  a11y: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    themeToLight: 'Activar modo claro',
    themeToDark: 'Activar modo oscuro',
  },
  nav: { projects: 'Proyectos', about: 'Sobre mí', build: 'Qué construyo', cta: 'Hablemos' },
  hero: {
    identity: 'Alexander Villalva · Ingeniero full stack · Ecuador',
    title: ['Aplicaciones web', 'de la idea', 'al despliegue.'],
    lead: 'Me encargo del modelo de datos, la API, la interfaz y la puesta en línea. Con Yuyay, mi equipo ganó el primer lugar en Neurociencias del PIC 2026.',
    ctaPrimary: 'Ver proyectos',
    ctaSecondary: 'Hablemos',
    artLabel: 'Monograma AV',
    artMeta: 'ascii / raymarching',
    artAlt: 'Las iniciales AV en 3D, dibujadas con caracteres ASCII en esmeralda, violeta y oro.',
  },
  projects: {
    label: 'Proyectos',
    heading: 'Trabajo reciente',
    intro: 'Un prototipo premiado, hecho en equipo, y una aplicación personal completa.',
    link: 'Ver caso',
    labels: {
      context: 'Contexto',
      role: 'Lo que construí',
      decision: 'Decisión técnica',
      result: 'Resultado',
      precision: 'Precisión del dato',
      stack: 'Stack',
      year: 'Año',
      links: 'Enlaces',
      demo: 'Probar la demo',
      repo: 'Repositorio',
    },
  },
  about: {
    label: 'Sobre mí',
    heading: 'Sobre mí',
    photoAlt:
      'Alexander Villalva de perfil, con abrigo y gafas de sol, frente a una ciudad al atardecer.',
    facts: [
      { label: 'Experiencia', value: 'Freelance desde 2024, en equipo con otros desarrolladores' },
      { label: 'Modalidad', value: 'Remoto · UTC-5' },
      { label: 'Ubicación', value: 'Ecuador' },
      { label: 'Idiomas', value: 'Español nativo · Inglés técnico, B1 en camino a B2' },
      { label: 'Disponibilidad', value: 'Abierto a proyectos freelance' },
    ],
    paragraphs: [
      'Ingeniero de software. Cubro el ciclo completo —definición del problema, modelo de datos, API, interfaz y despliegue— y entrego sistemas que otra persona puede operar y mantener.',
      'Trabajo con decisiones explícitas y alcance acordado.',
    ],
    stack: { known: 'También he trabajado con' },
    cta: { email: 'Hablemos', github: 'GitHub', linkedin: 'LinkedIn' },
  },
  engineering: {
    label: 'Ingeniería',
    heading: 'Qué construyo',
    intro:
      'Especialidades y las herramientas con las que las llevo a cabo, sin catálogos de logos.',
    groups: [
      {
        title: 'Full-stack',
        body: 'Aplicaciones completas: modelo de datos, API, interfaz y despliegue. Una sola persona para todo el recorrido.',
        stack: 'TypeScript · Node · SQL · React · Astro',
      },
      {
        title: 'Ingeniería frontend',
        body: 'Interfaces accesibles y rápidas, con sistemas de estilos consistentes y foco en el detalle de interacción.',
        stack: 'Astro · React · Tailwind · HTML/CSS',
      },
      {
        title: 'APIs y datos',
        body: 'APIs REST con validación y errores explícitos; modelado SQL y consultas que aguantan datos reales.',
        stack: 'Node · FastAPI · MySQL · SQLite',
      },
      {
        title: 'Infraestructura y entrega',
        body: 'Contenedores, integración continua y despliegue en el borde. Automatizo lo que se repite.',
        stack: 'Docker · CI/CD · Cloudflare Workers',
      },
      {
        title: 'IA aplicada',
        body: 'Recuperación aumentada y modelos locales para tareas concretas, sin depender de una caja negra.',
        stack: 'Python · RAG · LLM locales',
      },
      {
        title: 'Programación creativa',
        body: 'Sistemas generativos y arte procedural que uso para probar ideas de interfaz fuera de la plantilla.',
        stack: 'Canvas · ASCII',
      },
    ],
  },
  contact: {
    label: 'Contacto',
    heading: '¿Construimos algo?',
    lead: 'Abierto a proyectos freelance y colaboraciones remotas. Respondo en menos de 24 horas.',
    emailCta: 'hola@alexandervillalva.uk',
    copy: {
      button: 'Copiar',
      ariaLabel: 'Copiar correo',
      copied: 'Correo copiado al portapapeles.',
      error: 'No se pudo copiar. Selecciona el correo y cópialo.',
    },
    form: {
      name: 'Nombre',
      email: 'Email',
      message: 'Mensaje',
      submit: 'Enviar mensaje',
      sending: 'Enviando…',
      success: 'Mensaje enviado. Te respondo en menos de 24 horas.',
      error: 'No se pudo enviar. Inténtalo de nuevo.',
      errorValidation:
        'Revisa los campos y la casilla de privacidad. No se ha borrado nada de lo que escribiste.',
      errorRate:
        'Has enviado varios mensajes seguidos. Espera un minuto y vuelve a intentarlo; lo escrito sigue aquí.',
      errorNetwork:
        'No se pudo conectar con el servidor. Comprueba tu conexión y vuelve a intentarlo; lo escrito sigue aquí.',
      errorName: 'Escribe tu nombre (mínimo 2 caracteres).',
      errorEmail: 'Escribe un correo válido, por ejemplo nombre@dominio.com.',
      errorMessage: 'Cuéntame un poco más: al menos 20 caracteres.',
      errorConsent: 'Marca la casilla para aceptar el aviso de privacidad.',
      consent: {
        lead: 'Acepto el',
        link: 'aviso de privacidad',
        tail: 'y el tratamiento de mis datos para responder a este mensaje.',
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
    privacy: 'Privacidad',
  },
};
