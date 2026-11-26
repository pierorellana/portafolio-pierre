(()=>{var m=(e,a=document)=>a.querySelector(e),C=(e,a=document)=>Array.from(a.querySelectorAll(e));function y(e,a,t,i){return e.addEventListener(a,t,i),()=>e.removeEventListener(a,t,i)}function T(){let e=[];return{add(a){return e.push(a),a},dispose(){for(;e.length;)e.pop()()}}}var E={email:"pierorellanao6@gmail.com",heroCode:"MOBILE DEVELOPER",yearsOfExperience:4,sectionIds:["inicio","proyectos","experiencia","stack","sobre","contacto"]};var _e={forest:{surface:"#283B32",accent:"#BDA989",screen:"#1B2620",ink:"#ECE6DC"},carbon:{surface:"#222321",accent:"#9DB5A4",screen:"#191A18",ink:"#ECE6DC"},champagne:{surface:"#BDA989",accent:"#283B32",screen:"#ECE6DC",ink:"#151515"},sage:{surface:"#40584A",accent:"#ECE6DC",screen:"#2E4237",ink:"#ECE6DC"},warm:{surface:"#2B2925",accent:"#BDA989",screen:"#1D1C19",ink:"#ECE6DC"}},Pe=[{id:"starcircle",shots:["assets/img/sc-inicio-anon.webp","assets/img/sc-bienvenida-anon.webp","assets/img/sc-citas-anon.webp"],features:["Autenticaci\xF3n mediante OTP","Gesti\xF3n de perfiles","Sistema de puntos","Beneficios y recompensas","Canje y validaci\xF3n con c\xF3digos QR","Programa de referidos","Agendamiento de citas","Promociones","Historial de servicios","Notificaciones push","Localizaci\xF3n","Asistente conversacional Teo"],shotAlts:["Star Circle: inicio con puntos acumulados, progreso al gran premio y veh\xEDculos","Star Circle: pantalla de bienvenida al programa","Star Circle: agendamiento de citas con veh\xEDculo, taller, fecha, hora y servicio"],shotCap:"Capturas reales de Star Circle \xB7 izquierda: bienvenida \xB7 centro: inicio, puntos y veh\xEDculos \xB7 derecha: agendamiento de citas.",name:"Star Circle",client:"Teojama",type:"Mobile",cat:"Fidelizaci\xF3n y recompensas",period:"Ago 2026 \u2014 Actualidad",featured:!0,fs:!0,tech:["Flutter","Dart","Provider","Firebase Cloud Messaging","APIs REST","HTTP"],top:["Flutter","Node.js","PostgreSQL"],arch:"Modular",short:"App de fidelizaci\xF3n para clientes de Teojama: puntos, recompensas, canjes con QR, citas y el asistente conversacional Teo.",desc:"Aplicaci\xF3n m\xF3vil de fidelizaci\xF3n de clientes desarrollada para Teojama, orientada a gestionar beneficios, recompensas, servicios y experiencias relacionadas con sus clientes y veh\xEDculos. Particip\xE9 tanto en la app como en el backend del ecosistema.",parts:["Desarrollo de funcionalidades","Integraciones","Participaci\xF3n en backend"],resp:["Desarrollo de funcionalidades m\xF3viles con Flutter.","Integraci\xF3n de APIs REST y gesti\xF3n de estados.","Validaciones funcionales y participaci\xF3n en pruebas de extremo a extremo.","Participaci\xF3n en el desarrollo del backend del ecosistema Star Circle."],be:{tech:["Node.js","TypeScript","Express","PostgreSQL","Prisma"],text:"API modular para autenticaci\xF3n, usuarios, veh\xEDculos, puntos, recompensas, talleres, citas, archivos y notificaciones. Implementamos reglas de negocio, persistencia, contratos HTTP, manejo de errores y pruebas unitarias.",items:[],scope:"Arquitectura h\xEDbrida: hexagonal para el dominio, por capas para m\xF3dulos CRUD."},fsLine:"Flutter + Node.js + PostgreSQL",rows:[{label:"App m\xF3vil",nodes:[{t:"Flutter \xB7 Dart",s:"Provider \xB7 arquitectura modular \xB7 FCM"}]},{label:"Backend del ecosistema",con:"APIs REST \xB7 HTTP",nodes:[{t:"API Node.js",s:"Express \xB7 TypeScript \xB7 hexagonal + capas"},{t:"PostgreSQL",s:"Prisma"}]}],diagCap:"Relaci\xF3n entre la app y sus servicios, seg\xFAn la documentaci\xF3n del proyecto.",palette:"forest"},{id:"courier",shots:["assets/img/sv-home.webp","assets/img/sv-login.webp","assets/img/sv-recoleccion.webp"],features:["Procesamiento de gu\xEDas","Consulta y sincronizaci\xF3n de informaci\xF3n","Persistencia local","Soporte para conectividad limitada","Lectura de c\xF3digos QR y de barras","Geolocalizaci\xF3n","Notificaciones","Procesos en segundo plano","Seguimiento de errores y estabilidad"],featLabel:"Capacidades",shotAlts:["Servientrega Courier: inicio con consulta de gu\xEDa y resumen de distribuci\xF3n y recolecci\xF3n","Servientrega Courier: pantalla de inicio de sesi\xF3n","Servientrega Courier: recolecci\xF3n, ingreso de placa"],shotCap:"Capturas reales de Servientrega Courier \xB7 izquierda: inicio de sesi\xF3n \xB7 centro: inicio con consulta de gu\xEDa y resumen operativo \xB7 derecha: recolecci\xF3n, ingreso de placa.",name:"Servientrega Courier",client:"Servientrega",type:"Mobile",cat:"Log\xEDstica",period:"Mar 2026 \u2014 Actualidad",featured:!0,tech:["Flutter","Dart","APIs REST","Firebase Cloud Messaging","Firebase Crashlytics","ObjectBox","Geolocalizaci\xF3n","Lectura QR / c\xF3digos de barras","Tareas en segundo plano"],top:["Flutter","ObjectBox","Crashlytics"],arch:"Modular",short:"Operaci\xF3n log\xEDstica y procesamiento de gu\xEDas, con persistencia local para trabajar con conectividad limitada.",desc:"Aplicaci\xF3n m\xF3vil orientada a operaciones log\xEDsticas y procesamiento de gu\xEDas, dise\xF1ada para apoyar las actividades operativas de Servientrega. Sincroniza informaci\xF3n, persiste datos localmente y sigue funcionando cuando la conectividad es limitada.",parts:["Desarrollo de funcionalidades","Correcci\xF3n de incidencias","Mantenimiento evolutivo"],resp:["Implementaci\xF3n de correcciones y nuevas funcionalidades.","Mejoras de sincronizaci\xF3n.","Resoluci\xF3n de incidencias.","Optimizaci\xF3n de la estabilidad operativa."],palette:"carbon"},{id:"solca",shots:["assets/img/solca-inicio.webp","assets/img/solca-citas.webp","assets/img/solca-examenes.webp"],features:["Gesti\xF3n de citas m\xE9dicas","Consulta de informaci\xF3n de citas","Componentes de interfaz para servicios m\xE9dicos","Integraci\xF3n con APIs REST"],shotAlts:["Solca App: inicio con accesos a pr\xF3ximas citas, resultados de ex\xE1menes, historia cl\xEDnica, proformas y certificados","Solca App: listado de agendamientos m\xE9dicos","Solca App: listado de tipos de ex\xE1menes"],shotCap:"Capturas reales de Solca App, con datos personales sustituidos por datos ficticios \xB7 izquierda: agendamientos \xB7 centro: inicio \xB7 derecha: ex\xE1menes.",name:"Solca App",client:"SOLCA",type:"Mobile",cat:"Salud",period:"Dic 2023 \u2014 Actualidad",featured:!0,tech:["Flutter","Dart","APIs REST"],top:["Flutter","Dart","APIs REST"],arch:"Modular",short:"Consulta y gesti\xF3n de citas m\xE9dicas para los servicios de salud de SOLCA.",desc:"Aplicaci\xF3n m\xF3vil de servicios de salud enfocada en facilitar la consulta y gesti\xF3n de citas m\xE9dicas.",parts:["Desarrollo de funcionalidades","Mantenimiento evolutivo","Correcci\xF3n de incidencias"],resp:["Desarrollo de funcionalidades y componentes de interfaz para la gesti\xF3n de citas.","Mantenimiento evolutivo.","Resoluci\xF3n de incidencias.","Mejoras de experiencia de usuario."],be:{tech:["ASP.NET Core"],text:"Participaci\xF3n en servicios ASP.NET Core dentro del ecosistema SOLCA.",items:[],scope:"Participaci\xF3n en servicios; sin m\xE1s detalle documentado."},fsLine:"Flutter + ASP.NET Core (participaci\xF3n)",ex:{title:"Aplicaci\xF3n M\xF3vil \u2014 Cl\xEDnica Privada SOLCA",period:"Desde noviembre 2026",text:"Iniciativa distinta dentro del ecosistema SOLCA, documentada por separado. Sus funcionalidades no forman parte de Solca App. Contempla:",items:["Autenticaci\xF3n","Perfiles","Dependientes","Citas","Campa\xF1as","Servicios","Notificaciones","Facturaci\xF3n","Pagos","Transacciones"]},palette:"champagne"},{id:"asur",shots:["assets/img/asur-inicio.webp","assets/img/asur-viajes.webp","assets/img/asur-estadisticas.webp"],shotAlts:["ASUR App: inicio con bot\xF3n Necesito ayuda","ASUR App: veh\xEDculo asegurado y listado de viajes","ASUR App: estad\xEDsticas anuales y semanales de distancia y tiempo"],shotCap:"Capturas reales de ASUR App, con datos del asegurado, veh\xEDculo y viajes sustituidos por datos ficticios \xB7 izquierda: mis viajes \xB7 centro: inicio \xB7 derecha: estad\xEDsticas de conducci\xF3n.",name:"ASUR App",client:"Aseguradora del Sur",type:"Mobile",cat:"Seguros",period:"Ene 2024 \u2014 Actualidad",featured:!0,fs:!0,tech:["Flutter","Dart","Firebase","APIs REST","WebSockets"],top:["Flutter","WebSockets","Node.js"],arch:"Clean Architecture",short:"App del ecosistema de Aseguradora del Sur: mantenimiento evolutivo, integraciones y participaci\xF3n en una API del ecosistema.",desc:"Aplicaci\xF3n m\xF3vil del ecosistema tecnol\xF3gico de Aseguradora del Sur, orientada a procesos y servicios del sector asegurador. Mi trabajo se centra en mantener y hacer evolucionar un producto en uso, y en los servicios que lo rodean.",parts:["Mantenimiento evolutivo","Correcci\xF3n de incidencias","Desarrollo de funcionalidades","Integraciones","Participaci\xF3n en backend"],resp:["Mantenimiento evolutivo de la aplicaci\xF3n.","Correcci\xF3n de incidencias.","Desarrollo y mejora de funcionalidades.","Soporte de procesos internos.","Integraci\xF3n y mantenimiento de servicios."],be:{tech:["TypeScript","Node.js","Express","TypeORM","Oracle","MongoDB","Redis","Socket.IO","JWT","Axios"],text:"Participaci\xF3n en el desarrollo y mantenimiento de una API REST del ecosistema para la gesti\xF3n de:",items:["Asistencias","Siniestros","Zonas de cobertura","Notificaciones","Reportes"],scope:"Funciones de la API, no atribuidas a la app m\xF3vil."},fsLine:"Flutter + Node.js (participaci\xF3n en API)",rows:[{label:"App m\xF3vil",nodes:[{t:"Flutter \xB7 Dart",s:"Clean Architecture \xB7 Firebase \xB7 WebSockets"}]},{label:"API del ecosistema",con:"Mismo ecosistema \xB7 relaci\xF3n directa no documentada",eco:!0,nodes:[{t:"API REST Node.js",s:"Express \xB7 TypeORM \xB7 Socket.IO \xB7 JWT"},{t:"Datos",s:"Oracle \xB7 MongoDB \xB7 Redis"}]}],diagCap:"App y API se muestran como piezas del mismo ecosistema, sin afirmar qu\xE9 funciones de la API consume la app.",palette:"sage"},{id:"sweaden",shots:["assets/img/sweaden-inicio.webp","assets/img/sweaden-bandeja.webp","assets/img/sweaden-video.webp"],shotAlts:["Sweaden Inspecci\xF3n: inicio con tareas de inspecci\xF3n y modo offline","Sweaden Inspecci\xF3n: bandeja de entrada con solicitudes pendientes","Sweaden Inspecci\xF3n: video inspecci\xF3n del veh\xEDculo"],shotCap:"Capturas reales de la app Sweaden Inspecci\xF3n, con inspector, clientes, placas, direcciones, tel\xE9fonos y usuario sustituidos por datos ficticios \xB7 izquierda: bandeja de entrada \xB7 centro: inicio \xB7 derecha: video inspecci\xF3n.",name:"Sweaden Inspecci\xF3n",client:"Sweaden",type:"Mobile",cat:"Inspecciones vehiculares",period:"Jul 2023 \u2014 Actualidad",tech:["Flutter","Dart","APIs REST","Firebase Crashlytics","Firebase Cloud Messaging","Servicios en segundo plano"],top:["Flutter","Crashlytics","FCM"],arch:"Modular",short:"Gesti\xF3n de solicitudes de inspecci\xF3n vehicular y soporte de procesos operativos de inspecci\xF3n.",desc:"Aplicaci\xF3n m\xF3vil orientada a la gesti\xF3n de solicitudes de inspecci\xF3n vehicular y al soporte de procesos operativos de inspecci\xF3n.",parts:["Mantenimiento evolutivo","Correcci\xF3n de incidencias","Soporte funcional"],resp:["Implementaci\xF3n de mejoras.","Mantenimiento de la aplicaci\xF3n.","Correcci\xF3n de incidencias.","Soporte funcional."],rel:{id:"portalsweaden",text:"Comparte dominio con el Portal de Inspecciones de Sweaden. No se afirma que ambos compartan los mismos m\xF3dulos."},palette:"forest"},{id:"retail",shots:["assets/img/retail-inicio.webp","assets/img/retail-envio-internacional.webp","assets/img/retail-agencias.webp"],shotAlts:["Servientrega Retail: inicio con accesos a rastrear, cotizar y recolecci\xF3n","Servientrega Retail: formulario de env\xEDo internacional","Servientrega Retail: listado de agencias"],shotCap:"Capturas reales de Servientrega Retail, con el nombre del usuario sustituido \xB7 izquierda: env\xEDo internacional \xB7 centro: inicio \xB7 derecha: mis agencias.",name:"Servientrega Retail",client:"Servientrega",type:"Mobile",cat:"Log\xEDstica y comercio",period:"Abr 2026 \u2014 Actualidad",tech:["Flutter","Dart","GetX","APIs REST"],top:["Flutter","GetX","APIs REST"],arch:"Modular",short:"Modernizaci\xF3n de una app existente: actualizaci\xF3n de Flutter, refactorizaci\xF3n y estabilidad.",desc:"Aplicaci\xF3n m\xF3vil de Servientrega sobre la que realic\xE9 tareas de modernizaci\xF3n tecnol\xF3gica y mantenimiento. Mi trabajo se centr\xF3 en actualizar y estabilizar la aplicaci\xF3n existente.",parts:["Refactorizaci\xF3n","Mantenimiento evolutivo","Correcci\xF3n de incidencias"],resp:["Actualizaci\xF3n de versi\xF3n de Flutter.","Refactorizaci\xF3n de la aplicaci\xF3n.","Resoluci\xF3n de incidencias.","Correcciones de compatibilidad.","Mejoras de estabilidad."],palette:"carbon"},{id:"ipac",shots:["assets/img/ipac-inicio.webp","assets/img/ipac-menu.webp","assets/img/ipac-agenda.webp"],features:["Gesti\xF3n de actividades","Registro y consulta de asistencias","Gesti\xF3n de calificaciones"],shotAlts:["IPAC App: inicio con atenci\xF3n a padres, tareas, comunicaciones y circulares","IPAC App: men\xFA de m\xF3dulos acad\xE9micos","IPAC App: agenda con tareas por asignatura"],shotCap:"Capturas reales de IPAC App, con estudiante y docente sustituidos por datos ficticios \xB7 izquierda: men\xFA de m\xF3dulos \xB7 centro: inicio \xB7 derecha: agenda de tareas.",name:"IPAC App",client:"IPAC",type:"Mobile",cat:"Educaci\xF3n",period:"Feb 2024 \u2014 Abr 2024",tech:["Flutter","Dart","APIs REST","Firebase Messaging"],top:["Flutter","Firebase","APIs REST"],arch:"Modular",short:"Gesti\xF3n de actividades, asistencias y calificaciones acad\xE9micas.",desc:"Aplicaci\xF3n m\xF3vil orientada a la gesti\xF3n de informaci\xF3n y actividades acad\xE9micas.",parts:["Actualizaci\xF3n integral","Desarrollo de funcionalidades"],resp:["Actualizaci\xF3n integral de la aplicaci\xF3n.","Desarrollo de m\xF3dulos de procesos acad\xE9micos."],palette:"champagne"},{id:"nuvei",name:"Nuvei SDK",client:"Nuvei",type:"Mobile",cat:"Pagos \xB7 SDK nativo",period:"Ene 2026 \u2014 Mar 2026",platform:"Android \xB7 iOS (nativo)",tech:["Java","Swift","SwiftUI","UIKit"],top:["Java","Swift","SwiftUI"],arch:"No documentada",techLabel:"Lenguajes y UI",short:"SDKs nativos de pagos para Android (Java) e iOS (Swift, SwiftUI, UIKit). Experiencia nativa fuera de Flutter.",desc:"Desarrollo y mantenimiento de SDKs nativos que permiten integrar pagos con Nuvei en aplicaciones Android e iOS. Una misma experiencia de producto, resuelta con las herramientas nativas de cada plataforma.",platforms:[{name:"Android",label:"Capacidades documentadas",tech:["Java","Android SDK","Retrofit","OkHttp","Gson","REST / JSON"],items:["Registro, consulta y eliminaci\xF3n de tarjetas","Validaci\xF3n de informaci\xF3n","Escaneo de tarjetas","Manejo de respuestas transaccionales","Callbacks","Ambientes de prueba y producci\xF3n"]},{name:"iOS",label:"Componentes nativos",tech:["Swift","SwiftUI","UIKit","URLSession","Codable","REST / JSON","Vision / VisionKit","WebKit"],items:["Pagos digitales","Formularios de tarjetas","Escaneo mediante c\xE1mara","Manejo de respuestas","Autenticaci\xF3n 3-D Secure"]}],parts:["Desarrollo nativo Android","Desarrollo nativo iOS","Mantenimiento evolutivo"],resp:["Android: participaci\xF3n en el desarrollo y mantenimiento del SDK nativo para integraci\xF3n de pagos.","iOS: participaci\xF3n en componentes nativos de pagos, formularios de tarjeta, escaneo con c\xE1mara y 3-D Secure."],palette:"warm"},{id:"telcoai",shots:["assets/img/telcoai-dispositivos.webp","assets/img/telcoai-alertas.webp","assets/img/telcoai-rostros.webp"],features:["Visualizaci\xF3n de c\xE1maras","Control de c\xE1maras PTZ","Repositorios de reconocimiento facial","Informaci\xF3n LPR (reconocimiento de placas)","Funcionalidades de seguridad para nodos"],shotAlts:["TelcoAI: listado de dispositivos de videovigilancia","TelcoAI: \xFAltimas alertas de videoanal\xEDtica","TelcoAI: repositorio de rostros de inter\xE9s"],shotCap:"Capturas reales de TelcoAI. Por seguridad, el video, las miniaturas y los rostros se sustituyeron por im\xE1genes de demostraci\xF3n, y los nombres de c\xE1maras y nodos por nombres ficticios \xB7 izquierda: alertas \xB7 centro: dispositivos \xB7 derecha: repositorio de rostros.",name:"TelcoAI",client:"Telconet",type:"Mobile",cat:"Seguridad y videoanal\xEDtica",period:"Jun 2025 \u2014 Mar 2026",tech:["Flutter","Dart"],top:["Flutter","Dart","PTZ \xB7 LPR"],arch:"Modular",short:"Monitoreo y control de c\xE1maras de seguridad con PTZ, reconocimiento facial y LPR. Desarrollada desde cero.",desc:"Aplicaci\xF3n m\xF3vil desarrollada desde cero para el monitoreo, la visualizaci\xF3n y el control de c\xE1maras de seguridad.",parts:["Desarrollo desde cero","Integraciones","Correcci\xF3n de incidencias"],resp:["Desarrollo desde cero de la aplicaci\xF3n y sus funcionalidades principales.","Correcciones, integraciones y validaciones."],palette:"carbon"},{id:"binova",shots:["assets/img/binova-inicio.webp","assets/img/binova-transferencia.webp","assets/img/binova-tarjetas.webp"],features:["Autenticaci\xF3n y gesti\xF3n de sesi\xF3n","Integraci\xF3n biom\xE9trica","Dashboard financiero","Consulta de cuentas y movimientos","Transferencias, pagos y recargas (demo)","Tarjetas virtuales","L\xEDmites y estados de tarjetas","Manejo de carga, errores y conectividad","Cach\xE9 local","Animaciones y componentes interactivos"],shotAlts:["BInova: inicio con saldo total, accesos r\xE1pidos y productos (datos de demostraci\xF3n)","BInova: transferencia realizada con estado completado","BInova: tarjetas apiladas con tarjeta virtual activa"],shotCap:"Capturas reales de BInova, proyecto de prueba t\xE9cnica con datos de demostraci\xF3n; el titular se sustituy\xF3 por un nombre ficticio \xB7 izquierda: transferencia realizada \xB7 centro: inicio \xB7 derecha: tarjetas.",name:"BInova",client:"Proyecto personal",clientFull:"Prueba t\xE9cnica \xB7 proyecto personal",type:"Mobile",cat:"Tecnolog\xEDa financiera \xB7 Demo",period:"Prueba t\xE9cnica",fs:!0,tech:["Flutter","Dart","Provider","APIs REST"],top:["Flutter","NestJS","PostgreSQL"],arch:"Clean Architecture",short:"Banca m\xF3vil de demostraci\xF3n: sesi\xF3n con biometr\xEDa, tarjetas virtuales y operaciones demo. App y API propias.",desc:"Aplicaci\xF3n bancaria de demostraci\xF3n que presenta una experiencia financiera m\xF3vil moderna con autenticaci\xF3n, gesti\xF3n de productos, operaciones y tarjetas virtuales. La uso para mostrar arquitectura, dise\xF1o UI/UX, seguridad de sesi\xF3n y desarrollo full stack.",note:"Proyecto de demostraci\xF3n / prueba t\xE9cnica. No es una aplicaci\xF3n bancaria comercial.",parts:["Prueba t\xE9cnica","App y API propias"],resp:["App Flutter con Clean Architecture y Provider.","API con NestJS, Prisma y PostgreSQL."],be:{tech:["NestJS","TypeScript","Prisma","PostgreSQL"],text:"API modular con autenticaci\xF3n, movimientos, operaciones de demostraci\xF3n, tarjetas, preferencias y notificaciones.",items:[],scope:"Backend del proyecto de demostraci\xF3n."},fsLine:"Flutter + NestJS + PostgreSQL",rows:[{label:"App m\xF3vil",nodes:[{t:"Flutter \xB7 Dart",s:"Clean Architecture \xB7 Provider \xB7 cach\xE9 local"}]},{label:"API",con:"APIs REST",nodes:[{t:"NestJS",s:"TypeScript \xB7 API modular"},{t:"PostgreSQL",s:"Prisma"}]}],diagCap:"Seg\xFAn los repositorios binova_app y api_binova.",repos:[{label:"Repositorio app",url:"https://github.com/pierorellana/binova_app"},{label:"Repositorio API",url:"https://github.com/pierorellana/api_binova"}],palette:"sage"},{id:"safeentry",shots:["assets/img/safeentry-visitas.webp","assets/img/safeentry-qr.webp","assets/img/safeentry-lista-negra.webp"],features:["Gesti\xF3n de visitas","Autorizaciones de ingreso con c\xF3digos QR","Integraci\xF3n de reconocimiento facial","Comunicaci\xF3n con servicios backend","Notificaciones"],shotAlts:["Safe Entry Visitantes: listado de visitas con estados autorizado y negado","Safe Entry Visitantes: preautorizaci\xF3n de ingreso con c\xF3digo QR de demostraci\xF3n","Safe Entry Visitantes: lista negra de personas"],shotCap:"Capturas reales de Safe Entry Visitantes, con personas, identificadores y ubicaci\xF3n sustituidos por datos ficticios; el QR es de demostraci\xF3n y no tiene validez \xB7 izquierda: preautorizaci\xF3n por QR \xB7 centro: visitas \xB7 derecha: lista negra.",name:"Safe Entry Visitantes",client:"Telconet",type:"Mobile",cat:"Control de acceso",period:"May 2024 \u2014 Jul 2024",tech:["Flutter","Dart","APIs REST","Firebase Messaging"],top:["Flutter","QR","Facial"],arch:"Modular",short:"Gesti\xF3n de visitantes en urbanizaciones privadas con autorizaciones QR y reconocimiento facial.",desc:"Aplicaci\xF3n m\xF3vil desarrollada desde cero para la gesti\xF3n de visitantes en urbanizaciones privadas.",parts:["Desarrollo desde cero"],resp:["Desarrollo desde cero de la aplicaci\xF3n y sus funcionalidades principales."],palette:"warm"},{id:"tesis",shots:["assets/img/tesis-inicio.webp","assets/img/tesis-cedula.webp","assets/img/tesis-placa.webp"],features:["Lectura y validaci\xF3n de c\xF3digos QR","OCR de documentos de identidad","Captura y procesamiento facial","Registro de destino y motivo de visita","Flujo de autorizaci\xF3n","Reconocimiento de placas por OCR","Validaciones de ingreso","Estados de autorizaci\xF3n o rechazo","Flujos con y sin QR"],tablet:!0,shotAlts:["Control de Acceso Vehicular: pantalla de bienvenida con ingreso por QR o sin QR","Control de Acceso Vehicular: paso 1, escaneo de c\xE9dula con OCR (documento de demostraci\xF3n)","Control de Acceso Vehicular: paso 6, captura de placa"],extraShots:[{src:"assets/img/tesis-rostro.webp",alt:"Control de Acceso Vehicular: paso 2, captura facial (rostro sustituido por una silueta de demostraci\xF3n)",label:"Paso 2 \xB7 Rostro"},{src:"assets/img/tesis-motivo.webp",alt:"Control de Acceso Vehicular: paso 4, motivo de ingreso",label:"Paso 4 \xB7 Motivo"}],shotCap:"Capturas reales del prototipo de tesis para tablet en horizontal. La c\xE9dula y el rostro se sustituyeron por contenido de demostraci\xF3n \xB7 principal: bienvenida \xB7 derecha: escaneo de c\xE9dula (OCR) y captura de placa.",name:"Control de Acceso Vehicular",client:"Tesis",clientFull:"Universidad de Guayaquil \xB7 Tesis",type:"Mobile",cat:"Seguridad \xB7 Visi\xF3n artificial",period:"Proyecto de tesis",tech:["Flutter","Dart","Provider","Mobile Scanner","Camera","Google ML Kit","APIs REST"],top:["Flutter","ML Kit","OCR"],arch:"Capas separadas: navegaci\xF3n, flujos, captura y servicios",short:"Prototipo acad\xE9mico: validaci\xF3n de visitantes y veh\xEDculos con QR, OCR de c\xE9dula, rostro y placas.",desc:"Prototipo m\xF3vil de control de acceso para urbanizaciones privadas mediante validaci\xF3n de visitantes y veh\xEDculos. Combina lectura de QR, OCR, captura facial y reconocimiento de placas en un flujo de autorizaci\xF3n.",note:"Prototipo de tesis universitaria. No se presenta como sistema en producci\xF3n.",parts:["Proyecto acad\xE9mico"],resp:["Dise\xF1o y desarrollo del prototipo como proyecto acad\xE9mico."],repos:[{label:"Repositorio",url:"https://github.com/pierorellana/tesis_app"}],palette:"forest"},{id:"conductor",shots:["assets/img/conductor-inicio.webp","assets/img/conductor-mi-avance.webp","assets/img/conductor-premios.webp"],features:["Consulta y gesti\xF3n de veh\xEDculos","Informaci\xF3n de talleres","Servicios","Mantenimientos","Agendamiento de citas","Historial de citas","Premios y puntos"],shotAlts:["Conductor Teojama: inicio con puntos, accesos a agendar, c\xF3digo, colisi\xF3n y premios","Conductor Teojama: mapa de avance con premios desbloqueables","Conductor Teojama: cat\xE1logo de premios"],shotCap:"Capturas reales de Conductor Teojama, con el usuario de prueba sustituido por un nombre ficticio \xB7 izquierda: mi avance \xB7 centro: inicio \xB7 derecha: premios.",name:"Conductor Teojama",client:"Teojama",type:"Mobile",cat:"Servicios automotrices",period:"Jun 2026 \u2014 Jul 2026",tech:["Flutter","Dart","APIs REST","Firebase Messaging"],top:["Flutter","Firebase","APIs REST"],arch:"Modular",short:"Servicios y gesti\xF3n de veh\xEDculos para conductores: talleres, mantenimientos, citas y puntos.",desc:"Aplicaci\xF3n m\xF3vil para conductores y clientes de Teojama, centrada en servicios y gesti\xF3n de veh\xEDculos.",parts:["Desarrollo de funcionalidades","Integraciones"],resp:["Participaci\xF3n en el desarrollo de funcionalidades de la aplicaci\xF3n.","Integraci\xF3n con servicios."],palette:"champagne"},{id:"portalteojama",features:["Usuarios","Veh\xEDculos","Puntos","Premios","Cupones","Proveedores","Talleres","Citas","Anuncios","Notificaciones"],featLabel:"M\xF3dulos",name:"Portal Administrativo",client:"Teojama",type:"Web",cat:"Administraci\xF3n empresarial",period:"May 2026 \u2014 Jul 2026",tech:["React","TypeScript","Tailwind CSS"],top:["React","TypeScript","Tailwind CSS"],arch:"Modular por funcionalidades y por capas",short:"Panel web para administrar usuarios, veh\xEDculos, puntos, premios, cupones, talleres, citas y m\xE1s.",desc:"Portal web administrativo orientado a la gesti\xF3n de procesos y servicios de Teojama.",parts:["Desarrollo de funcionalidades","Frontend"],resp:["Participaci\xF3n en el desarrollo de funcionalidades del sistema administrativo.","Desarrollo de componentes del frontend."],palette:"sage"},{id:"portalsweaden",shots:["assets/img/portal-inspecciones.webp"],features:["Solicitudes de inspecci\xF3n","Bandejas de trabajo","Calendarios","Gesti\xF3n de usuarios","Roles y permisos","Ubicaciones"],shotAlts:["Portal de Inspecciones: filtros de solicitudes, indicadores por estado y bandeja de solicitudes de inspecci\xF3n"],webDetails:[{src:"assets/img/portal-filtros.webp",width:1798,height:298,alt:"Detalle: panel de filtros por solicitud, cliente y rango de fechas",label:"Filtros de solicitudes"},{src:"assets/img/portal-bandeja.webp",width:1798,height:484,alt:"Detalle: bandeja de solicitudes con estados, acciones y gestiones",label:"Bandeja de solicitudes"}],shotCap:"Captura real del Portal de Inspecciones, con clientes, identificaciones, placas, ejecutivos e inspectores sustituidos por datos ficticios. Abajo, dos acercamientos de la misma pantalla; pulsa la captura para verla a tama\xF1o completo.",name:"Portal de Inspecciones",client:"Sweaden",type:"Web",cat:"Operaciones empresariales",period:"May 2026 \u2014 Actualidad",fs:!0,tech:["Angular 20","TypeScript","Angular Material","RxJS","APIs REST","JWT"],top:["Angular 20","RxJS","Material"],arch:"Modular",short:"Portal administrativo para solicitudes de inspecci\xF3n, bandejas de trabajo, calendarios, roles y ubicaciones.",desc:"Portal administrativo web para gestionar solicitudes y procesos relacionados con inspecciones vehiculares.",parts:["Desarrollo de funcionalidades","Mantenimiento evolutivo","Participaci\xF3n en backend"],resp:["Participaci\xF3n en el desarrollo y mantenimiento del sistema web.","Desarrollo de funcionalidades administrativas del portal."],be:{tech:["PHP 8.3","Laravel Lumen 10","MySQL","JWT","Docker"],text:"Participaci\xF3n en la API de inspecciones vehiculares del ecosistema, que cubre:",items:["Solicitudes","Clientes","Veh\xEDculos","Asignaci\xF3n de inspectores","Estados","Bit\xE1coras"],scope:"Trabajo backend, diferenciado del frontend del portal."},fsLine:"Angular + Laravel Lumen (participaci\xF3n)",rows:[{label:"Frontend",nodes:[{t:"Angular 20",s:"Angular Material \xB7 RxJS \xB7 JWT"}]},{label:"API del ecosistema",con:"Mismo ecosistema \xB7 relaci\xF3n directa no documentada",eco:!0,nodes:[{t:"PHP 8.3 \xB7 Lumen 10",s:"JWT \xB7 Docker"},{t:"MySQL",s:"Persistencia"}]}],diagCap:"Frontend y API como piezas del mismo ecosistema de inspecciones.",rel:{id:"sweaden",text:"Comparte dominio con la app m\xF3vil Sweaden Inspecci\xF3n. No se afirma que ambos compartan los mismos m\xF3dulos."},palette:"warm"}],Me=({palette:e,...a})=>({shots:[],features:[],featLabel:"Funcionalidades",...a,..._e[e]}),$=Pe.map(Me),H=e=>$.find(a=>a.id===e);var ke={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},Te=e=>String(e).replace(/[&<>"']/g,a=>ke[a]),z=class{constructor(a){this.value=a}toString(){return this.value}},X=e=>new z(String(e)),G=e=>e==null||e===!1||e===!0?"":e instanceof z?e.value:Array.isArray(e)?e.map(G).join(""):Te(e),Y=G;function s(e,...a){let t=e[0];for(let i=0;i<a.length;i+=1)t+=G(a[i])+e[i+1];return new z(t)}var Ee=(e,a)=>e.nodeType===a.nodeType&&(e.nodeType!==Node.ELEMENT_NODE||e.tagName===a.tagName);function Re(e,a){for(let t=e.attributes.length-1;t>=0;t-=1){let{name:i}=e.attributes[t];a.hasAttribute(i)||e.removeAttribute(i)}for(let{name:t,value:i}of a.attributes)e.getAttribute(t)!==i&&e.setAttribute(t,i)}function Z(e,a){let t=Array.from(e.childNodes),i=Array.from(a.childNodes);i.forEach((n,o)=>{let r=t[o];r?Ee(r,n)?r.nodeType===Node.TEXT_NODE?r.nodeValue!==n.nodeValue&&(r.nodeValue=n.nodeValue):r.nodeType===Node.ELEMENT_NODE&&(Re(r,n),Z(r,n)):e.replaceChild(n,r):e.appendChild(n)});for(let n=t.length-1;n>=i.length;n-=1)e.removeChild(t[n])}function _(e,a){let t=document.createElement("template");t.innerHTML=Y(a),Z(e,t.content)}var v=e=>(e<10?"0":"")+e,O=e=>Math.max(6,...String(e).split(/\s+/).map(a=>a.length));var M=(e,a)=>X(`<svg viewBox="0 0 24 24" ${e} aria-hidden="true">${a}</svg>`),w={arrowRight:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"','<path d="M5 12h14M13 6l6 6-6 6"></path>'),arrowRightSimple:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"','<path d="M5 12h14M13 6l6 6-6 6"></path>'),arrowUpRight:M('fill="none" stroke="currentColor" stroke-width="2"','<path d="M7 17L17 7M8 7h9v9"></path>'),arrowUpRightRound:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"','<path d="M7 17L17 7M8 7h9v9"></path>'),back:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"','<path d="M19 12H5M11 6l-6 6 6 6"></path>'),prev:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"','<path d="M15 6l-6 6 6 6"></path>'),next:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"','<path d="M9 6l6 6-6 6"></path>'),close:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"','<path d="M6 6l12 12M18 6L6 18"></path>'),diagramArrow:M('fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"','<path d="M5 12h14M13 6l6 6-6 6"></path>')};var xe=e=>{let{length:a}=e;return a<=8?"":a<=12?" phone__title--md":" phone__title--sm"};function x({kind:e="cover",src:a="",alt:t="",title:i="Star Circle",sub:n="Teojama \xB7 Mobile",note:o="",label:r="02",eager:c=!1,accent:l,screen:d,ink:p}={}){let u=e==="image"&&!a?"placeholder":e,g=[l&&`--phone-accent:${l}`,d&&`--phone-screen:${d}`,p&&`--phone-ink:${p}`].filter(Boolean),A={image:s`<img
      class="phone__image"
      src="${a}"
      alt="${t}"
      loading="${c?"eager":"lazy"}"
      decoding="async"
    />`,cover:s`
      <span class="phone__ring phone__ring--lg" aria-hidden="true"></span>
      <span class="phone__ring phone__ring--sm" aria-hidden="true"></span>
      <span class="phone__cover">
        <span class="phone__sub">${n}</span>
        <span class="phone__title${xe(i)}">${i}</span>
        <span class="phone__rule"></span>
        ${o&&s`<span class="phone__note">${o}</span>`}
      </span>
    `,placeholder:s`<span class="phone__placeholder"
      ><span class="phone__label">${r}</span></span
    >`}[u];return s`<span class="phone" ${g.length?s` style="${g.join(";")}"`:""}
    ><span class="phone__body"
      ><span class="phone__screen"
        ><span class="phone__island" aria-hidden="true"></span>${A}<span
          class="phone__home"
          aria-hidden="true"
        ></span></span></span
  ></span>`}var Ie=["wide","narrow","narrow","wide"],j=(e,a)=>e.shots[a]?{kind:"image",src:e.shots[a],alt:""}:{kind:a===0?"cover":"placeholder",src:"",alt:""},Le=e=>`--surf: ${e.surface}; --ink: ${e.ink}; --scr: ${e.screen}`;function ee(e,a,t){let i=v(t.indexOf(e)+1),n=j(e,0),o=j(e,1),r={accent:e.accent,screen:e.screen,ink:e.ink};return s`<button
    type="button"
    class="project-card project-card--${Ie[a%4]}"
    style="--surf: ${e.surface}; --ink: ${e.ink}; --d: ${a}; --fit: ${O(e.name)}"
    data-open="${e.id}"
    aria-label="Ver detalle: ${e.name}, ${e.client}"
  >
    <span class="project-card__top"
      ><span class="project-card__number">${i} · ${e.client}</span
      ><span class="tags"
        >${e.fs&&e.type==="Mobile"&&s`<span class="tag tag--solid">Mobile + Backend</span>`}<span
          class="tag"
          >${e.type}</span
        ></span
      ></span
    >
    <span class="project-card__category">${e.cat}</span>
    <span class="project-card__title display">${e.name}</span>
    <span class="project-card__summary">${e.short}</span>
    <span class="project-card__bottom">
      <span class="tags">${e.top.map(c=>s`<span class="tag">${c}</span>`)}</span>
      <span class="project-card__open">Ver detalle ${w.arrowRight}</span>
    </span>
    <span class="project-card__phone-back" aria-hidden="true"
      >${x({...o,...r,label:"02"})}</span
    >
    <span class="project-card__phone" aria-hidden="true"
      >${x({...n,...r,title:e.name,sub:e.client})}</span
    >
  </button>`}var De=e=>e.note?e.id==="tesis"?"Tesis":"Demo":e.fs?"Full Stack":"";function Fe(e){let a=e.shots[0],t=s`<i>${e.name}<small>${e.client}</small></i>`;return e.type==="Web"?s`<span class="mini-card__browser"
      ><span class="mini-card__browser-bar"><span></span><span></span><span></span></span
      >${a?s`<img class="mini-card__web-shot" src="${a}" alt="" loading="lazy" decoding="async" />`:t}</span
    >`:e.tablet?s`<span class="mini-card__tablet"
      ><img src="${a}" alt="" loading="lazy" decoding="async"
    /></span>`:s`<span class="mini-card__phone"
    >${a?s`<img class="mini-card__shot" src="${a}" alt="" loading="lazy" decoding="async" />`:t}</span
  >`}function ae(e,a,t){let i=De(e);return s`<button
    type="button"
    class="mini-card${e.type==="Web"?" mini-card--web":""}"
    style="${Le(e)}; --d: ${a}"
    data-open="${e.id}"
    aria-label="Ver detalle: ${e.name}, ${e.client}"
  >
    <span class="mini-card__visual" aria-hidden="true">
      <span class="mini-card__visual-label"
        ><span>${v(t.indexOf(e)+1)}</span
        ><span class="${i&&"badge"}">${i}</span></span
      >
      ${Fe(e)}
    </span>
    <span class="mini-card__body">
      <span class="mini-card__client">${e.client} · ${e.cat}</span>
      <span class="mini-card__name">${e.name}</span>
      <span class="mini-card__summary">${e.short}</span>
      <span class="mini-card__footer"
        ><span class="mini-tags"
          >${e.top.map(n=>s`<span class="mini-tag">${n}</span>`)}</span
        ></span
      >
    </span>
  </button>`}var ze=["Todos","Mobile","Web"],B=(e,a)=>e.filter(t=>t.type===a).length;function te(){let e=m("#proyectos"),a=m("[data-filters]",e),t=m("[data-featured-grid]",e),i=m("[data-featured-count]",e),n=m("[data-more-grid]",e),o=m("[data-more-count]",e),r="Todos",c={Todos:$.length,Mobile:B($,"Mobile"),Web:B($,"Web")};function l(){let p=h=>r==="Todos"||h.type===r,u=$.filter(h=>h.featured&&p(h)),g=$.filter(h=>!h.featured&&p(h));_(a,ze.map(h=>s`<button
            type="button"
            class="${r===h?"is-selected":""}"
            aria-pressed="${String(r===h)}"
            data-filter="${h}"
          >
            ${h}<em>${c[h]}</em>
          </button>`)),_(t,s`${u.map((h,R)=>ee(h,R,$))}${u.length===0&&s`<div class="empty-state">
          <span
            >Los cuatro proyectos destacados son Mobile: Star Circle, Servientrega Courier, Solca
            App y ASUR App.</span
          >
          <button type="button" class="btn btn--ghost" data-filter="Todos">Ver destacados</button>
        </div>`}`),i.textContent=u.length?`${v(u.length)} \xB7 Mobile`:"00",_(n,g.map((h,R)=>ae(h,R,$)));let A=r==="Todos"?` \xB7 ${B(g,"Mobile")} Mobile \xB7 ${B(g,"Web")} Web`:"";o.textContent=v(g.length)+A}let d=y(e,"click",p=>{let u=p.target.closest("[data-filter]");!u||!e.contains(u)||(r=u.dataset.filter,l())});return l(),d}var ie=[{years:"May\xA02023\xA0\u2014 Hoy",current:!0,role:"Desarrollador de Aplicaciones M\xF3viles",company:"Viamatica",desc:"Desarrollo y mantenimiento de aplicaciones m\xF3viles, integraci\xF3n de servicios, optimizaci\xF3n de interfaces, resoluci\xF3n de incidencias, pruebas funcionales, documentaci\xF3n y participaci\xF3n en liberaciones.",tech:["Flutter","Dart","Java","Swift","Angular","React"],techLabel:"Tecnolog\xEDas en estos proyectos",links:["starcircle","courier","retail","solca","asur","sweaden","conductor","ipac","portalteojama","portalsweaden","nuvei"]},{years:"May\xA02024\xA0\u2014 Mar\xA02026",role:"Senior de Aplicaciones M\xF3viles \u2014 Flutter",company:"Telconet",desc:"Desarrollo de aplicaciones para seguridad, videovigilancia, control de acceso y operaciones empresariales.",tech:["Flutter","Dart"],techLabel:"Tecnolog\xEDas",links:["telcoai","safeentry"],extra:"Tambi\xE9n particip\xE9 en Safe Entry Novedades y Mobile-Telcos-Operaciones (fuera de esta galer\xEDa)."},{years:"Jul\xA02020\xA0\u2014 Mar\xA02026",edu:!0,role:"Ingenier\xEDa en Software",company:"Universidad de Guayaquil",desc:"Formaci\xF3n universitaria en ingenier\xEDa de software. Proyecto de tesis: prototipo m\xF3vil de control de acceso vehicular.",tech:[],links:["tesis"],linkLabel:"Tesis"}];function Oe(e,a){let t=e.links.map(H);return s`<article class="job reveal${e.edu?" job--edu":""}" style="--d: ${a}">
    <div>
      <div class="job__years">${e.years}</div>
      ${e.current&&s`<span class="job__badge">Actual</span>`}
      ${e.edu&&s`<span class="job__badge job__badge--edu">Formación</span>`}
    </div>
    <div>
      <h3>${e.role}</h3>
      <div class="job__company">${e.company}</div>
      <p class="job__desc">${e.desc}</p>
      <div class="job__row">
        ${e.tech.length>0&&s`<div>
            <div class="job__label">${e.techLabel}</div>
            <div class="tags">
              ${e.tech.map(i=>s`<span class="pill">${i}</span>`)}
            </div>
          </div>`}
        <div>
          <div class="job__label">${e.linkLabel||"Proyectos relacionados"}</div>
          <div class="tags">
            ${t.map(i=>s`<button type="button" class="project-link" data-open="${i.id}">
                  ${i.name}${w.arrowUpRight}
                </button>`)}
          </div>
        </div>
      </div>
      ${e.extra&&s`<div class="job__extra">${e.extra}</div>`}
    </div>
  </article>`}function se(){_(m("[data-timeline]"),ie.map(Oe))}var V=[{name:"Mobile",main:!0,desc:"Mi especialidad. Flutter y Dart como base, con experiencia nativa en Android e iOS.",items:[["Flutter","Framework"],["Dart","Lenguaje"],["Android","Plataforma",1],["Kotlin","Lenguaje"],["Java","Lenguaje"],["iOS","Plataforma",1],["Swift","Lenguaje"],["SwiftUI","UI declarativa"],["Kotlin Multiplatform","Multiplataforma"]]},{name:"Web",desc:"Frontends y paneles administrativos que acompa\xF1an a los productos.",items:[["Angular","Framework"],["React","Librer\xEDa"],["TypeScript","Lenguaje"],["JavaScript","Lenguaje"],["HTML","Marcado"],["CSS","Estilos"],["Tailwind CSS","Estilos"]]},{name:"Backend",desc:"APIs y servicios que sostienen las aplicaciones.",items:[["Node.js","Runtime"],["NestJS","Framework"],["Express","Framework"],["C#","Lenguaje"],["ASP.NET Core","Framework"],["PHP","Lenguaje"],["Laravel","Framework"],["Python","Lenguaje"],["FastAPI","Framework"],["APIs REST","Estilo de API"]]},{name:"Bases de datos",desc:"Persistencia de datos en servidor y en el dispositivo.",items:[["PostgreSQL","Relacional"],["Oracle","Relacional"],["MySQL","Relacional"],["SQLite","Local"]]},{name:"Arquitectura y herramientas",desc:"C\xF3mo organizo el c\xF3digo y el trabajo para que el producto pueda crecer.",items:[["Clean Architecture","Arquitectura"],["Arquitectura modular","Arquitectura"],["MVC","Patr\xF3n"],["MVVM","Patr\xF3n"],["Arquitectura hexagonal","Arquitectura"],["Git","Control de versiones"],["Firebase","Plataforma"],["Prisma","ORM"],["JWT","Autenticaci\xF3n"],["Swagger / OpenAPI","Documentaci\xF3n"]]}];var Ne=$.map(e=>{let a=[...e.tech,...e.be?e.be.tech:[],...e.platforms?e.platforms.flatMap(i=>i.tech):[]].map(i=>i.toLowerCase()),t=(e.arch||"").toLowerCase();return t.indexOf("modular")===0&&a.push("arquitectura modular"),t.indexOf("clean")>-1&&a.push("clean architecture"),e.be&&/hexagonal/i.test(e.be.scope)&&a.push("arquitectura hexagonal"),a});function qe(e){let a=e.toLowerCase().replace(" / ","/");return Ne.filter(t=>t.some(i=>i===a||i.indexOf(`${a} `)===0)).length}function oe(){let e=m("[data-stack]"),a=0,t=0;function i(){let c=V[a],l=c.items.map(([p,u,g],A)=>{let h=g?0:qe(p),R=h?`En ${h} ${h===1?"proyecto":"proyectos"}`:u;return s`<div
        class="tech-chip stack-panel__in${h?" tech-chip--used":""}"
        style="--d: ${A+2}"
      >
        <b>${p}</b><small>${R}</small>
      </div>`}),d=`stack-panel stack-panel--${t%2?"a":"b"} ${c.main?"stack-panel--main":"stack-panel--alt"}`;_(e,s`<div
          class="stack__tabs"
          role="tablist"
          aria-label="Áreas técnicas"
          aria-orientation="vertical"
        >
          ${V.map((p,u)=>s`<button
                type="button"
                class="stack-tab${u===a?" is-selected":""}"
                role="tab"
                id="stack-tab-${u}"
                aria-selected="${String(u===a)}"
                aria-controls="stack-panel"
                tabindex="${u===a?0:-1}"
                data-tab="${u}"
              >
                <small>${v(u+1)}</small><span>${p.name}</span><em>${p.items.length}</em>
              </button>`)}
        </div>
        <div
          class="${d}"
          role="tabpanel"
          id="stack-panel"
          aria-labelledby="stack-tab-${a}"
        >
          <div class="stack-panel__head">
            <h3 class="stack-panel__title display stack-panel__in">${c.name}</h3>
            ${c.main&&s`<span class="note stack-panel__in">Especialidad principal</span>`}
          </div>
          <p class="stack-panel__desc stack-panel__in" style="--d: 1">${c.desc}</p>
          <div class="tech-chips">${l}</div>
        </div>`)}function n(c,{focus:l=!1}={}){c!==a&&(a=c,t+=1,i(),l&&m(`#stack-tab-${c}`,e).focus())}let o=y(e,"click",c=>{let l=c.target.closest("[data-tab]");l&&n(Number(l.dataset.tab))}),r=y(e,"keydown",c=>{if(!c.target.closest('[role="tab"]'))return;let l=V.length-1,d={ArrowDown:Math.min(a+1,l),ArrowRight:Math.min(a+1,l),ArrowUp:Math.max(a-1,0),ArrowLeft:Math.max(a-1,0),Home:0,End:l}[c.key];d!==void 0&&(c.preventDefault(),d===a?m(`#stack-tab-${a}`,e).focus():n(d,{focus:!0}))});return i(),()=>{o(),r()}}var U=new Set,I=null,J=!1;function Be(){I=null;let e={width:window.innerWidth,height:window.innerHeight};U.forEach(a=>a(e))}function W(){I===null&&(I=requestAnimationFrame(Be))}function Ve(){J||(J=!0,window.addEventListener("resize",W,{passive:!0}),window.addEventListener("orientationchange",W,{passive:!0}))}function Ue(){!J||U.size||(J=!1,window.removeEventListener("resize",W),window.removeEventListener("orientationchange",W),I!==null&&cancelAnimationFrame(I),I=null)}function L(e){return U.add(e),Ve(),()=>{U.delete(e),Ue()}}var Je=".gallery, .tablet-sides, .thumb-strip",We="Capturas del proyecto (desplazable horizontalmente)";function Qe(e){C(Je,e).forEach(a=>{a.scrollWidth>a.clientWidth+1?(a.setAttribute("tabindex","0"),a.setAttribute("role","group"),a.setAttribute("aria-label",We)):["tabindex","role","aria-label"].forEach(i=>a.removeAttribute(i))})}function ne(e){let a=T(),t=()=>Qe(e);return a.add(L(t)),{refresh:t,dispose:()=>a.dispose()}}var re="(prefers-reduced-motion: reduce)",D=()=>!!(window.matchMedia&&window.matchMedia(re).matches);function ce(e){if(!window.matchMedia)return()=>{};let a=window.matchMedia(re),t=()=>e(a.matches);return a.addEventListener?(a.addEventListener("change",t),()=>a.removeEventListener("change",t)):(a.addListener(t),()=>a.removeListener(t))}var N=(e,a)=>e.shots[a]?{kind:"image",src:e.shots[a],alt:e.shotAlts&&e.shotAlts[a]||`Captura de ${e.name}`}:{kind:a===0?"cover":"placeholder",src:"",alt:""};function Ge(e){let a={accent:e.accent,screen:e.screen,ink:e.ink,eager:!0},t=e.shots.length>0,i=e.platform||"Mobile";return s`<div class="gallery">
    ${t&&s`<div class="gallery__phone gallery__phone--left">
        ${x({...N(e,1),label:"02",...a})}
      </div>`}
    <div class="gallery__phone gallery__phone--mid">
      ${x({...N(e,0),title:e.name,sub:e.client,note:i,...a})}
    </div>
    ${t&&s`<div class="gallery__phone gallery__phone--right">
        ${x({...N(e,2),label:"03",...a})}
      </div>`}
  </div>`}function Ke(e){let[a,t,i]=[0,1,2].map(o=>N(e,o)),n=(o,r)=>s`<div class="tablet ${r}">
      <img src="${o.src}" alt="${o.alt}" decoding="async" />
    </div>`;return s`<div class="gallery gallery--tablet">
      ${n(a,"tablet--main")}
      <div class="tablet-sides">
        ${n(t,"tablet--side tablet--side-1")}
        ${n(i,"tablet--side tablet--side-2")}
      </div>
    </div>
    <div class="thumb-strip">
      ${(e.extraShots||[]).map(o=>s`<figure class="thumb">
            <div class="tablet">
              <img src="${o.src}" alt="${o.alt}" loading="lazy" decoding="async" />
            </div>
            <figcaption>${o.label}</figcaption>
          </figure>`)}
    </div>`}var le=s`<span></span><span></span><span></span>`;function He(e){if(!e.shots.length)return s`<div class="gallery">
      <div class="gallery__browser">
        <div class="gallery__browser-bar">${le}</div>
        <div class="gallery__screen">
          <small>${e.client} · Web</small>
          <b>${e.name}</b>
          <em>${e.cat}</em>
        </div>
      </div>
    </div>`;let a=N(e,0);return s`<div class="gallery gallery--web">
      <a
        class="web-frame"
        href="${a.src}"
        target="_blank"
        rel="noopener"
        aria-label="Ver la captura del portal a tamaño completo (abre en una pestaña nueva)"
      >
        <div class="web-frame__bar">${le}<i>${e.name} — ${e.client}</i></div>
        <img src="${a.src}" alt="${a.alt}" width="1914" height="936" decoding="async" />
        <b class="web-frame__zoom">Ampliar ↗</b>
      </a>
    </div>
    <div class="thumb-strip">
      ${(e.webDetails||[]).map(t=>s`<figure class="thumb">
            <a
              class="web-frame web-frame--small"
              href="${t.src}"
              target="_blank"
              rel="noopener"
              aria-label="Ampliar: ${t.label}"
            >
              <img
                src="${t.src}"
                alt="${t.alt}"
                width="${t.width}"
                height="${t.height}"
                loading="lazy"
                decoding="async"
              />
            </a>
            <figcaption>${t.label}</figcaption>
          </figure>`)}
    </div>`}function de(e){let a;return e.tablet?a=Ke(e):e.type==="Web"?a=He(e):a=Ge(e),s`${a}${e.shots.length>0&&s`<p class="gallery-caption">${e.shotCap||"Capturas reales del producto."}</p>`}`}var q=(e,a="chip-list")=>s`<div class="${a}">
    ${e.map(t=>s`<span class="chip">${t}</span>`)}
  </div>`,k=(e,a,t)=>s`<div class="case">
    <h3><small>${e}</small>${a}</h3>
    <div class="case__body">${t}</div>
  </div>`;function Xe(e){let a=e.rows||[];return a.length?s`<div class="diagram">
    ${a.map((t,i)=>{let n=i>0&&t.con?s`<div class="diagram__connector${t.eco?" diagram__connector--eco":""}">
              <i></i>${t.con}
            </div>`:"",o=t.nodes.map((r,c)=>s`${c>0&&s`<span class="diagram__arrow" aria-hidden="true">${w.diagramArrow}</span>`}
            <div class="diagram__node"><b>${r.t}</b><small>${r.s}</small></div>`);return s`${n}
        <div class="diagram__label">${t.label}</div>
        <div class="diagram__row">${o}</div>`})}
    <p class="diagram__caption">${e.diagCap||""}</p>
  </div>`:""}function Ye(e){return e.platforms?k("Dos plataformas","SDK nativo",s`<div class="platforms">
      ${e.platforms.map(a=>s`<div class="platform">
            <h4>${a.name}</h4>
            ${q(a.tech)}
            <div class="diagram__label">${a.label}</div>
            <ul class="responsibilities">
              ${a.items.map(t=>s`<li>${t}</li>`)}
            </ul>
          </div>`)}
    </div>`):""}function Ze(e){let{be:a}=e;return a?k("Full Stack","Backend relacionado",s`<p class="case__text">${a.text}</p>
      ${a.items.length>0&&q(a.items,"chip-list chip-list--spaced")}
      <dl class="tech-grid tech-grid--spaced">
        <div class="tech-cell tech-cell--wide">
          <dt>Tecnologías backend</dt>
          <dd>${a.tech.join(" \xB7 ")}</dd>
        </div>
        <div class="tech-cell">
          <dt>Alcance</dt>
          <dd>${a.scope}</dd>
        </div>
      </dl>`):""}function pe({project:e,projects:a,swap:t,closing:i}){let n=a.indexOf(e),o=a[(n+1)%a.length],r=a[(n-1+a.length)%a.length],c=e.rel?a.find(d=>d.id===e.rel.id):null,l=e.tablet?"Tablet \xB7 horizontal":e.platform||(e.type==="Web"?"Web":"Mobile");return s`<div class="overlay${i?" is-closing":""}" data-overlay>
    <div
      class="sheet"
      id="sheet"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      aria-label="Detalle del proyecto: ${e.name}"
      style="--surf: ${e.surface}; --scr: ${e.screen}; --ink: ${e.ink}; --fit: ${O(e.name)}; --nfit: ${O(o.name)}"
    >
      <div class="detail-bar">
        <button type="button" class="icon-btn" data-close>
          ${w.back}<span class="icon-btn__label">Proyectos</span>
        </button>
        <span class="detail-bar__position">${v(n+1)} / ${v(a.length)}</span>
        <div class="detail-bar__nav">
          <button
            type="button"
            class="icon-btn"
            data-open="${r.id}"
            aria-label="Proyecto anterior"
          >
            ${w.prev}
          </button>
          <button
            type="button"
            class="icon-btn"
            data-open="${o.id}"
            aria-label="Proyecto siguiente"
          >
            ${w.next}
          </button>
          <button type="button" class="icon-btn" data-close aria-label="Cerrar">
            ${w.close}
          </button>
        </div>
      </div>

      <div class="sheet__content${t%2?" sheet__content--alt":""}">
        <div class="container">
          <div class="detail-head">
            <div class="detail-head__main">
              <span class="detail-head__client">${e.client} · ${e.cat}</span>
              <h2 class="display">${e.name}</h2>
              <p>${e.short}</p>
              ${q(e.top)}
            </div>
            <dl class="detail-meta">
              <div>
                <dt>Cliente</dt>
                <dd>${e.clientFull||e.client}</dd>
              </div>
              <div>
                <dt>Plataforma</dt>
                <dd>${l}</dd>
              </div>
              <div>
                <dt>Participación</dt>
                <dd>${e.parts[0]}</dd>
              </div>
            </dl>
          </div>

          ${de(e)}

          <div class="detail-sections">
            ${k("Contexto","Descripci\xF3n",s`<p class="case__text">${e.desc}</p>
                ${e.note&&s`<span class="note case__note">${e.note}</span>`}`)}
            ${e.features.length>0&&k("Producto",e.featLabel,s`<div class="feature-grid">
                  ${e.features.map((d,p)=>s`<div class="feature"><span>${v(p+1)}</span>${d}</div>`)}
                </div>`)}
            ${Ye(e)}
            ${k("Rol","Mi participaci\xF3n",s`${q(e.parts,"chip-list chip-list--accent")}
                <ul class="responsibilities">
                  ${e.resp.map(d=>s`<li>${d}</li>`)}
                </ul>`)}
            ${k("T\xE9cnico","Stack y arquitectura",s`<dl class="tech-grid">
                  <div class="tech-cell tech-cell--wide">
                    <dt>${e.techLabel||"Tecnolog\xEDas"}</dt>
                    <dd>${e.tech.join(" \xB7 ")}</dd>
                  </div>
                  <div class="tech-cell">
                    <dt>Arquitectura</dt>
                    <dd>${e.arch}</dd>
                  </div>
                </dl>
                ${Xe(e)}`)}
            ${Ze(e)}
            ${e.ex&&k("Ecosistema","Otra iniciativa",s`<div class="extra-initiative">
                  <h4>${e.ex.title}</h4>
                  <p>${e.ex.text}</p>
                  ${q(e.ex.items)}
                </div>`)}
            ${c&&k("Relacionado","Mismo dominio",s`<p class="case__text case__text--muted">${e.rel.text}</p>
                  <div class="repo-links repo-links--spaced">
                    <button type="button" class="btn btn--ghost" data-open="${c.id}">
                      ${c.name} →
                    </button>
                  </div>`)}
            ${e.repos&&e.repos.length>0&&k("C\xF3digo","Repositorios",s`<div class="repo-links">
                  ${e.repos.map(d=>s`<a
                        class="btn btn--ghost"
                        href="${d.url}"
                        target="_blank"
                        rel="noopener noreferrer"
                        >${d.label}${w.arrowUpRightRound}</a
                      >`)}
                </div>`)}
          </div>

          <button type="button" class="next-project" data-open="${o.id}">
            <small>Siguiente proyecto · ${v((n+1)%a.length+1)}</small>
            <span class="display">${o.name}</span>
          </button>
        </div>
      </div>
    </div>
  </div>`}var je=320,ue='a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';function me({projects:e,galleries:a}){let t=T(),i=m("[data-detail-root]"),n=C("[data-page], [data-dock]"),o=null,r=!1,c=0,l=null,d=null,p=null;function u(){let f=e.find(b=>b.id===o);_(i,f?pe({project:f,projects:e,swap:c,closing:r}):""),a.refresh()}function g(){document.documentElement.classList.add("is-scroll-locked"),n.forEach(f=>f.setAttribute("inert","")),p=y(document,"keydown",Ce)}function A(){document.documentElement.classList.remove("is-scroll-locked"),n.forEach(f=>f.removeAttribute("inert")),p&&p(),p=null}function h(f,b=null){if(!e.some(P=>P.id===f))return;clearTimeout(l),l=null,r=!1;let S=o!==null,F=o!==f;if(S||(d=b||document.activeElement),S&&(c+=1),o=f,u(),S||g(),F){let P=m("#sheet",i);P.scrollTop=0,P.focus({preventScroll:!0})}}function R(){l=null,o=null,r=!1,u(),A(),d&&d.isConnected&&d.focus({preventScroll:!0}),d=null}function K(){o===null||r||(r=!0,u(),l=setTimeout(R,D()?0:je))}function Ae(f){let b=m("#sheet",i);if(!b)return;let S=C(ue,b).filter(we=>we.offsetParent!==null);if(!S.length){f.preventDefault();return}let F=S[0],P=S[S.length-1],Q=document.activeElement;f.shiftKey&&(Q===F||Q===b)?(f.preventDefault(),P.focus()):!f.shiftKey&&Q===P&&(f.preventDefault(),F.focus())}function Se(f){let b=m("#sheet",i);if(!b||b.contains(document.activeElement))return;let S=C(ue,b).filter(P=>P.offsetParent!==null);((f?S[S.length-1]:S[0])||b).focus()}function Ce(f){if(f.key==="Escape")f.preventDefault(),K();else if(f.key==="Tab"){Ae(f);let b=f.shiftKey;requestAnimationFrame(()=>Se(b))}}return t.add(y(document,"click",f=>{let b=f.target.closest("[data-open]");b?h(b.dataset.open,b):(f.target.closest("[data-close]")||f.target.matches("[data-overlay]"))&&K()})),t.add(()=>{clearTimeout(l),o!==null&&(o=null,u(),A())}),()=>t.dispose()}function fe(){let e=T(),a=new Map(C("[data-dock-link]").map(r=>[r.dataset.dockLink,r])),t=null,i=null;function n(){t=null;let r=window.innerHeight*.4,c="inicio";E.sectionIds.forEach(l=>{let d=l==="inicio"?null:document.getElementById(l);d&&d.getBoundingClientRect().top<=r&&(c=l)}),window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4&&(c="contacto"),c!==i&&(i=c,a.forEach((l,d)=>{let p=d===c;l.classList.toggle("is-active",p),p?l.setAttribute("aria-current","location"):l.removeAttribute("aria-current")}))}let o=()=>{t===null&&(t=requestAnimationFrame(n))};return e.add(y(window,"scroll",o,{passive:!0})),e.add(L(o)),e.add(()=>t!==null&&cancelAnimationFrame(t)),n(),()=>e.dispose()}function ge(){let e=C("[data-reveal]");if(!("IntersectionObserver"in window))return e.forEach(t=>t.classList.add("is-visible")),()=>{};let a=new IntersectionObserver(t=>{t.forEach(i=>{i.isIntersecting&&(i.target.classList.add("is-visible"),a.unobserve(i.target))})},{threshold:.05,rootMargin:"0px 0px -6% 0px"});return e.forEach(t=>a.observe(t)),()=>a.disconnect()}var he="ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#";function ea(e,a){let t=E.heroCode,i=performance.now()+350,n=1150,o=setInterval(()=>{let r=Math.min(1,Math.max(0,(performance.now()-i)/n)),c=Math.floor(r*t.length);e.textContent=t.split("").map((l,d)=>d<c||l===" "?l:he[Math.floor(Math.random()*he.length)]).join(""),r>=1&&clearInterval(o)},45);a.add(()=>clearInterval(o))}function aa(e,a,t,{animate:i}){let n=[p=>`${p}+`,v,v],o=p=>e.forEach((u,g)=>u.textContent=n[g](p[g]));if(!i){o(a);return}o(a.map(()=>0));let r=performance.now()+1e3,c=1500,l=null,d=()=>{let p=Math.min(1,Math.max(0,(performance.now()-r)/c)),u=1-Math.pow(1-p,3);o(a.map(g=>Math.round(g*u))),p<1&&(l=requestAnimationFrame(d))};l=requestAnimationFrame(d),t.add(()=>l!==null&&cancelAnimationFrame(l))}function ta(e,a){let t=m("[data-rotator-track]",e),i=Array.from(t.children),n=0,o=null,r=null,c=()=>{t.style.transform=`translateY(-${n*1.55}em)`,e.style.width=o?`${o[n]}px`:"auto"},l=()=>{let g=i.map(A=>Math.ceil(A.getBoundingClientRect().width));g.every(A=>A>0)&&(o=g,c())},d=()=>{r===null&&(r=setInterval(()=>{n=(n+1)%i.length,c()},2600))},p=()=>{clearInterval(r),r=null,n=0,c()};l();let u=setTimeout(l,400);document.fonts&&document.fonts.ready&&document.fonts.ready.then(l),D()||d(),a.add(L(l)),a.add(ce(g=>g?p():d())),a.add(()=>{clearTimeout(u),clearInterval(r)})}function ia(e,a){let t=m("[data-stage-tilt]",e),i=(n,o)=>{t.style.transform=`rotateX(${n.toFixed(2)}deg) rotateY(${o.toFixed(2)}deg)`};a.add(y(e,"mousemove",n=>{if(D())return;let o=e.getBoundingClientRect(),r=(n.clientX-o.left)/o.width-.5,c=(n.clientY-o.top)/o.height-.5;i(-c*14,r*20)})),a.add(y(e,"mouseleave",()=>i(0,0)))}function be({stats:e}){let a=T(),t=m("[data-hero-code]"),i=D();!i&&t&&ea(t,a),aa(C("[data-hero-stat]"),e,a,{animate:!i});let n=m("[data-rotator]");n&&ta(n,a);let o=m("[data-stage]");return o&&ia(o,a),()=>a.dispose()}var ve={"":"Copiar",ok:"Copiado \u2713",fail:"Selecciona y copia"};async function sa(e){if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(e);return}let a=document.createElement("textarea");a.value=e,a.setAttribute("readonly",""),a.style.cssText="position:fixed;top:0;left:0;opacity:0;pointer-events:none",document.body.appendChild(a),a.select();try{if(!document.execCommand("copy"))throw new Error("copy command rejected")}finally{a.remove()}}function ye(){let e=m("[data-copy-email]"),a=m("[data-copy-label]",e),t=null,i=o=>{a.textContent=ve[o],clearTimeout(t),t=setTimeout(()=>a.textContent=ve[""],1800)},n=y(e,"click",async()=>{try{await sa(E.email),i("ok")}catch{i("fail")}});return()=>{n(),clearTimeout(t)}}function $e(){let e=$.filter(i=>i.type==="Mobile").length,a=ne(m("[data-detail-root]")),t=[te(),se(),oe(),a.dispose,me({projects:$,galleries:a}),fe(),ge(),be({stats:[E.yearsOfExperience,$.length,e]}),ye()].filter(Boolean);window.__portfolio={destroy:()=>t.splice(0).reverse().forEach(i=>i())}}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",$e):$e();})();
