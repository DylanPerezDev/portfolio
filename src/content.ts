// Todo el texto del sitio vive aquí. Para cambiar algo, edita este archivo y nada más.
// Busca "PENDIENTE" para los datos que todavía tienes que completar.

export type Lang = 'es' | 'en'

export const links = {
  email: 'ingdylanperez@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dylanperezdev',
  github: 'https://github.com/DylanPerezDev',
  // Los CV están en public/. Para cambiarlos, sube un PDF nuevo con el mismo nombre.
  cv: { es: '/Dylan-Perez-CV-Backend.pdf', en: '/Dylan-Perez-Resume-Backend.pdf' } as Record<Lang, string> | null,
}

export type Project = {
  id: string
  name: string
  status: 'building' | 'done'
  stack: string[]
  summary: Record<Lang, string>
  points: Record<Lang, string[]>
  note?: Record<Lang, string>
  repo?: string
  demo?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp Business API',
    status: 'building',
    stack: ['PHP', 'Symfony', 'Webhooks', 'REST'],
    featured: true,
    summary: {
      es: 'Conexión directa entre una plataforma de software médico y la API oficial de WhatsApp Business.',
      en: 'Direct connection between a healthcare software platform and the official WhatsApp Business API.',
    },
    points: {
      es: [
        'Webhooks para recibir mensajes y estados de entrega',
        'Envío de mensajes de texto y plantillas aprobadas',
        'Construida desde cero en PHP y Symfony',
      ],
      en: [
        'Webhooks to receive messages and delivery statuses',
        'Sends text messages and approved templates',
        'Built from scratch in PHP and Symfony',
      ],
    },
    note: {
      es: 'Proyecto de trabajo: el código es privado.',
      en: 'Work project: the code is private.',
    },
  },
  {
    id: 'performance',
    name: 'Dylan Performance',
    status: 'building',
    stack: ['React', 'TypeScript', 'Supabase', 'PWA'],
    summary: {
      es: 'App web instalable para registrar gimnasio, running y nutrición en un solo lugar.',
      en: 'Installable web app to track gym sessions, running and nutrition in one place.',
    },
    points: {
      es: [
        'La construí para mi propio entrenamiento rumbo a una media maratón',
        'Datos y autenticación con Supabase',
        'Desplegada en Vercel',
      ],
      en: [
        'Built for my own training towards a half marathon',
        'Data and authentication with Supabase',
        'Deployed on Vercel',
      ],
    },
    // PENDIENTE: agrega repo y/o demo cuando sean públicos, por ejemplo:
    // repo: 'https://github.com/DylanPerezDev/dylan-performance',
    // demo: 'https://dylan-performance.vercel.app',
  },
  {
    id: 'kakuro',
    name: 'Kakuro CSP Solver',
    status: 'done',
    stack: ['Python', 'Rich'],
    summary: {
      es: 'Resuelve tableros de Kakuro modelándolos como un problema de satisfacción de restricciones.',
      en: 'Solves Kakuro boards by modelling them as a constraint satisfaction problem.',
    },
    points: {
      es: [
        'Forward checking, heurística MRV y backtracking',
        'Tableros de nivel "muy difícil" en unos 0,03 s',
        'Hecho en pareja con Julián Duque',
      ],
      en: [
        'Forward checking, MRV heuristic and backtracking',
        '"Very hard" boards solved in about 0.03 s',
        'Built together with Julián Duque',
      ],
    },
    repo: 'https://github.com/DylanPerezDev/kakuro-csp-solver',
  },
  {
    id: 'prolog',
    name: 'Prolog Graph Routes',
    status: 'done',
    stack: ['Prolog', 'SWI-Prolog'],
    summary: {
      es: 'Modela ciudades como un grafo dirigido y encuentra rutas y costos de viaje.',
      en: 'Models cities as a directed graph and finds routes and travel costs.',
    },
    points: {
      es: ['Consultas de conexión, costo y rutas con escalas', 'Backtracking y resolución SLD'],
      en: ['Queries for connections, cost and multi-stop routes', 'Backtracking and SLD resolution'],
    },
    repo: 'https://github.com/DylanPerezDev/prolog-graph-routes',
  },
]

