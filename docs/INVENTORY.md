# Inventario del prototipo

Resultado del análisis de `portafolio-pierre-orellana (1).zip` y `portafolio-pierre-orellana (1).html`
antes de implementar. Todo lo listado está implementado y verificado (ver [VALIDATION.md](VALIDATION.md)).

## Archivos de origen

| Elemento | Detalle |
|---|---|
| `index.html` (ZIP) | Página + dos componentes registrados como cadenas: **Main** (plantilla, estilos y lógica) y **Phone** (mockup de teléfono) |
| `assets/js/runtime.js` | Motor de plantillas (`{{ }}`, `sc-for`, `sc-if`, `dc-import`) y reconciliación del DOM |
| `assets/fonts/` | Anton 400 · Poppins 300/400/500/600 — `latin` y `latin-ext` (10 archivos `woff2`) |
| `assets/img/` | 42 capturas anonimizadas + foto de «Sobre mí» (`webp`) |
| HTML independiente | Mismo contenido con fuentes e imágenes en Base64 |

**Comparación ZIP ↔ HTML independiente:** idénticos. Mismas plantillas (Main y Phone), mismo runtime
(solo difiere un salto de línea final), mismo CSS base y metadatos; las 10 fuentes y las 42 imágenes
incrustadas en Base64 coinciden byte a byte con los archivos del ZIP. No hubo inconsistencias que resolver.

## Componentes y secciones

| Área | Elementos |
|---|---|
| Global | Textura de grano (SVG `feTurbulence`), contenedor centrado (máx. 1320 px), titulares Anton en mayúsculas, texto de contorno, revelado al entrar en pantalla |
| Cabecera | Monograma «PO» + nombre (enlace a inicio) |
| Hero | Rol «MOBILE DEVELOPER & Software Engineer» (texto descifrado), nombre gigante en dos líneas con máscara, escenario 3D (placas, sombra, teléfono flotante, 3 chips con profundidad), párrafo con rotador de tecnologías, CTAs (primario con flecha, fantasma, enlace de texto), 3 cifras con contador |
| 01 Proyectos | Filtro segmentado Todos/Mobile/Web con contadores · «Destacados» (4 tarjetas en patrón ancha/estrecha/estrecha/ancha, dos teléfonos decorativos, etiqueta «Mobile + Backend», estado vacío) · «Más proyectos» (11 tarjetas compactas: teléfono, tablet o navegador; insignias Demo/Tesis/Full Stack) |
| Detalle de proyecto | Overlay + hoja con barra fija (volver, `NN / 15`, anterior, siguiente, cerrar), cabecera con chips y ficha, **galería** (3 teléfonos · tablet con laterales y tira · marco web con acercamientos · navegador genérico), pie de capturas, bloques: Descripción, Funcionalidades/Capacidades/Módulos, SDK nativo (2 plataformas), Mi participación, Stack y arquitectura (+ diagrama), Backend relacionado, Otra iniciativa, Relacionado, Repositorios, «Siguiente proyecto» |
| 02 Experiencia | Línea de tiempo con 3 entradas (Viamatica, Telconet, Universidad de Guayaquil), píldoras de tecnología y botones a los casos de estudio |
| 03 Stack | 5 pestañas (Mobile, Web, Backend, Bases de datos, Arquitectura y herramientas), panel con fichas y contador «En N proyectos» calculado desde el catálogo |
| 04 Sobre mí | Fotografía, texto destacado con subrayado animado, sectores, 3 principios |
| 05 Contacto | Título gigante, botón «Copiar correo» con confirmación, enlace `mailto`, LinkedIn, GitHub, Currículum (pendiente), pie de página |
| Dock | 6 enlaces de sección + GitHub; indicador de sección activa, tooltips, efecto lupa con puntero, versión móvil a ancho completo |

## Proyectos (15)

Destacados: Star Circle · Servientrega Courier · Solca App · ASUR App.
Más proyectos: Sweaden Inspección · Servientrega Retail · IPAC App · Nuvei SDK · TelcoAI · BInova ·
Safe Entry Visitantes · Control de Acceso Vehicular (tablet) · Conductor Teojama ·
Portal Administrativo (web) · Portal de Inspecciones (web).

## Animaciones

| Nombre | Uso |
|---|---|
| `pulse` | Anillo del punto de disponibilidad (`.status-dot`; el marcador no se renderiza en la versión final del prototipo) |
| `rise` | Entrada de las dos líneas del nombre |
| `fadeIn` | Rol «Software Engineer», escenario del hero y bloque inferior del hero |
| `float` | Flotación continua del teléfono del hero (8 s, infinita) |
| `cardIn` | Entrada escalonada de tarjetas destacadas y compactas |
| `chipIn` / `chipIn2` | Fichas del Stack (se alternan para reiniciar al cambiar de pestaña) |
| `dockIn` / `dockInM` | Entrada del dock (escritorio / móvil) |
| `ovIn` / `ovOut` | Fondo del overlay al abrir / cerrar |
| `sheetIn` / `sheetOut` | Hoja del detalle al abrir / cerrar |
| `swapIn` / `swapIn2` | Cambio de contenido al navegar entre proyectos (se alternan) |
| `galIn` | Entrada de las galerías (teléfonos, tablet, navegador) |

Además: transiciones de hover (tarjetas, títulos con relleno, botones, dock, fichas…), revelado con desenfoque
(`.reveal`), subrayado «marcador» de «Sobre mí», y animaciones JavaScript: texto descifrado (45 ms), contadores
(`requestAnimationFrame`, ease-out cúbico), rotador (2,6 s) e inclinación 3D por puntero.

## Responsive

Breakpoints `max-width` originales: **1080 px**, **720 px**, **420 px**. Reglas `@media (hover: hover)` (efecto lupa
del dock) y `@media (hover: none)` (etiqueta «Ampliar» siempre visible). `prefers-reduced-motion` desactiva
animaciones y transiciones y muestra todo en su estado final.
