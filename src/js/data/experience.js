/**
 * Trayectoria profesional y formación (contenido original, sin cambios).
 * `links` referencia ids de `projects.js`. Los espacios de «years» son no separables (U+00A0).
 */
export const jobs = [
  {
    years: 'May\u00a02023\u00a0— Hoy',
    current: true,
    role: 'Desarrollador de Aplicaciones Móviles',
    company: 'Viamatica',
    desc: 'Desarrollo y mantenimiento de aplicaciones móviles, integración de servicios, optimización de interfaces, resolución de incidencias, pruebas funcionales, documentación y participación en liberaciones.',
    tech: ['Flutter', 'Dart', 'Java', 'Swift', 'Angular', 'React'],
    techLabel: 'Tecnologías en estos proyectos',
    links: [
      'starcircle',
      'courier',
      'retail',
      'solca',
      'asur',
      'sweaden',
      'conductor',
      'ipac',
      'portalteojama',
      'portalsweaden',
      'nuvei'
    ]
  },
  {
    years: 'May\u00a02024\u00a0— Mar\u00a02026',
    role: 'Senior de Aplicaciones Móviles — Flutter',
    company: 'Telconet',
    desc: 'Desarrollo de aplicaciones para seguridad, videovigilancia, control de acceso y operaciones empresariales.',
    tech: ['Flutter', 'Dart'],
    techLabel: 'Tecnologías',
    links: ['telcoai', 'safeentry'],
    extra:
      'También participé en Safe Entry Novedades y Mobile-Telcos-Operaciones (fuera de esta galería).'
  },
  {
    years: 'Jul\u00a02020\u00a0— Mar\u00a02026',
    edu: true,
    role: 'Ingeniería en Software',
    company: 'Universidad de Guayaquil',
    desc: 'Formación universitaria en ingeniería de software. Proyecto de tesis: prototipo móvil de control de acceso vehicular.',
    tech: [],
    links: ['tesis'],
    linkLabel: 'Tesis'
  }
];
