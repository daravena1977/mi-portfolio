// ============================================================
// ARCHIVO DE CONTENIDO DEL PORTFOLIO
// Edita este archivo para actualizar el contenido del sitio.
// ============================================================

// ── INFORMACIÓN PERSONAL ────────────────────────────────────
export const perfil = {
  nombre: 'Diego Aravena',
  titulo: 'Construyo soluciones digitales.',
  subtitulo: 'Desarrollo de aplicaciones',
  descripcion:
    'Desarrollador full stack especializado en Vue.js y Spring Boot. Creo aplicaciones web modernas, escalables y con buena experiencia de usuario.',
  // Badges que aparecen en el círculo del Hero
  stackBadges: ['Vue.js', 'Spring Boot', 'Java', 'Tailwind', 'REST APIs'],
  // Links de contacto
  email: 'diego.eliu.aravena@gmail.com',
  linkedin: 'https://linkedin.com/in/diego',
  github: 'https://github.com/diego',
}

// ── SERVICIOS ────────────────────────────────────────────────
export const servicios = [
  {
    icon: '🖥️',
    titulo: 'Desarrollo Frontend',
    descripcion:
      'Interfaces modernas y responsivas con Vue.js. Aplicaciones rápidas, accesibles y con excelente experiencia de usuario.',
    tags: ['Vue 3', 'Tailwind CSS', 'Vite'],
  },
  {
    icon: '⚙️',
    titulo: 'Desarrollo Backend',
    descripcion:
      'APIs REST robustas y escalables con Java y Spring Boot. Arquitectura limpia, seguridad y rendimiento.',
    tags: ['Java', 'Spring Boot', 'REST API'],
  },
  {
    icon: '🔗',
    titulo: 'Aplicaciones Full Stack',
    descripcion:
      'Soluciones completas de extremo a extremo: desde la base de datos hasta la interfaz de usuario.',
    tags: ['Vue.js', 'Spring Boot', 'PostgreSQL'],
  },
  {
    icon: '🗄️',
    titulo: 'Diseño de Base de Datos',
    descripcion:
      'Modelado y optimización de bases de datos relacionales. Consultas eficientes y estructuras bien definidas.',
    tags: ['PostgreSQL', 'MySQL', 'JPA'],
  },
  {
    icon: '🚀',
    titulo: 'Deploy y DevOps',
    descripcion:
      'Configuración de entornos de producción, CI/CD y despliegue en la nube para mantener tu aplicación siempre disponible.',
    tags: ['Docker', 'Railway', 'GitHub Actions'],
  },
  {
    icon: '🔍',
    titulo: 'Consultoría Técnica',
    descripcion:
      'Revisión de código, arquitectura de proyectos y asesoría para tomar las mejores decisiones técnicas.',
    tags: ['Code Review', 'Arquitectura', 'Mejores prácticas'],
  },
]

// ── PROYECTOS ────────────────────────────────────────────────
// tipo: 'Full Stack' | 'Backend' | 'Frontend'
// estado: 'completado' | 'en-progreso' | 'proximamente'
// github: URL o null si no es público
// demo: URL o null si no hay demo
export const proyectos = [
  {
    titulo: 'Mi Portfolio',
    descripcion:
      'Este mismo sitio. Diseñado y desarrollado con Vue 3, Tailwind CSS y shadcn/vue. Incluye modo oscuro, animaciones de scroll y diseño responsive.',
    tags: ['Vue 3', 'Tailwind CSS', 'shadcn/vue'],
    tipo: 'Frontend',
    estado: 'completado',
    github: '#',
    demo: '#',
  },
  {
    titulo: 'Proyecto en desarrollo',
    descripcion: 'Aplicación full stack actualmente en construcción. Más detalles pronto.',
    tags: ['Vue 3', 'Spring Boot', 'PostgreSQL'],
    tipo: 'Full Stack',
    estado: 'en-progreso',
    github: null,
    demo: null,
  },
  {
    titulo: 'Próximamente',
    descripcion: 'Nuevo proyecto planificado. Se publicará en los próximos meses.',
    tags: ['Por definir'],
    tipo: 'Backend',
    estado: 'proximamente',
    github: null,
    demo: null,
  },
]

// ── STACK TECNOLÓGICO ────────────────────────────────────────
export const stack = [
  {
    nombre: 'Frontend',
    tecnologias: [
      { nombre: 'Vue.js', nivel: 90 },
      { nombre: 'JavaScript', nivel: 85 },
      { nombre: 'Tailwind CSS', nivel: 80 },
      { nombre: 'HTML / CSS', nivel: 90 },
    ],
  },
  {
    nombre: 'Backend',
    tecnologias: [
      { nombre: 'Java', nivel: 85 },
      { nombre: 'Spring Boot', nivel: 85 },
      { nombre: 'Spring Security', nivel: 75 },
      { nombre: 'REST APIs', nivel: 90 },
    ],
  },
  {
    nombre: 'Base de datos & DevOps',
    tecnologias: [
      { nombre: 'PostgreSQL', nivel: 80 },
      { nombre: 'MySQL', nivel: 75 },
      { nombre: 'Docker', nivel: 65 },
      { nombre: 'Git', nivel: 85 },
    ],
  },
]
