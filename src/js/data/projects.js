/**
 * Catálogo de proyectos (contenido original del prototipo, sin cambios de texto).
 *
 * Campos relevantes por proyecto:
 *  - id, name, client, type ('Mobile' | 'Web'), cat, period
 *  - featured: aparece en «Destacados»; el resto va a «Más proyectos»
 *  - fs: marca «Full Stack» (badge) · note: aviso demo / tesis
 *  - tablet: true → capturas en horizontal (marco de tablet)
 *  - shots / shotAlts / shotCap: capturas reales (máx. 3) + texto alternativo + pie de galería
 *  - extraShots (tablet) / webDetails (web): capturas adicionales
 *  - tech, top, arch, parts, resp: ficha técnica y participación
 *  - be, ex, rel, repos, platforms, rows/diagCap: bloques opcionales del detalle
 *  - palette: clave de PALETTES (superficie de tarjeta, acento, pantalla del teléfono y tinta)
 *
 * `period` y `fsLine` se conservan como dato aunque el diseño final no los muestra.
 */

/** Paletas por proyecto: [surface, accent, screen, ink] del prototipo. */
export const PALETTES = {
  forest: {
    surface: '#283B32',
    accent: '#BDA989',
    screen: '#1B2620',
    ink: '#ECE6DC'
  },
  carbon: {
    surface: '#222321',
    accent: '#9DB5A4',
    screen: '#191A18',
    ink: '#ECE6DC'
  },
  champagne: {
    surface: '#BDA989',
    accent: '#283B32',
    screen: '#ECE6DC',
    ink: '#151515'
  },
  sage: {
    surface: '#40584A',
    accent: '#ECE6DC',
    screen: '#2E4237',
    ink: '#ECE6DC'
  },
  warm: {
    surface: '#2B2925',
    accent: '#BDA989',
    screen: '#1D1C19',
    ink: '#ECE6DC'
  }
};