export const stack: { id: string; label: Record<Lang, string>; items: string[] }[] = [
  { id: 'trabajo', label: { es: 'En el trabajo', en: 'At work' }, items: ['PHP 8', 'Symfony', 'Doctrine', 'MySQL', 'Docker', 'WordPress', 'Git'] },
  { id: 'proyectos', label: { es: 'En mis proyectos', en: 'In my projects' }, items: ['TypeScript', 'React', 'Supabase', 'Python', 'JavaScript'] },
  { id: 'universidad', label: { es: 'En la universidad', en: 'At university' }, items: ['C++', 'Java', 'Prolog'] },
  { id: 'aprendiendo', label: { es: 'Aprendiendo', en: 'Learning' }, items: ['Azure'] },
]

export const timeline: { when: Record<Lang, string>; title: Record<Lang, string>; place: Record<Lang, string>; detail: Record<Lang, string> }[] = [
  {
    when: { es: '2024 – hoy', en: '2024 – now' },
    title: { es: 'Practicante de desarrollo de software', en: 'Software development intern' },
    place: { es: 'Empresa colombiana de software médico · Remoto', en: 'Colombian healthcare software company · Remote' },
    detail: {
      es: 'Mantengo la plataforma en producción, construyo módulos nuevos, integro servicios externos y participo en la migración de un sistema legado (Symfony 1.4) a PHP 8.',
      en: 'I maintain the production platform, build new modules, integrate external services and take part in migrating a legacy system (Symfony 1.4) to PHP 8.',
    },
  },
  {
    when: { es: 'Grado en 2029', en: 'Graduating 2029' },
    title: { es: 'Ingeniería de Sistemas y Computación', en: 'Systems and Computer Engineering' },
    place: { es: 'Universidad Tecnológica de Pereira', en: 'Universidad Tecnológica de Pereira' },
    detail: {
      es: 'Algoritmos, estructuras de datos, programación lógica y orientada a objetos.',
      en: 'Algorithms, data structures, logic and object-oriented programming.',
    },
  },
  {
    when: { es: 'Terminado', en: 'Completed' },
    title: { es: 'Técnico en Sistemas', en: 'Systems Technician' },
    place: { es: 'SENA', en: 'SENA' },
    detail: {
      es: 'Formación técnica en sistemas, la base antes de la universidad.',
      en: 'Technical training in IT, the groundwork before university.',
    },
  },
]

