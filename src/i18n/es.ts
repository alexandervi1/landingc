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
      { label: 'Idiomas', value: 'Español nativo · Inglés B1' },
      { label: 'Disponibilidad', value: 'Abierto a proyectos freelance' },
    ],
    paragraphs: [
      'Soy Alexander, ingeniero de software en Ecuador. Diseño, programo y pongo en línea aplicaciones web completas.',
      'Antes de empezar acordamos qué se va a hacer, y al terminar recibes un sistema que otra persona puede mantener.',
    ],
    cta: { email: 'Hablemos', github: 'GitHub', linkedin: 'LinkedIn' },
  },
  engineering: {
    label: 'Ingeniería',
    heading: 'Qué construyo',
    intro:
      'Lo que puedo hacer en tu proyecto y dónde verlo ya hecho.',
    groups: [
      {
        title: 'Aplicaciones completas',
        body: 'Del modelo de datos a la puesta en línea. En Entretela hice la tienda, el panel del taller, las pruebas y el despliegue.',
        proof: { label: 'Ver Entretela', project: 'entretela' },
        stack: ['Laravel', 'PHP', 'MySQL', 'Bootstrap'],
      },
      {
        title: 'Interfaces web',
        body: 'Pantallas rápidas y accesibles, pensadas primero para el móvil. En Yuyay hice el flujo y dos de sus cinco actividades.',
        proof: { label: 'Ver Yuyay', project: 'yuyay' },
        stack: ['React', 'TypeScript', 'Astro', 'Tailwind'],
      },
      {
        title: 'APIs y reglas de negocio',
        body: 'La lógica que un negocio no puede fallar. En Entretela, la fecha de entrega se calcula según la cola de trabajo del taller.',
        proof: { label: 'Ver cómo lo resolví', project: 'entretela' },
        stack: ['Node', 'FastAPI', 'Laravel', 'SQL'],
      },
      {
        title: 'Despliegue y automatización',
        body: 'Publicar sin pasos a mano. Cada cambio de esta web pasa sus pruebas y, si todo va bien, se publica solo.',
        proof: { label: 'Ver el código de esta web', href: 'https://github.com/alexandervi1/landingc' },
        stack: ['Docker', 'GitHub Actions', 'Cloudflare'],
      },
      {
        title: 'IA aplicada',
        body: 'Asistentes que responden con tus propios documentos. Hice uno académico que busca en tus archivos con RAG y puede usar modelos locales.',
        proof: { label: 'Ver el asistente', href: 'https://github.com/alexandervi1/ChatBot_IALatex' },
        stack: ['Python', 'FastAPI', 'RAG', 'Ollama'],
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