const RAW_PROJECTS = [
  {
    id: 'starcircle',
    shots: [
      'assets/img/sc-inicio-anon.webp',
      'assets/img/sc-bienvenida-anon.webp',
      'assets/img/sc-citas-anon.webp'
    ],
    features: [
      'Autenticación mediante OTP',
      'Gestión de perfiles',
      'Sistema de puntos',
      'Beneficios y recompensas',
      'Canje y validación con códigos QR',
      'Programa de referidos',
      'Agendamiento de citas',
      'Promociones',
      'Historial de servicios',
      'Notificaciones push',
      'Localización',
      'Asistente conversacional Teo'
    ],
    shotAlts: [
      'Star Circle: inicio con puntos acumulados, progreso al gran premio y vehículos',
      'Star Circle: pantalla de bienvenida al programa',
      'Star Circle: agendamiento de citas con vehículo, taller, fecha, hora y servicio'
    ],
    shotCap:
      'Capturas reales de Star Circle · izquierda: bienvenida · centro: inicio, puntos y vehículos · derecha: agendamiento de citas.',
    name: 'Star Circle',
    client: 'Teojama',
    type: 'Mobile',
    cat: 'Fidelización y recompensas',
    period: 'Ago 2026 — Actualidad',
    featured: true,
    fs: true,
    tech: ['Flutter', 'Dart', 'Provider', 'Firebase Cloud Messaging', 'APIs REST', 'HTTP'],
    top: ['Flutter', 'Node.js', 'PostgreSQL'],
    arch: 'Modular',
    short:
      'App de fidelización para clientes de Teojama: puntos, recompensas, canjes con QR, citas y el asistente conversacional Teo.',
    desc: 'Aplicación móvil de fidelización de clientes desarrollada para Teojama, orientada a gestionar beneficios, recompensas, servicios y experiencias relacionadas con sus clientes y vehículos. Participé tanto en la app como en el backend del ecosistema.',
    parts: ['Desarrollo de funcionalidades', 'Integraciones', 'Participación en backend'],
    resp: [
      'Desarrollo de funcionalidades móviles con Flutter.',
      'Integración de APIs REST y gestión de estados.',
      'Validaciones funcionales y participación en pruebas de extremo a extremo.',
      'Participación en el desarrollo del backend del ecosistema Star Circle.'
    ],
    be: {
      tech: ['Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma'],
      text: 'API modular para autenticación, usuarios, vehículos, puntos, recompensas, talleres, citas, archivos y notificaciones. Implementamos reglas de negocio, persistencia, contratos HTTP, manejo de errores y pruebas unitarias.',
      items: [],
      scope: 'Arquitectura híbrida: hexagonal para el dominio, por capas para módulos CRUD.'
    },
    fsLine: 'Flutter + Node.js + PostgreSQL',
    rows: [
      {
        label: 'App móvil',
        nodes: [{ t: 'Flutter · Dart', s: 'Provider · arquitectura modular · FCM' }]
      },
      {
        label: 'Backend del ecosistema',
        con: 'APIs REST · HTTP',
        nodes: [
          { t: 'API Node.js', s: 'Express · TypeScript · hexagonal + capas' },
          { t: 'PostgreSQL', s: 'Prisma' }
        ]
      }
    ],
    diagCap: 'Relación entre la app y sus servicios, según la documentación del proyecto.',
    palette: 'forest'
  },
  {
    id: 'courier',
    shots: [
      'assets/img/sv-home.webp',
      'assets/img/sv-login.webp',
      'assets/img/sv-recoleccion.webp'
    ],
    features: [
      'Procesamiento de guías',
      'Consulta y sincronización de información',
      'Persistencia local',
      'Soporte para conectividad limitada',
      'Lectura de códigos QR y de barras',
      'Geolocalización',
      'Notificaciones',
      'Procesos en segundo plano',
      'Seguimiento de errores y estabilidad'
    ],
    featLabel: 'Capacidades',
    shotAlts: [
      'Servientrega Courier: inicio con consulta de guía y resumen de distribución y recolección',
      'Servientrega Courier: pantalla de inicio de sesión',
      'Servientrega Courier: recolección, ingreso de placa'
    ],
    shotCap:
      'Capturas reales de Servientrega Courier · izquierda: inicio de sesión · centro: inicio con consulta de guía y resumen operativo · derecha: recolección, ingreso de placa.',
    name: 'Servientrega Courier',
    client: 'Servientrega',
    type: 'Mobile',
    cat: 'Logística',
    period: 'Mar 2026 — Actualidad',
    featured: true,
    tech: [
      'Flutter',
      'Dart',
      'APIs REST',
      'Firebase Cloud Messaging',
      'Firebase Crashlytics',
      'ObjectBox',
      'Geolocalización',
      'Lectura QR / códigos de barras',
      'Tareas en segundo plano'
    ],
    top: ['Flutter', 'ObjectBox', 'Crashlytics'],
    arch: 'Modular',
    short:
      'Operación logística y procesamiento de guías, con persistencia local para trabajar con conectividad limitada.',
    desc: 'Aplicación móvil orientada a operaciones logísticas y procesamiento de guías, diseñada para apoyar las actividades operativas de Servientrega. Sincroniza información, persiste datos localmente y sigue funcionando cuando la conectividad es limitada.',
    parts: [
      'Desarrollo de funcionalidades',
      'Corrección de incidencias',
      'Mantenimiento evolutivo'
    ],
    resp: [
      'Implementación de correcciones y nuevas funcionalidades.',
      'Mejoras de sincronización.',
      'Resolución de incidencias.',
      'Optimización de la estabilidad operativa.'
    ],
    palette: 'carbon'
  },
  {
    id: 'solca',
    shots: [
      'assets/img/solca-inicio.webp',
      'assets/img/solca-citas.webp',
      'assets/img/solca-examenes.webp'
    ],
    features: [
      'Gestión de citas médicas',
      'Consulta de información de citas',
      'Componentes de interfaz para servicios médicos',
      'Integración con APIs REST'
    ],
    shotAlts: [
      'Solca App: inicio con accesos a próximas citas, resultados de exámenes, historia clínica, proformas y certificados',
      'Solca App: listado de agendamientos médicos',
      'Solca App: listado de tipos de exámenes'
    ],
    shotCap:
      'Capturas reales de Solca App, con datos personales sustituidos por datos ficticios · izquierda: agendamientos · centro: inicio · derecha: exámenes.',
    name: 'Solca App',
    client: 'SOLCA',
    type: 'Mobile',
    cat: 'Salud',
    period: 'Dic 2023 — Actualidad',
    featured: true,
    tech: ['Flutter', 'Dart', 'APIs REST'],
    top: ['Flutter', 'Dart', 'APIs REST'],
    arch: 'Modular',
    short: 'Consulta y gestión de citas médicas para los servicios de salud de SOLCA.',
    desc: 'Aplicación móvil de servicios de salud enfocada en facilitar la consulta y gestión de citas médicas.',
    parts: [
      'Desarrollo de funcionalidades',
      'Mantenimiento evolutivo',
      'Corrección de incidencias'
    ],
    resp: [
      'Desarrollo de funcionalidades y componentes de interfaz para la gestión de citas.',
      'Mantenimiento evolutivo.',
      'Resolución de incidencias.',
      'Mejoras de experiencia de usuario.'
    ],
    be: {
      tech: ['ASP.NET Core'],
      text: 'Participación en servicios ASP.NET Core dentro del ecosistema SOLCA.',
      items: [],
      scope: 'Participación en servicios; sin más detalle documentado.'
    },
    fsLine: 'Flutter + ASP.NET Core (participación)',
    ex: {
      title: 'Aplicación Móvil — Clínica Privada SOLCA',
      period: 'Desde noviembre 2026',
      text: 'Iniciativa distinta dentro del ecosistema SOLCA, documentada por separado. Sus funcionalidades no forman parte de Solca App. Contempla:',
      items: [
        'Autenticación',
        'Perfiles',
        'Dependientes',
        'Citas',
        'Campañas',
        'Servicios',
        'Notificaciones',
        'Facturación',
        'Pagos',
        'Transacciones'
      ]
    },
    palette: 'champagne'
  },
  {
    id: 'asur',
    shots: [
      'assets/img/asur-inicio.webp',
      'assets/img/asur-viajes.webp',
      'assets/img/asur-estadisticas.webp'
    ],
    shotAlts: [
      'ASUR App: inicio con botón Necesito ayuda',
      'ASUR App: vehículo asegurado y listado de viajes',
      'ASUR App: estadísticas anuales y semanales de distancia y tiempo'
    ],
    shotCap:
      'Capturas reales de ASUR App, con datos del asegurado, vehículo y viajes sustituidos por datos ficticios · izquierda: mis viajes · centro: inicio · derecha: estadísticas de conducción.',
    name: 'ASUR App',
    client: 'Aseguradora del Sur',
    type: 'Mobile',
    cat: 'Seguros',
    period: 'Ene 2024 — Actualidad',
    featured: true,
    fs: true,
    tech: ['Flutter', 'Dart', 'Firebase', 'APIs REST', 'WebSockets'],
    top: ['Flutter', 'WebSockets', 'Node.js'],
    arch: 'Clean Architecture',
    short:
      'App del ecosistema de Aseguradora del Sur: mantenimiento evolutivo, integraciones y participación en una API del ecosistema.',
    desc: 'Aplicación móvil del ecosistema tecnológico de Aseguradora del Sur, orientada a procesos y servicios del sector asegurador. Mi trabajo se centra en mantener y hacer evolucionar un producto en uso, y en los servicios que lo rodean.',
    parts: [
      'Mantenimiento evolutivo',
      'Corrección de incidencias',
      'Desarrollo de funcionalidades',
      'Integraciones',
      'Participación en backend'
    ],
    resp: [
      'Mantenimiento evolutivo de la aplicación.',
      'Corrección de incidencias.',
      'Desarrollo y mejora de funcionalidades.',
      'Soporte de procesos internos.',
      'Integración y mantenimiento de servicios.'
    ],
    be: {
      tech: [
        'TypeScript',
        'Node.js',
        'Express',
        'TypeORM',
        'Oracle',
        'MongoDB',
        'Redis',
        'Socket.IO',
        'JWT',
        'Axios'
      ],
      text: 'Participación en el desarrollo y mantenimiento de una API REST del ecosistema para la gestión de:',
      items: ['Asistencias', 'Siniestros', 'Zonas de cobertura', 'Notificaciones', 'Reportes'],
      scope: 'Funciones de la API, no atribuidas a la app móvil.'
    },
    fsLine: 'Flutter + Node.js (participación en API)',
    rows: [
      {
        label: 'App móvil',
        nodes: [
          {
            t: 'Flutter · Dart',
            s: 'Clean Architecture · Firebase · WebSockets'
          }
        ]
      },
      {
        label: 'API del ecosistema',
        con: 'Mismo ecosistema · relación directa no documentada',
        eco: true,
        nodes: [
          { t: 'API REST Node.js', s: 'Express · TypeORM · Socket.IO · JWT' },
          { t: 'Datos', s: 'Oracle · MongoDB · Redis' }
        ]
      }
    ],
    diagCap:
      'App y API se muestran como piezas del mismo ecosistema, sin afirmar qué funciones de la API consume la app.',
    palette: 'sage'
  },
  {
    id: 'sweaden',
    shots: [
      'assets/img/sweaden-inicio.webp',
      'assets/img/sweaden-bandeja.webp',
      'assets/img/sweaden-video.webp'
    ],
    shotAlts: [
      'Sweaden Inspección: inicio con tareas de inspección y modo offline',
      'Sweaden Inspección: bandeja de entrada con solicitudes pendientes',
      'Sweaden Inspección: video inspección del vehículo'
    ],
    shotCap:
      'Capturas reales de la app Sweaden Inspección, con inspector, clientes, placas, direcciones, teléfonos y usuario sustituidos por datos ficticios · izquierda: bandeja de entrada · centro: inicio · derecha: video inspección.',
    name: 'Sweaden Inspección',
    client: 'Sweaden',
    type: 'Mobile',
    cat: 'Inspecciones vehiculares',
    period: 'Jul 2023 — Actualidad',
    tech: [
      'Flutter',
      'Dart',
      'APIs REST',
      'Firebase Crashlytics',
      'Firebase Cloud Messaging',
      'Servicios en segundo plano'
    ],
    top: ['Flutter', 'Crashlytics', 'FCM'],
    arch: 'Modular',
    short:
      'Gestión de solicitudes de inspección vehicular y soporte de procesos operativos de inspección.',
    desc: 'Aplicación móvil orientada a la gestión de solicitudes de inspección vehicular y al soporte de procesos operativos de inspección.',
    parts: ['Mantenimiento evolutivo', 'Corrección de incidencias', 'Soporte funcional'],
    resp: [
      'Implementación de mejoras.',
      'Mantenimiento de la aplicación.',
      'Corrección de incidencias.',
      'Soporte funcional.'
    ],
    rel: {
      id: 'portalsweaden',
      text: 'Comparte dominio con el Portal de Inspecciones de Sweaden. No se afirma que ambos compartan los mismos módulos.'
    },
    palette: 'forest'
  },
  {
    id: 'retail',
    shots: [
      'assets/img/retail-inicio.webp',
      'assets/img/retail-envio-internacional.webp',
      'assets/img/retail-agencias.webp'
    ],
    shotAlts: [
      'Servientrega Retail: inicio con accesos a rastrear, cotizar y recolección',
      'Servientrega Retail: formulario de envío internacional',
      'Servientrega Retail: listado de agencias'
    ],
    shotCap:
      'Capturas reales de Servientrega Retail, con el nombre del usuario sustituido · izquierda: envío internacional · centro: inicio · derecha: mis agencias.',
    name: 'Servientrega Retail',
    client: 'Servientrega',
    type: 'Mobile',
    cat: 'Logística y comercio',
    period: 'Abr 2026 — Actualidad',
    tech: ['Flutter', 'Dart', 'GetX', 'APIs REST'],
    top: ['Flutter', 'GetX', 'APIs REST'],
    arch: 'Modular',
    short:
      'Modernización de una app existente: actualización de Flutter, refactorización y estabilidad.',
    desc: 'Aplicación móvil de Servientrega sobre la que realicé tareas de modernización tecnológica y mantenimiento. Mi trabajo se centró en actualizar y estabilizar la aplicación existente.',
    parts: ['Refactorización', 'Mantenimiento evolutivo', 'Corrección de incidencias'],
    resp: [
      'Actualización de versión de Flutter.',
      'Refactorización de la aplicación.',
      'Resolución de incidencias.',
      'Correcciones de compatibilidad.',
      'Mejoras de estabilidad.'
    ],
    palette: 'carbon'
  },
  {
    id: 'ipac',
    shots: [
      'assets/img/ipac-inicio.webp',
      'assets/img/ipac-menu.webp',
      'assets/img/ipac-agenda.webp'
    ],
    features: [
      'Gestión de actividades',
      'Registro y consulta de asistencias',
      'Gestión de calificaciones'
    ],
    shotAlts: [
      'IPAC App: inicio con atención a padres, tareas, comunicaciones y circulares',
      'IPAC App: menú de módulos académicos',
      'IPAC App: agenda con tareas por asignatura'
    ],
    shotCap:
      'Capturas reales de IPAC App, con estudiante y docente sustituidos por datos ficticios · izquierda: menú de módulos · centro: inicio · derecha: agenda de tareas.',
    name: 'IPAC App',
    client: 'IPAC',
    type: 'Mobile',
    cat: 'Educación',
    period: 'Feb 2024 — Abr 2024',
    tech: ['Flutter', 'Dart', 'APIs REST', 'Firebase Messaging'],
    top: ['Flutter', 'Firebase', 'APIs REST'],
    arch: 'Modular',
    short: 'Gestión de actividades, asistencias y calificaciones académicas.',
    desc: 'Aplicación móvil orientada a la gestión de información y actividades académicas.',
    parts: ['Actualización integral', 'Desarrollo de funcionalidades'],
    resp: [
      'Actualización integral de la aplicación.',
      'Desarrollo de módulos de procesos académicos.'
    ],
    palette: 'champagne'
  },
  {
    id: 'nuvei',
    name: 'Nuvei SDK',
    client: 'Nuvei',
    type: 'Mobile',
    cat: 'Pagos · SDK nativo',
    period: 'Ene 2026 — Mar 2026',
    platform: 'Android · iOS (nativo)',
    tech: ['Java', 'Swift', 'SwiftUI', 'UIKit'],
    top: ['Java', 'Swift', 'SwiftUI'],
    arch: 'No documentada',
    techLabel: 'Lenguajes y UI',
    short:
      'SDKs nativos de pagos para Android (Java) e iOS (Swift, SwiftUI, UIKit). Experiencia nativa fuera de Flutter.',
    desc: 'Desarrollo y mantenimiento de SDKs nativos que permiten integrar pagos con Nuvei en aplicaciones Android e iOS. Una misma experiencia de producto, resuelta con las herramientas nativas de cada plataforma.',
    platforms: [
      {
        name: 'Android',
        label: 'Capacidades documentadas',
        tech: ['Java', 'Android SDK', 'Retrofit', 'OkHttp', 'Gson', 'REST / JSON'],
        items: [
          'Registro, consulta y eliminación de tarjetas',
          'Validación de información',
          'Escaneo de tarjetas',
          'Manejo de respuestas transaccionales',
          'Callbacks',
          'Ambientes de prueba y producción'
        ]
      },
      {
        name: 'iOS',
        label: 'Componentes nativos',
        tech: [
          'Swift',
          'SwiftUI',
          'UIKit',
          'URLSession',
          'Codable',
          'REST / JSON',
          'Vision / VisionKit',
          'WebKit'
        ],
        items: [
          'Pagos digitales',
          'Formularios de tarjetas',
          'Escaneo mediante cámara',
          'Manejo de respuestas',
          'Autenticación 3-D Secure'
        ]
      }
    ],
    parts: ['Desarrollo nativo Android', 'Desarrollo nativo iOS', 'Mantenimiento evolutivo'],
    resp: [
      'Android: participación en el desarrollo y mantenimiento del SDK nativo para integración de pagos.',
      'iOS: participación en componentes nativos de pagos, formularios de tarjeta, escaneo con cámara y 3-D Secure.'
    ],
    palette: 'warm'
  },
  {
    id: 'telcoai',
    shots: [
      'assets/img/telcoai-dispositivos.webp',
      'assets/img/telcoai-alertas.webp',
      'assets/img/telcoai-rostros.webp'
    ],
    features: [
      'Visualización de cámaras',
      'Control de cámaras PTZ',
      'Repositorios de reconocimiento facial',
      'Información LPR (reconocimiento de placas)',
      'Funcionalidades de seguridad para nodos'
    ],
    shotAlts: [
      'TelcoAI: listado de dispositivos de videovigilancia',
      'TelcoAI: últimas alertas de videoanalítica',
      'TelcoAI: repositorio de rostros de interés'
    ],
    shotCap:
      'Capturas reales de TelcoAI. Por seguridad, el video, las miniaturas y los rostros se sustituyeron por imágenes de demostración, y los nombres de cámaras y nodos por nombres ficticios · izquierda: alertas · centro: dispositivos · derecha: repositorio de rostros.',
    name: 'TelcoAI',
    client: 'Telconet',
    type: 'Mobile',
    cat: 'Seguridad y videoanalítica',
    period: 'Jun 2025 — Mar 2026',
    tech: ['Flutter', 'Dart'],
    top: ['Flutter', 'Dart', 'PTZ · LPR'],
    arch: 'Modular',
    short:
      'Monitoreo y control de cámaras de seguridad con PTZ, reconocimiento facial y LPR. Desarrollada desde cero.',
    desc: 'Aplicación móvil desarrollada desde cero para el monitoreo, la visualización y el control de cámaras de seguridad.',
    parts: ['Desarrollo desde cero', 'Integraciones', 'Corrección de incidencias'],
    resp: [
      'Desarrollo desde cero de la aplicación y sus funcionalidades principales.',
      'Correcciones, integraciones y validaciones.'
    ],
    palette: 'carbon'
  },
  {
    id: 'binova',
    shots: [
      'assets/img/binova-inicio.webp',
      'assets/img/binova-transferencia.webp',
      'assets/img/binova-tarjetas.webp'
    ],
    features: [
      'Autenticación y gestión de sesión',
      'Integración biométrica',
      'Dashboard financiero',
      'Consulta de cuentas y movimientos',
      'Transferencias, pagos y recargas (demo)',
      'Tarjetas virtuales',
      'Límites y estados de tarjetas',
      'Manejo de carga, errores y conectividad',
      'Caché local',
      'Animaciones y componentes interactivos'
    ],
    shotAlts: [
      'BInova: inicio con saldo total, accesos rápidos y productos (datos de demostración)',
      'BInova: transferencia realizada con estado completado',
      'BInova: tarjetas apiladas con tarjeta virtual activa'
    ],
    shotCap:
      'Capturas reales de BInova, proyecto de prueba técnica con datos de demostración; el titular se sustituyó por un nombre ficticio · izquierda: transferencia realizada · centro: inicio · derecha: tarjetas.',
    name: 'BInova',
    client: 'Proyecto personal',
    clientFull: 'Prueba técnica · proyecto personal',
    type: 'Mobile',
    cat: 'Tecnología financiera · Demo',
    period: 'Prueba técnica',
    fs: true,
    tech: ['Flutter', 'Dart', 'Provider', 'APIs REST'],
    top: ['Flutter', 'NestJS', 'PostgreSQL'],
    arch: 'Clean Architecture',
    short:
      'Banca móvil de demostración: sesión con biometría, tarjetas virtuales y operaciones demo. App y API propias.',
    desc: 'Aplicación bancaria de demostración que presenta una experiencia financiera móvil moderna con autenticación, gestión de productos, operaciones y tarjetas virtuales. La uso para mostrar arquitectura, diseño UI/UX, seguridad de sesión y desarrollo full stack.',
    note: 'Proyecto de demostración / prueba técnica. No es una aplicación bancaria comercial.',
    parts: ['Prueba técnica', 'App y API propias'],
    resp: [
      'App Flutter con Clean Architecture y Provider.',
      'API con NestJS, Prisma y PostgreSQL.'
    ],
    be: {
      tech: ['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL'],
      text: 'API modular con autenticación, movimientos, operaciones de demostración, tarjetas, preferencias y notificaciones.',
      items: [],
      scope: 'Backend del proyecto de demostración.'
    },
    fsLine: 'Flutter + NestJS + PostgreSQL',
    rows: [
      {
        label: 'App móvil',
        nodes: [
          {
            t: 'Flutter · Dart',
            s: 'Clean Architecture · Provider · caché local'
          }
        ]
      },
      {
        label: 'API',
        con: 'APIs REST',
        nodes: [
          { t: 'NestJS', s: 'TypeScript · API modular' },
          { t: 'PostgreSQL', s: 'Prisma' }
        ]
      }
    ],
    diagCap: 'Según los repositorios binova_app y api_binova.',
    repos: [
      {
        label: 'Repositorio app',
        url: 'https://github.com/pierorellana/binova_app'
      },
      {
        label: 'Repositorio API',
        url: 'https://github.com/pierorellana/api_binova'
      }
    ],
    palette: 'sage'
  },
  {
    id: 'safeentry',
    shots: [
      'assets/img/safeentry-visitas.webp',
      'assets/img/safeentry-qr.webp',
      'assets/img/safeentry-lista-negra.webp'
    ],
    features: [
      'Gestión de visitas',
      'Autorizaciones de ingreso con códigos QR',
      'Integración de reconocimiento facial',
      'Comunicación con servicios backend',
      'Notificaciones'
    ],
    shotAlts: [
      'Safe Entry Visitantes: listado de visitas con estados autorizado y negado',
      'Safe Entry Visitantes: preautorización de ingreso con código QR de demostración',
      'Safe Entry Visitantes: lista negra de personas'
    ],
    shotCap:
      'Capturas reales de Safe Entry Visitantes, con personas, identificadores y ubicación sustituidos por datos ficticios; el QR es de demostración y no tiene validez · izquierda: preautorización por QR · centro: visitas · derecha: lista negra.',
    name: 'Safe Entry Visitantes',
    client: 'Telconet',
    type: 'Mobile',
    cat: 'Control de acceso',
    period: 'May 2024 — Jul 2024',
    tech: ['Flutter', 'Dart', 'APIs REST', 'Firebase Messaging'],
    top: ['Flutter', 'QR', 'Facial'],
    arch: 'Modular',
    short:
      'Gestión de visitantes en urbanizaciones privadas con autorizaciones QR y reconocimiento facial.',
    desc: 'Aplicación móvil desarrollada desde cero para la gestión de visitantes en urbanizaciones privadas.',
    parts: ['Desarrollo desde cero'],
    resp: ['Desarrollo desde cero de la aplicación y sus funcionalidades principales.'],
    palette: 'warm'
  },
  {
    id: 'tesis',
    shots: [
      'assets/img/tesis-inicio.webp',
      'assets/img/tesis-cedula.webp',
      'assets/img/tesis-placa.webp'
    ],
    features: [
      'Lectura y validación de códigos QR',
      'OCR de documentos de identidad',
      'Captura y procesamiento facial',
      'Registro de destino y motivo de visita',
      'Flujo de autorización',
      'Reconocimiento de placas por OCR',
      'Validaciones de ingreso',
      'Estados de autorización o rechazo',
      'Flujos con y sin QR'
    ],
    tablet: true,
    shotAlts: [
      'Control de Acceso Vehicular: pantalla de bienvenida con ingreso por QR o sin QR',
      'Control de Acceso Vehicular: paso 1, escaneo de cédula con OCR (documento de demostración)',
      'Control de Acceso Vehicular: paso 6, captura de placa'
    ],
    extraShots: [
      {
        src: 'assets/img/tesis-rostro.webp',
        alt: 'Control de Acceso Vehicular: paso 2, captura facial (rostro sustituido por una silueta de demostración)',
        label: 'Paso 2 · Rostro'
      },
      {
        src: 'assets/img/tesis-motivo.webp',
        alt: 'Control de Acceso Vehicular: paso 4, motivo de ingreso',
        label: 'Paso 4 · Motivo'
      }
    ],
    shotCap:
      'Capturas reales del prototipo de tesis para tablet en horizontal. La cédula y el rostro se sustituyeron por contenido de demostración · principal: bienvenida · derecha: escaneo de cédula (OCR) y captura de placa.',
    name: 'Control de Acceso Vehicular',
    client: 'Tesis',
    clientFull: 'Universidad de Guayaquil · Tesis',
    type: 'Mobile',
    cat: 'Seguridad · Visión artificial',
    period: 'Proyecto de tesis',
    tech: ['Flutter', 'Dart', 'Provider', 'Mobile Scanner', 'Camera', 'Google ML Kit', 'APIs REST'],
    top: ['Flutter', 'ML Kit', 'OCR'],
    arch: 'Capas separadas: navegación, flujos, captura y servicios',
    short:
      'Prototipo académico: validación de visitantes y vehículos con QR, OCR de cédula, rostro y placas.',
    desc: 'Prototipo móvil de control de acceso para urbanizaciones privadas mediante validación de visitantes y vehículos. Combina lectura de QR, OCR, captura facial y reconocimiento de placas en un flujo de autorización.',
    note: 'Prototipo de tesis universitaria. No se presenta como sistema en producción.',
    parts: ['Proyecto académico'],
    resp: ['Diseño y desarrollo del prototipo como proyecto académico.'],
    repos: [
      {
        label: 'Repositorio',
        url: 'https://github.com/pierorellana/tesis_app'
      }
    ],
    palette: 'forest'
  },
  {
    id: 'conductor',
    shots: [
      'assets/img/conductor-inicio.webp',
      'assets/img/conductor-mi-avance.webp',
      'assets/img/conductor-premios.webp'
    ],
    features: [
      'Consulta y gestión de vehículos',
      'Información de talleres',
      'Servicios',
      'Mantenimientos',
      'Agendamiento de citas',
      'Historial de citas',
      'Premios y puntos'
    ],
    shotAlts: [
      'Conductor Teojama: inicio con puntos, accesos a agendar, código, colisión y premios',
      'Conductor Teojama: mapa de avance con premios desbloqueables',
      'Conductor Teojama: catálogo de premios'
    ],
    shotCap:
      'Capturas reales de Conductor Teojama, con el usuario de prueba sustituido por un nombre ficticio · izquierda: mi avance · centro: inicio · derecha: premios.',
    name: 'Conductor Teojama',
    client: 'Teojama',
    type: 'Mobile',
    cat: 'Servicios automotrices',
    period: 'Jun 2026 — Jul 2026',
    tech: ['Flutter', 'Dart', 'APIs REST', 'Firebase Messaging'],
    top: ['Flutter', 'Firebase', 'APIs REST'],
    arch: 'Modular',
    short:
      'Servicios y gestión de vehículos para conductores: talleres, mantenimientos, citas y puntos.',
    desc: 'Aplicación móvil para conductores y clientes de Teojama, centrada en servicios y gestión de vehículos.',
    parts: ['Desarrollo de funcionalidades', 'Integraciones'],
    resp: [
      'Participación en el desarrollo de funcionalidades de la aplicación.',
      'Integración con servicios.'
    ],
    palette: 'champagne'
  },
  {
    id: 'portalteojama',
    features: [
      'Usuarios',
      'Vehículos',
      'Puntos',
      'Premios',
      'Cupones',
      'Proveedores',
      'Talleres',
      'Citas',
      'Anuncios',
      'Notificaciones'
    ],
    featLabel: 'Módulos',
    name: 'Portal Administrativo',
    client: 'Teojama',
    type: 'Web',
    cat: 'Administración empresarial',
    period: 'May 2026 — Jul 2026',
    tech: ['React', 'TypeScript', 'Tailwind CSS'],
    top: ['React', 'TypeScript', 'Tailwind CSS'],
    arch: 'Modular por funcionalidades y por capas',
    short:
      'Panel web para administrar usuarios, vehículos, puntos, premios, cupones, talleres, citas y más.',
    desc: 'Portal web administrativo orientado a la gestión de procesos y servicios de Teojama.',
    parts: ['Desarrollo de funcionalidades', 'Frontend'],
    resp: [
      'Participación en el desarrollo de funcionalidades del sistema administrativo.',
      'Desarrollo de componentes del frontend.'
    ],
    palette: 'sage'
  },
  {
    id: 'portalsweaden',
    shots: ['assets/img/portal-inspecciones.webp'],
    features: [
      'Solicitudes de inspección',
      'Bandejas de trabajo',
      'Calendarios',
      'Gestión de usuarios',
      'Roles y permisos',
      'Ubicaciones'
    ],
    shotAlts: [
      'Portal de Inspecciones: filtros de solicitudes, indicadores por estado y bandeja de solicitudes de inspección'
    ],
    webDetails: [
      {
        src: 'assets/img/portal-filtros.webp',
        width: 1798,
        height: 298,
        alt: 'Detalle: panel de filtros por solicitud, cliente y rango de fechas',
        label: 'Filtros de solicitudes'
      },
      {
        src: 'assets/img/portal-bandeja.webp',
        width: 1798,
        height: 484,
        alt: 'Detalle: bandeja de solicitudes con estados, acciones y gestiones',
        label: 'Bandeja de solicitudes'
      }
    ],
    shotCap:
      'Captura real del Portal de Inspecciones, con clientes, identificaciones, placas, ejecutivos e inspectores sustituidos por datos ficticios. Abajo, dos acercamientos de la misma pantalla; pulsa la captura para verla a tamaño completo.',
    name: 'Portal de Inspecciones',
    client: 'Sweaden',
    type: 'Web',
    cat: 'Operaciones empresariales',
    period: 'May 2026 — Actualidad',
    fs: true,
    tech: ['Angular 20', 'TypeScript', 'Angular Material', 'RxJS', 'APIs REST', 'JWT'],
    top: ['Angular 20', 'RxJS', 'Material'],
    arch: 'Modular',
    short:
      'Portal administrativo para solicitudes de inspección, bandejas de trabajo, calendarios, roles y ubicaciones.',
    desc: 'Portal administrativo web para gestionar solicitudes y procesos relacionados con inspecciones vehiculares.',
    parts: ['Desarrollo de funcionalidades', 'Mantenimiento evolutivo', 'Participación en backend'],
    resp: [
      'Participación en el desarrollo y mantenimiento del sistema web.',
      'Desarrollo de funcionalidades administrativas del portal.'
    ],
    be: {
      tech: ['PHP 8.3', 'Laravel Lumen 10', 'MySQL', 'JWT', 'Docker'],
      text: 'Participación en la API de inspecciones vehiculares del ecosistema, que cubre:',
      items: [
        'Solicitudes',
        'Clientes',
        'Vehículos',
        'Asignación de inspectores',
        'Estados',
        'Bitácoras'
      ],
      scope: 'Trabajo backend, diferenciado del frontend del portal.'
    },
    fsLine: 'Angular + Laravel Lumen (participación)',
    rows: [
      {
        label: 'Frontend',
        nodes: [{ t: 'Angular 20', s: 'Angular Material · RxJS · JWT' }]
      },
      {
        label: 'API del ecosistema',
        con: 'Mismo ecosistema · relación directa no documentada',
        eco: true,
        nodes: [
          { t: 'PHP 8.3 · Lumen 10', s: 'JWT · Docker' },
          { t: 'MySQL', s: 'Persistencia' }
        ]
      }
    ],
    diagCap: 'Frontend y API como piezas del mismo ecosistema de inspecciones.',
    rel: {
      id: 'sweaden',
      text: 'Comparte dominio con la app móvil Sweaden Inspección. No se afirma que ambos compartan los mismos módulos.'
    },
    palette: 'warm'
  }
];

/** Rellena los valores por defecto que el prototipo aplicaba a cada proyecto. */
const normalize = ({ palette, ...project }) => ({
  shots: [],
  features: [],
  featLabel: 'Funcionalidades',
  ...project,
  ...PALETTES[palette]
});

export const projects = RAW_PROJECTS.map(normalize);

export const projectById = (id) => projects.find((project) => project.id === id);
