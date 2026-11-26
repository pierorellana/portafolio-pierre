/**
 * Grupos del apartado «Stack».
 * Cada ítem es [nombre, descripción corta, esNoMedible?]. Si el tercer valor es 1 (p. ej. «Android», «iOS»),
 * el ítem muestra su descripción en lugar del contador «En N proyectos».
 */
export const stackGroups = [
  {
    name: 'Mobile',
    main: true,
    desc: 'Mi especialidad. Flutter y Dart como base, con experiencia nativa en Android e iOS.',
    items: [
      ['Flutter', 'Framework'],
      ['Dart', 'Lenguaje'],
      ['Android', 'Plataforma', 1],
      ['Kotlin', 'Lenguaje'],
      ['Java', 'Lenguaje'],
      ['iOS', 'Plataforma', 1],
      ['Swift', 'Lenguaje'],
      ['SwiftUI', 'UI declarativa'],
      ['Kotlin Multiplatform', 'Multiplataforma']
    ]
  },
  {
    name: 'Web',
    desc: 'Frontends y paneles administrativos que acompañan a los productos.',
    items: [
      ['Angular', 'Framework'],
      ['React', 'Librería'],
      ['TypeScript', 'Lenguaje'],
      ['JavaScript', 'Lenguaje'],
      ['HTML', 'Marcado'],
      ['CSS', 'Estilos'],
      ['Tailwind CSS', 'Estilos']
    ]
  },
  {
    name: 'Backend',
    desc: 'APIs y servicios que sostienen las aplicaciones.',
    items: [
      ['Node.js', 'Runtime'],
      ['NestJS', 'Framework'],
      ['Express', 'Framework'],
      ['C#', 'Lenguaje'],
      ['ASP.NET Core', 'Framework'],
      ['PHP', 'Lenguaje'],
      ['Laravel', 'Framework'],
      ['Python', 'Lenguaje'],
      ['FastAPI', 'Framework'],
      ['APIs REST', 'Estilo de API']
    ]
  },
  {
    name: 'Bases de datos',
    desc: 'Persistencia de datos en servidor y en el dispositivo.',
    items: [
      ['PostgreSQL', 'Relacional'],
      ['Oracle', 'Relacional'],
      ['MySQL', 'Relacional'],
      ['SQLite', 'Local']
    ]
  },
  {
    name: 'Arquitectura y herramientas',
    desc: 'Cómo organizo el código y el trabajo para que el producto pueda crecer.',
    items: [
      ['Clean Architecture', 'Arquitectura'],
      ['Arquitectura modular', 'Arquitectura'],
      ['MVC', 'Patrón'],
      ['MVVM', 'Patrón'],
      ['Arquitectura hexagonal', 'Arquitectura'],
      ['Git', 'Control de versiones'],
      ['Firebase', 'Plataforma'],
      ['Prisma', 'ORM'],
      ['JWT', 'Autenticación'],
      ['Swagger / OpenAPI', 'Documentación']
    ]
  }
];