export const t = {
  es: {
    nav: { about: 'Sobre mí', projects: 'Proyectos', experience: 'Experiencia', contact: 'Contacto' },
    langSwitch: 'English',
    hero: {
      role: 'Desarrollador backend',
      line: 'Construyo backends en PHP y Symfony y conecto sistemas a través de APIs.',
      ctaProjects: 'Ver proyectos',
      ctaContact: 'Escríbeme',
      available: 'Disponible para trabajo remoto',
    },
    console: {
      hint: 'Prueba un endpoint',
      label: 'Consola de ejemplo con información real sobre mí',
    },
    about: {
      title: 'Sobre mí',
      body: [
        'Llevo dos años trabajando en una empresa colombiana de software médico. Mantengo la plataforma, construyo módulos nuevos, conecto servicios externos como la API de WhatsApp Business y participo en la migración de un sistema legado a PHP 8.',
        'Estudio Ingeniería de Sistemas y Computación en la Universidad Tecnológica de Pereira. Antes me formé como técnico en sistemas en el SENA.',
        'Trabajo en remoto y organizo mi tiempo entre la empresa y la universidad. Me interesan los roles de backend, integraciones y APIs.',
      ],
      facts: [
        { k: 'Ubicación', v: 'Pereira, Colombia' },
        { k: 'Modalidad', v: 'Remoto' },
        { k: 'Idiomas', v: 'Español nativo, inglés B2' },
        { k: 'Estudios', v: 'UTP, grado esperado en 2029' },
      ],
    },
    projects: {
      title: 'Proyectos',
      intro: 'Lo que he construido en el trabajo, por mi cuenta y en la universidad.',
      building: 'En desarrollo',
      done: 'Terminado',
      repo: 'Ver código',
      demo: 'Ver demo',
      more: 'Más en GitHub',
    },
    stack: { title: 'Con qué trabajo' },
    experience: { title: 'Experiencia y formación' },
    contact: {
      title: '¿Hablamos?',
      body: 'Busco oportunidades en backend, integraciones y APIs, en remoto o en Pereira. Respondo rápido por correo y por LinkedIn.',
      copy: 'Copiar correo',
      copied: 'Correo copiado',
      cv: 'Descargar CV',
    },
    footer: 'Diseñado y construido por Dylan Pérez con React, TypeScript y Tailwind CSS.',
  },
  en: {
    nav: { about: 'About', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    langSwitch: 'Español',
    hero: {
      role: 'Backend developer',
      line: 'I build backends in PHP and Symfony and connect systems through APIs.',
      ctaProjects: 'See projects',
      ctaContact: 'Get in touch',
      available: 'Available for remote work',
    },
    console: {
      hint: 'Try an endpoint',
      label: 'Sample console with real information about me',
    },
    about: {
      title: 'About me',
      body: [
        'For two years I have worked at a Colombian healthcare software company. I maintain the platform, build new modules, connect external services such as the WhatsApp Business API and help migrate a legacy system to PHP 8.',
        'I study Systems and Computer Engineering at Universidad Tecnológica de Pereira. Before that I trained as a systems technician at SENA.',
        'I work remotely and split my time between the company and university. I am looking for backend, integration and API roles.',
      ],
      facts: [
        { k: 'Location', v: 'Pereira, Colombia' },
        { k: 'Work mode', v: 'Remote' },
        { k: 'Languages', v: 'Spanish (native), English (B2)' },
        { k: 'Education', v: 'UTP, graduating in 2029' },
      ],
    },
    projects: {
      title: 'Projects',
      intro: 'What I have built at work, on my own and at university.',
      building: 'In progress',
      done: 'Completed',
      repo: 'View code',
      demo: 'View demo',
      more: 'More on GitHub',
    },
    stack: { title: 'What I work with' },
    experience: { title: 'Experience and education' },
    contact: {
      title: 'Let’s talk',
      body: 'I am looking for backend, integration and API roles, remote or in Pereira. I reply quickly by email and on LinkedIn.',
      copy: 'Copy email',
      copied: 'Email copied',
      cv: 'Download CV',
    },
    footer: 'Designed and built by Dylan Pérez with React, TypeScript and Tailwind CSS.',
  },
}

// Respuestas de la consola de la portada. Son los mismos datos de arriba, en formato JSON.
export const endpoints: Record<Lang, { method: 'GET'; path: string; body: unknown }[]> = {
  es: [
    {
      method: 'GET',
      path: '/perfil',
      body: {
        nombre: 'Dylan Pérez',
        rol: 'Desarrollador backend',
        enfoque: ['PHP', 'Symfony', 'MySQL', 'APIs', 'integraciones'],
        experiencia: '2 años en software médico',
        estudios: 'Ing. de Sistemas y Computación, UTP',
        ubicacion: 'Pereira, Colombia',
        remoto: true,
        disponible: true,
      },
    },
    {
      method: 'GET',
      path: '/proyectos',
      body: projects.map((p) => ({ nombre: p.name, estado: p.status === 'done' ? 'terminado' : 'en_desarrollo', stack: p.stack })),
    },
    {
      method: 'GET',
      path: '/stack',
      body: Object.fromEntries(stack.map((g) => [g.id, g.items])),
    },
    {
      method: 'GET',
      path: '/contacto',
      body: { correo: links.email, linkedin: 'linkedin.com/in/dylanperezdev', github: 'github.com/DylanPerezDev', respuesta: 'rápida' },
    },
  ],
  en: [
    {
      method: 'GET',
      path: '/profile',
      body: {
        name: 'Dylan Pérez',
        role: 'Backend developer',
        focus: ['PHP', 'Symfony', 'MySQL', 'APIs', 'integrations'],
        experience: '2 years in healthcare software',
        education: 'Systems & Computer Engineering, UTP',
        location: 'Pereira, Colombia',
        remote: true,
        available: true,
      },
    },
    {
      method: 'GET',
      path: '/projects',
      body: projects.map((p) => ({ name: p.name, status: p.status === 'done' ? 'completed' : 'in_progress', stack: p.stack })),
    },
    {
      method: 'GET',
      path: '/stack',
      body: { work: stack[0].items, projects: stack[1].items, university: stack[2].items, learning: stack[3].items },
    },
    {
      method: 'GET',
      path: '/contact',
      body: { email: links.email, linkedin: 'linkedin.com/in/dylanperezdev', github: 'github.com/DylanPerezDev', reply: 'fast' },
    },
  ],
}
