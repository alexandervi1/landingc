import type { Locale, ProjectId } from '../i18n/types';

/** Marca de campo pendiente. Un caso con esta marca nunca se publica. */
export const PENDING = '[COMPLETAR]';

export interface ProjectContent {
  title: string;
  /** Una frase para la tarjeta de la home y la descripción de la página. */
  tagline?: string;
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
  /** Capturas del caso. Cada una tiene versiones -800.webp y -1600.webp en public. */
  gallery?: { src: string; mobile?: { src: string; width: number; height: number }; width: number; height: number; text: Record<Locale, { alt: string; caption: string }> }[];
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
    gallery: [
      {
        src: '/projects/yuyay-actividades',
        width: 1600,
        height: 427,
        text: {
          es: {
            alt: 'Ilustraciones de Cóndor, un relieve andino con tres mesetas de colores, y de Semáforo, una marca verde junto a una mano roja.',
            caption: 'Cóndor (memoria visual) y Semáforo (atención y reacción), las dos actividades que desarrollé.',
          },
          en: {
            alt: 'Illustrations of Condor, an Andean landscape with three coloured plateaus, and Traffic Light, a green tick next to a red hand.',
            caption: 'Condor (visual memory) and Traffic Light (attention and reaction), the two activities I developed.',
          },
        },
      },
      {
        src: '/projects/yuyay-informe',
        mobile: { src: '/projects/yuyay-informe-movil.webp', width: 800, height: 817 },
        width: 1600,
        height: 1127,
        text: {
          es: {
            alt: 'Informe de sesión de ejemplo: Pinza aparece completada con sus mediciones y unidades; Sonrisa aparece como No evaluable porque no se detectó un rostro.',
            caption: 'Informe de ejemplo con datos de prueba. Si la captura no sirve, el resultado es «No evaluable», nunca un cero.',
          },
          en: {
            alt: 'Sample session report in Spanish: Pinch is completed with its measurements and units; Smile is marked Not evaluable because no face was detected.',
            caption: 'Sample report with test data. When a capture is not good enough, the result is “Not evaluable”, never a zero.',
          },
        },
      },
    ],
    published: true,
    visibleOnHome: true,
    content: {
      es: {
        title: 'Yuyay',
        tagline:
          'Cinco actividades guiadas para registrar motricidad, estabilidad, expresión y atención desde el móvil, sin cuenta y con todo procesado en el dispositivo.',
        summary:
          'Prototipo de investigación experimental con cinco actividades guiadas (Pinza, Bandeja, Sonrisa, Cóndor y Semáforo). Cada resultado muestra sus unidades y la calidad de la captura; lo que no se pudo medir bien aparece como "No evaluable" en vez de un número inventado. No es una prueba clínica ni una herramienta de diagnóstico.',
        context:
          'Dar a adultos una forma sencilla de registrar desde el móvil su motricidad fina, estabilidad, expresión y atención, con mediciones claras, procesamiento local y sin cuenta.',
        role: 'Líder del equipo y frontend: flujo, Cóndor y Semáforo.',
        decision:
          'Todo se procesa en el dispositivo y se guarda en el navegador (IndexedDB): no hay cuenta ni se suben audio o video.',
        result:
          'Primer lugar en Neurociencias en el PIC 2026 (PoliByte Innovation Challenge), concurso del club PoliByte, de la carrera de Software de la ESPOCH. Equipo Los JackersMainsters.',
        precision: 'Prototipo experimental, no clínico.',
      },
      en: {
        title: 'Yuyay',
        tagline:
          'Five guided activities to record motor control, stability, expression and attention from a phone, with no account and all processing on the device.',
        summary:
          'An experimental research prototype with five guided activities (Pinch, Tray, Smile, Condor and Traffic light). Each result shows its units and capture quality; anything that could not be measured well is marked "Not evaluable" instead of a made-up number. It is not a clinical test or a diagnostic tool.',
        context:
          'Give adults a simple way to record their fine motor control, stability, expression and attention from their phone, with clear measurements, local processing and no account.',
        role: 'Team lead and frontend developer: flow, Condor and Traffic Light.',
        decision:
          'All processing happens on the device, with storage in the browser (IndexedDB): no account, and no audio or video is uploaded.',
        result:
          'First place in Neurosciences at PIC 2026 (PoliByte Innovation Challenge), a competition by PoliByte, a club within the Software degree at ESPOCH. Team Los JackersMainsters.',
        precision: 'Experimental, non-clinical prototype.',
      },
    },
  },
  {
    id: 'entretela',
    year: '2026',
    stack: ['PHP', 'Laravel 12', 'Blade', 'Bootstrap 5.3', 'MySQL', 'Docker', 'PHPUnit', 'PHPStan'],
    links: {
      demo: 'https://entretela.alexandervillalva.uk/',
      repo: 'https://github.com/alexandervi1/SastreriaLaravel',
    },
    placeholder: false,
    image: {
      es: {
        src: '/projects/entretela.png',
        alt: 'Catálogo de Entretela sobre fondo negro, con filtros por público y prenda y fotos de abrigo, chaleco, chaqueta y falda.',
      },
      en: {
        src: '/projects/entretela.png',
        alt: 'Entretela catalogue on a black background, with filters by audience and garment and photos of a coat, waistcoat, jacket and skirt.',
      },
    },
    gallery: [
      {
        src: '/projects/entretela-ficha',
        mobile: { src: '/projects/entretela-ficha-movil.webp', width: 800, height: 795 },
        width: 1600,
        height: 872,
        text: {
          es: {
            alt: 'Ficha de un terno de 3 piezas con precio de hechura, tipo de prenda, público y plazo de confección de 15 días hábiles.',
            caption: 'Ficha de prenda: la hechura y la tela se cobran por separado. Catálogo de ejemplo.',
          },
          en: {
            alt: 'Product page in Spanish for a three-piece suit with its tailoring price, garment type, audience and a 15 working day lead time.',
            caption: 'Garment page: tailoring and fabric are priced separately. Sample catalogue.',
          },
        },
      },
    ],
    published: true,
    visibleOnHome: true,
    content: {
      es: {
        title: 'Entretela',
        tagline:
          'Tienda para una sastrería a medida: el cliente elige prenda y tela, guarda sus medidas y reserva cita; el taller gestiona pedidos, agenda y confección.',
        summary:
          'Aplicación web para una sastrería a medida, con tienda pública y panel de administración. Cubre el recorrido completo: catálogo, telas, perfiles de medidas para caballero, dama y niño, citas en el taller o a domicilio, pedidos y orden de trabajo.',
        context:
          'Una prenda a medida no encaja en una tienda online corriente: no hay tallas ni stock, el precio depende de la tela y la entrega depende de cuánto trabajo tenga el taller.',
        role: 'Proyecto personal. Me ocupé de todo: modelo de datos, lógica de pedidos y citas, interfaz, pruebas y despliegue.',
        decision:
          'Cada pedido guarda una copia de las medidas, no una referencia al perfil: si el cliente las edita después, la prenda en confección no cambia. La fecha de entrega se calcula en días hábiles y suma semanas según la cola y la capacidad del taller.',
        result: 'Aplicación desplegada en línea con Docker, con catálogo de ejemplo y pruebas automatizadas de pedidos, citas y precios.',
        precision: 'Proyecto personal con datos de ejemplo: no se reportan ventas ni clientes.',
      },
      en: {
        title: 'Entretela',
        tagline:
          'A store for a bespoke tailor: customers choose garment and fabric, save their measurements and book a fitting; the workshop manages orders, schedule and production.',
        summary:
          'Web application for a bespoke tailor, with a public store and an admin panel. It covers the whole journey: catalogue, fabrics, measurement profiles for men, women and children, appointments at the workshop or at home, orders and work sheets.',
        context:
          'Bespoke clothing does not fit a regular online store: there are no sizes or stock, the price depends on the fabric, and delivery depends on how busy the workshop is.',
        role: 'Personal project. I handled everything: data model, order and appointment logic, interface, tests and deployment.',
        decision:
          'Each order stores a copy of the measurements rather than a reference to the profile: if the customer edits them later, the garment in production does not change. The delivery date is calculated in working days and adds weeks based on the queue and the workshop’s capacity.',
        result: 'Application deployed online with Docker, with a sample catalogue and automated tests for orders, appointments and pricing.',
        precision: 'Personal project with sample data: no sales or customers are reported.',
      },
    },
  },
  {
    id: 'tienda-online',
    year: '2025 aprox.',
    stack: ['PHP', 'Laravel', 'Blade', 'Bootstrap 5.3', 'MySQL', 'Chart.js'],
    links: {},
    placeholder: false,
    image: {
      es: {
        src: '/projects/tienda-online.png',
        alt: 'Catálogo online de productos del mar con filtros, tarjetas de productos, precios y botones para comprar.',
      },
      en: {
        src: '/projects/tienda-online.png',
        alt: 'Online seafood catalogue with filters, product cards, prices and purchase buttons.',
      },
    },
    published: false,
    visibleOnHome: false,
    content: {
      es: {
        title: 'E-commerce para negocios locales',
        summary:
          'Plataforma de comercio electrónico con catálogo, carrito y pedidos; el panel de administración reúne productos, categorías, inventario, clientes y reportes.',
        context:
          'Reunir en una sola aplicación una tienda online y un panel para gestionar catálogo, inventario, pedidos y clientes de un negocio local.',
        role:
          'Trabajo en equipo de dos personas. Migré la aplicación original en PHP puro a Laravel y Blade y pulí sus funcionalidades hasta dejarla operativa.',
        decision:
          'La versión final usa Laravel y vistas Blade, con Bootstrap para la interfaz y MySQL como base de datos principal.',
        result:
          'Producto funcional desarrollado en equipo; no llegó a utilizarse comercialmente.',
        precision:
          'No se reportan ventas ni resultados de uso: el producto no entró en operación comercial.',
      },
      en: {
        title: 'E-commerce for local businesses',
        summary:
          'E-commerce platform with a catalogue, cart and orders; the admin panel brings together products, categories, inventory, customers and reports.',
        context:
          'Bring an online store and an admin panel for managing a local business’s catalogue, inventory, orders and customers into one application.',
        role:
          'Two-person team project. I migrated the original plain-PHP application to Laravel and Blade, then refined its features until it was functional.',
        decision:
          'The final version uses Laravel and Blade views, with Bootstrap for the interface and MySQL as its primary database.',
        result:
          'A functional product developed by a team; it was not ultimately used commercially.',
        precision:
          'No sales or usage results are reported because the product did not enter commercial operation.',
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
    visibleOnHome: false,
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
