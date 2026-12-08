/**
 * Contenido del apartado «Método»: desarrollo con agentes de IA (SDD) y arquitecturas.
 * Los contadores de arquitectura no se escriben aquí: se calculan desde el catálogo de proyectos.
 */
export const aiWork = {
  title: 'Desarrollo con agentes de IA',
  lead: 'Trabajo con agentes de IA como parte del flujo diario, guiados por una especificación y no por instrucciones sueltas. Yo defino y reviso; el agente ejecuta.',
  tools: [
    ['Claude Code', 'Anthropic'],
    ['Codex', 'OpenAI']
  ],
  methodName: 'Spec-Driven Development (SDD)',
  methodDesc:
    'La especificación es la fuente de verdad: el código se deriva de ella y se valida contra ella.',
  steps: [
    ['Especificar', 'Qué se construye, por qué y con qué criterios de aceptación.'],
    ['Planificar', 'Diseño técnico y decisiones de arquitectura antes de escribir código.'],
    ['Desglosar', 'Tareas pequeñas, ordenadas y verificables una por una.'],
    ['Implementar', 'El agente ejecuta cada tarea con el contexto de la especificación.'],
    ['Verificar', 'Pruebas y revisión humana del resultado contra lo especificado.']
  ]
};

/** `stackName` es el nombre del ítem en `stack.js`, usado para contar proyectos del catálogo. */
export const architectures = {
  title: 'Arquitecturas',
  lead: 'Organizo el código según lo que pide cada producto, en móvil y en backend.',
  items: [
    {
      name: 'Modular',
      stackName: 'Arquitectura modular',
      desc: 'Funcionalidades aisladas en módulos con límites claros, para crecer sin que todo dependa de todo.'
    },
    {
      name: 'Hexagonal',
      stackName: 'Arquitectura hexagonal',
      desc: 'Dominio en el centro y puertos/adaptadores hacia la API, la base de datos y los servicios externos.'
    },
    {
      name: 'Clean Architecture',
      stackName: 'Clean Architecture',
      desc: 'Capas con dependencias hacia el dominio: reglas de negocio independientes del framework y la UI.'
    }
  ],
  alsoLabel: 'También',
  also: ['MVVM', 'MVC', 'Arquitectura por capas']
};
