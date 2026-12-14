import type { Locale, ProjectId } from '../i18n/types';

/** Marca de campo pendiente. Un caso con esta marca nunca se publica. */
export const PENDING = '[COMPLETAR]';

export interface ProjectContent {
  title: string;
  summary: string;
  context: string;
  role: string;
  decision: string;
  result: string;
  precision: string;
  note?: string;
}

export interface Project {
  id: ProjectId;
  year: string;
  stack: string[];
  links: { demo?: string; repo?: string };
  /** Ejemplo editable: se muestra en desarrollo y se excluye del build de producción. */
  placeholder?: boolean;
  image?: Record<Locale, { src: string; alt: string }>;
  preview?: Record<Locale, {
    title: string;
    problem: string;
    stack: string;
    demo: string;
    repo: string;
  }>;
  /** Intención explícita de publicar. La página solo existe si además el contenido está completo. */
  published: boolean;
  /** La tarjeta solo aparece en la home si además el contenido está completo. */
  visibleOnHome: boolean;
  content: Record<Locale, ProjectContent>;
}

export const projects: Project[] = [
  {
    id: 'yuyay',
    year: '2026',
    stack: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'MediaPipe Tasks Vision',
      'Dexie / IndexedDB',
      'vite-plugin-pwa',
      'Workbox',
    ],
    links: { demo: 'https://yuyay.dev/app/' },
    placeholder: false,
    image: {
      es: {
        src: '/projects/yuyay.png',
        alt: 'Ilustración conceptual de Yuyay: un teléfono mostrando la actividad Pinza, con el lema "El movimiento, hecho visible."',
      },
      en: {
        src: '/projects/yuyay.png',
        alt: 'Conceptual illustration of Yuyay: a phone showing the Pinch activity, with the tagline "Movement, made visible."',
      },
    },
    published: true,
    visibleOnHome: true,
    content: {
      es: {
        title: 'Yuyay',
        summary:
          'Prototipo de investigación experimental con cinco actividades guiadas (Pinza, Bandeja, Sonrisa, Cóndor y Semáforo). Cada resultado muestra sus unidades y la calidad de la captura; lo que no se pudo medir bien aparece como "No evaluable" en vez de un número inventado. No es una prueba clínica ni una herramienta de diagnóstico.',
        context:
          'Dar a adultos una forma sencilla de registrar desde el móvil su motricidad fina, estabilidad, expresión y atención, con mediciones claras y sin enviar datos a ningún servidor.',
        role: 'Líder del equipo y frontend: flujo, Cóndor y Semáforo.',
        decision:
          'Todo se procesa en el dispositivo y se guarda en el navegador (IndexedDB): no hay cuenta ni se suben audio o video.',
        result:
          'Primer lugar en el PIC 2026 (PoliByte Innovation Challenge), categoría Neurociencias, equipo Los JackersMainsters, ESPOCH.',
        precision: 'Prototipo experimental, no clínico.',
      },
      en: {
        title: 'Yuyay',
        summary:
          'An experimental research prototype with five guided activities (Pinch, Tray, Smile, Condor and Traffic light). Each result shows its units and capture quality; anything that could not be measured well is marked "Not evaluable" instead of a made-up number. It is not a clinical test or a diagnostic tool.',
        context:
          'Give adults a simple way to record their fine motor control, stability, expression and attention from their phone, with clear measurements and no data leaving the device.',
        role: 'Team lead and frontend developer: flow, Condor and Traffic Light.',
        decision:
          'All processing happens on the device, with storage in the browser (IndexedDB): no account, and no audio or video is uploaded.',
        result:
          'First place at PIC 2026 (PoliByte Innovation Challenge), Neurosciences category, with the Los JackersMainsters team at ESPOCH.',
        precision: 'Experimental, non-clinical prototype.',
      },
    },
  },
  {
    id: 'mariscos',
    year: '2025',
    stack: ['PHP', 'MySQL'],
    links: {},
    placeholder: true,
    image: {
      es: {
        src: '[REEMPLAZAR: ruta de la imagen del proyecto 2]',
        alt: '[REEMPLAZAR: descripción de la imagen del proyecto 2]',
      },
      en: {
        src: '[REPLACE: path to project 2 image]',
        alt: '[REPLACE: description of project 2 image]',
      },
    },
    published: false,
    visibleOnHome: true,
    preview: {
      es: {
        title: '[REEMPLAZAR: nombre del proyecto 2]',
        problem: '[REEMPLAZAR: frase del problema que resuelve]',
        stack: '[REEMPLAZAR: stack tecnológico]',
        demo: '[REEMPLAZAR: enlace a la demo]',
        repo: '[REEMPLAZAR: enlace al repositorio]',
      },
      en: {
        title: '[REPLACE: project 2 name]',
        problem: '[REPLACE: one sentence describing the problem]',
        stack: '[REPLACE: technology stack]',
        demo: '[REPLACE: demo link]',
        repo: '[REPLACE: repository link]',
      },
    },
    content: {
      es: {
        title: 'Tienda en línea y panel de administración para un comercio de mariscos',
        summary:
          'Proyecto de la materia Ingeniería de Software: tienda de venta y panel administrativo para un comercio local.',
        context:
          'El comercio necesitaba un canal de venta en línea y una forma centralizada de administrar productos, ventas y usuarios.',
        role: 'Proyecto en equipo con otro desarrollador. Diseñamos la base de datos entre ambos, trabajamos en módulos separados y depuramos en conjunto. Implementado en PHP puro con MySQL: tienda para el cliente y panel con gestión de ventas, usuarios y catálogo.',
        decision: PENDING,
        result: 'Un sistema funcional con los dos frentes: compra para el cliente y operación para el administrador.',
        precision: PENDING,
        note: 'Proyecto académico en equipo. Nombre del comercio omitido.',
      },
      en: {
        title: 'Online store and admin panel for a seafood business',
        summary: 'Software Engineering course project: storefront and admin panel for a local business.',
        context:
          'The business needed an online sales channel and a centralised way to manage products, sales and users.',
        role: 'Team project with another developer. We designed the database together, worked on separate modules and debugged as a pair. Implemented in plain PHP with MySQL: storefront for the customer and a panel for sales, users and catalogue management.',
        decision: PENDING,
        result: 'A working system with both sides: purchase for the customer and operations for the administrator.',
        precision: PENDING,
        note: 'Academic team project. Business name omitted.',
      },
    },
  },
  {
    id: 'unity',
    year: '2024',
    stack: ['C#', 'Unity', 'Blender'],
    links: {},
    placeholder: true,
    image: {
      es: {
        src: '[REEMPLAZAR: ruta de la imagen del proyecto 3]',
        alt: '[REEMPLAZAR: descripción de la imagen del proyecto 3]',
      },
      en: {
        src: '[REPLACE: path to project 3 image]',
        alt: '[REPLACE: description of project 3 image]',
      },
    },
    published: false,
    visibleOnHome: true,
    preview: {
      es: {
        title: '[REEMPLAZAR: nombre del proyecto 3]',
        problem: '[REEMPLAZAR: frase del problema que resuelve]',
        stack: '[REEMPLAZAR: stack tecnológico]',
        demo: '[REEMPLAZAR: enlace a la demo]',
        repo: '[REEMPLAZAR: enlace al repositorio]',
      },
      en: {
        title: '[REPLACE: project 3 name]',
        problem: '[REPLACE: one sentence describing the problem]',
        stack: '[REPLACE: technology stack]',
        demo: '[REPLACE: demo link]',
        repo: '[REPLACE: repository link]',
      },
    },
    content: {
      es: {
        title: 'Juego interactivo para parques de energía hidroeléctrica',
        summary: 'Experiencia interactiva sobre energía renovable para clientes del sector hidroeléctrico.',
        context:
          'Clientes del sector hidroeléctrico necesitaban una experiencia interactiva sobre energía renovable para sus parques.',
        role: 'Proyecto en equipo con otro ingeniero. Construí los escenarios de la hidroeléctrica y de una instalación de paneles solares, y programé en C# la lógica y las acciones que los hacen funcionar. Parte del modelado 3D se hizo en Blender.',
        decision: PENDING,
        result: 'Experiencia interactiva entregada a los clientes del proyecto.',
        precision: PENDING,
        note: 'Trabajo para cliente. Nombre y detalles omitidos por confidencialidad.',
      },
      en: {
        title: 'Interactive game for hydroelectric energy parks',
        summary: 'Interactive experience about renewable energy for clients in the hydroelectric sector.',
        context:
          'Clients in the hydroelectric sector needed an interactive experience about renewable energy for their parks.',
        role: 'Team project with another engineer. I built the hydroelectric and solar panel scenarios and programmed their logic and interactions in C#. Part of the 3D modelling was done in Blender.',
        decision: PENDING,
        result: 'Interactive experience delivered to the project clients.',
        precision: PENDING,
        note: 'Client work. Name and details omitted for confidentiality.',
      },
    },
  },
];

const filled = (value: string | undefined): boolean =>
  typeof value === 'string' && value.trim() !== '' && !value.includes(PENDING);

/** Campos que deben existir en ambos idiomas para generar la página del caso. */
export const REQUIRED_FIELDS = ['title', 'context', 'role', 'decision', 'result', 'precision'] as const;

export function isPublished(project: Project): boolean {
  if (project.placeholder) return false;
  if (!project.published) return false;
  if (!filled(project.year) || project.stack.length === 0) return false;

  return Object.values(project.content).every((content) =>
    REQUIRED_FIELDS.every((field) => filled(content[field]))
  );
}

export const publishedProjects = (): Project[] => projects.filter(isPublished);

/** Casos que se muestran en la home: requieren visibilidad explícita y contenido completo. */
export function isVisibleOnHome(project: Project): boolean {
  return project.visibleOnHome && isPublished(project);
}

export const visibleProjects = (includePlaceholders = false): Project[] =>
  projects.filter(
    (project) =>
      isVisibleOnHome(project) ||
      (includePlaceholders && project.placeholder === true && project.visibleOnHome)
  );

export const projectPath = (project: Project, locale: Locale): string =>
  locale === 'es' ? `/proyectos/${project.id}/` : `/en/projects/${project.id}/`;
