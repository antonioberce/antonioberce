// Textos en español. La estructura de este archivo es la referencia para el resto de idiomas.
const LINKEDIN = 'https://www.linkedin.com/in/antonio-rodriguez-berceruelo';
const GITHUB = 'https://github.com/antonioberce';
const EMAIL = 'antonioberce@gmail.com';

export default {
  lang: 'es',
  locale: 'es_ES',
  langNames: { es: 'Español', en: 'English' },
  skip: 'Saltar al contenido',
  homeLabel: 'Berceon, inicio',
  navLabel: 'Principal',
  menuLabel: 'Menú',
  switchLabel: 'Read this page in English',
  allProducts: 'Ver todos los productos',
  futureTitle: 'Más líneas',
  demo: {
    cta: 'Ver la demo',
    aria: 'Ver la demo de Berceon {p} (se abre en otra pestaña)',
    flowPreview: 'Probar Berceon Flow en esta página',
    flowFrame: 'Demo de Berceon Flow',
  },
  links: { linkedin: LINKEDIN, github: GITHUB, email: EMAIL },

  routes: {
    home: '/',
    products: '/productos/',
    core: '/productos/core/',
    desk: '/productos/desk/',
    docs: '/productos/docs/',
    journal: '/journal/',
    cases: '/casos-de-estudio/',
    about: '/sobre-berceon/',
    contact: '/contacto/',
    legal: '/legal/aviso-legal/',
    privacy: '/legal/privacidad/',
    system: '/sistema/',
  },

  nav: { products: 'Productos', journal: 'Journal', cases: 'Casos de estudio', about: 'Sobre Berceon', contact: 'Contacto' },

  status: { functional: 'Funcional', prototype: 'Prototipo', future: 'Línea futura', editorial: 'Editorial' },

  products: {
    desk: { name: 'Desk', short: 'Productividad y organización inteligente.' },
    core: { name: 'Core', short: 'Paneles para operaciones financieras.' },
    docs: { name: 'Docs', short: 'Inteligencia documental con revisión humana.' },
    flow: { name: 'Flow', short: 'Procedimientos y mapas de proceso.' },
    insights: { name: 'Insights', short: 'Analítica y datos.' },
    labs: { name: 'Labs', short: 'Investigación y experimentación.' },
    agents: { name: 'Agents', short: 'Agentes que preparan; personas que deciden.' },
    journal: { name: 'Journal', short: 'Artículos, análisis e ideas.' },
  },

  footer: {
    tagline: 'La tecnología al servicio del negocio. Herramientas de inteligencia financiera, productividad, datos y automatización.',
    products: 'Productos',
    more: 'Más',
    legal: 'Aviso legal',
    privacy: 'Privacidad y cookies',
    note: 'Proyecto independiente de Antonio Rodríguez Berceruelo. No es una sociedad constituida.',
  },

  /* ---------- Visuales (todos los datos son ficticios) ---------- */
  visuals: {
    eco: {
      aria: 'Composición del ecosistema Berceon: Desk, Core y Docs, y las líneas Flow, Insights, Labs y Journal.',
      title: 'Ecosistema',
      tasks: [
        ['Cerrar la previsión de tesorería', '09:30', true],
        ['Preparar la reunión de producto', '12:00', false],
        ['Revisar el borrador del asistente', '16:30', false],
      ],
      flow: ['Banco', 'Conciliación', 'Saldo vivo'],
      coreNote: 'Demo con datos ficticios.',
      doc: [['Fecha', '14/01/2027'], ['Total', '1.284,60 €'], ['Vence', '13/02/2027']],
      rail: [['Flow', 'Procedimientos'], ['Insights', 'Datos'], ['Labs', 'Investigación'], ['Journal', 'Ideas', true]],
    },
    desk: {
      aria: 'Representación ilustrativa de Berceon Desk con datos ficticios: vista del día con prioridades, bloques de jornada y un objetivo.',
      who: 'Datos ficticios',
      nav: ['Hoy', 'Agenda', 'Objetivos', 'Notas', 'Listas'],
      areasTitle: 'Áreas',
      areas: ['Trabajo', 'Proyectos', 'Personal'],
      today: 'Hoy',
      date: 'Jueves, 14 de enero',
      prioTitle: 'Prioridades',
      prioCount: '1 de 3',
      tasks: [
        ['Cerrar la previsión de tesorería', '09:30', true],
        ['Preparar la reunión de producto', '12:00', false],
        ['Revisar el borrador del asistente', '16:30', false],
      ],
      dayTitle: 'Jornada',
      blocks: [['Trabajo', '09:00 – 17:00'], ['Proyectos', '17:30 – 20:00']],
      goalTitle: 'Objetivo del trimestre',
      goal: 'Publicar la primera guía',
      goalSteps: '4 de 7 pasos',
    },
    core: {
      aria: 'Esquema ilustrativo de Berceon Core: sus seis paneles y los dos entornos en los que funciona, el de uso diario y la demo pública con datos ficticios.',
      layers: [
        { title: 'Paneles', nodes: [['Saldo vivo'], ['Impagados'], ['Conciliación', '', 'k'], ['Riesgo'], ['Banco'], ['Clientes']] },
        { title: 'Entornos', nodes: [['Uso diario', 'Entorno real', 's'], ['Demo pública', 'Datos ficticios', 's']] },
      ],
    },
    docs: {
      aria: 'Esquema de Berceon Docs con un documento ficticio: de una factura a campos extraídos, con indicación de cuáles debe revisar una persona.',
      paperTitle: 'Factura',
      paperMeta: ['N.º F-2027-0042', '14/01/2027'],
      lines: [['Proveedor', 'Albor, S. L.', false], ['Base imponible', '1.061,65 €', false], ['IVA 21 %', '222,95 €', false], ['Total', '1.284,60 €', true]],
      arrow: 'Lectura',
      fieldsTitle: 'Campos extraídos',
      fields: [['Proveedor', 'Albor, S. L.', 'ok'], ['Fecha', '14/01/2027', 'ok'], ['Total', '1.284,60 €', 'ok'], ['Vencimiento', '13/02/2027', 'rev']],
      states: { ok: 'Leído', rev: 'Revisar' },
      fieldsNote: 'Ejemplo con un documento ficticio.',
    },
  },

  /* ---------- Inicio ---------- */
  home: {
    title: 'Berceon — La tecnología al servicio del negocio',
    description: 'Berceon reúne herramientas de inteligencia financiera, productividad, datos y automatización diseñadas para resolver problemas reales de negocio.',
    hero: {
      kicker: 'La tecnología al servicio del negocio',
      title: 'Tecnología para trabajar con <em>inteligencia.</em>',
      lead: 'Herramientas para gestionar operaciones financieras, organizar el trabajo y automatizar procesos.',
      primary: 'Explorar productos',
      secondary: 'Sobre Berceon',
      crystal: {label: 'B de cristal. Arrastra para girar o usa las flechas.', rotate: 'Girar 360°', pause: 'Pausar giro', front: 'Vista frontal'},
      note: 'Proyecto independiente en construcción. Cada producto indica su estado real: funcional, prototipo o línea futura.',
    },
    eco: {
      kicker: 'El ecosistema',
      title: 'Ocho líneas de trabajo, una misma visión.',
      lead: 'Cada línea parte de un problema concreto y comparte criterio con las demás: datos claros, automatización con control y decisiones supervisadas por personas.',
      rows: [
        ['desk', 'Desk', 'Productividad y organización inteligente: tareas, agenda, objetivos y asistentes de IA en un único espacio de trabajo.'],
        ['core', 'Core', 'Paneles para operaciones financieras: saldo vivo, impagados, conciliación bancaria, riesgo, banco y clientes.'],
        ['docs', 'Docs', 'Inteligencia documental: leer, extraer y generar documentos con revisión humana.'],
        [null, 'Flow', 'Repositorio de procedimientos de empresa: procedimientos paso a paso y mapas de proceso.'],
        [null, 'Insights', 'Analítica y datos para entender qué ocurre y decidir mejor.'],
        [null, 'Labs', 'Investigación y experimentación con método y resultados publicados.'],
        [null, 'Agents', 'Agentes para operaciones financieras, cada uno con su puesto, su procedimiento y sus límites. Preparan el trabajo; decide una persona.'],
        ['journal', 'Journal', 'Artículos, análisis e ideas sobre negocio, finanzas y tecnología.', 'editorial'],
      ],
    },
    core: {
      title: 'Paneles para las operaciones financieras del día a día.',
      lead: 'Core es una plataforma de paneles para operaciones financieras: saldo vivo, impagados, conciliación bancaria, riesgo, banco y clientes. Se usa a diario en un entorno real y tiene una demo pública que solo contiene datos ficticios.',
      ticks: ['Seis paneles sobre una misma operativa.', 'En uso diario en un entorno real.', 'Demo pública solo con datos ficticios.'],
      cta: 'Conocer Core',
      caption: 'Esquema ilustrativo, no una captura. La demo pública solo contiene datos ficticios.',
    },
    desk: {
      title: 'Tu trabajo, tu agenda y tus objetivos en un mismo escritorio.',
      lead: 'Desk es un espacio de trabajo personal que une tareas, calendario, notas y objetivos, y que deja a los asistentes de IA preparar el trabajo mientras tú decides. Es la primera aplicación de Berceon y está en uso diario.',
      ticks: ['Tres prioridades al día y una jornada organizada por bloques.', 'Objetivos con pasos, entregables y seguimiento.', 'Asistentes conectados que proponen; tú apruebas.'],
      cta: 'Conocer Desk',
      caption: 'Representación ilustrativa con datos ficticios. La aplicación personal es privada; la demo pública usa datos ficticios.',
    },
    docs: {
      title: 'Documentos que se leen, se comprueban y se entienden.',
      lead: 'Docs agrupa las piezas de inteligencia documental de Berceon: lectura de fotografías y PDF, extracción de datos con indicación de qué debe revisar una persona y generación de documentos listos para compartir.',
      ticks: ['Cada dato extraído indica si se ha leído con seguridad o necesita revisión.', 'Hoy son componentes en uso dentro de Desk; todavía no es un producto independiente.'],
      cta: 'Conocer Docs',
      caption: 'Esquema de funcionamiento con un documento ficticio.',
    },
    future: {
      kicker: 'Más líneas',
      title: 'El resto del ecosistema.',
      lead: 'Flow ya es un prototipo con demo pública. Insights y Labs son, de momento, direcciones de trabajo que hoy existen como capacidades dentro de Desk, y Agents es una línea definida solo sobre el papel: sin fechas ni promesas.',
      items: [
        ['Flow', 'Repositorio de procedimientos de empresa: procedimientos paso a paso y mapas de proceso.', 'Prototipo con demo pública de datos inventados; los cambios se guardan en tu navegador.'],
        ['Insights', 'Analítica para convertir la actividad diaria en información útil.', 'Resúmenes y métricas dentro de Desk.'],
        ['Labs', 'Investigación y experimentación con un protocolo de medición.', 'Notas internas; los resultados se publicarán en el Journal.'],
        ['Agents', 'Agentes para operaciones financieras que preparan el trabajo y dejan la decisión a una persona.', 'Una definición escrita y un primer procedimiento en la demo de Flow. No hay ningún agente construido.'],
      ],
      today: 'Hoy:',
    },
    method: {
      kicker: 'Cómo se construye',
      title: 'Cuatro reglas que no se negocian.',
      items: [
        ['El problema, antes que la tecnología', 'Cada producto nace de un proceso real que cuesta tiempo o genera errores. Si no hay problema, no hay producto.'],
        ['Automatizar sin perder el control', 'La máquina prepara, propone y comprueba. Las decisiones que importan pasan por una persona y dejan rastro.'],
        ['Solo lo que se ha medido', 'Sin métricas inventadas. Cada resultado indica si está medido, estimado o es una hipótesis.'],
        ['Datos ficticios en cada demostración', 'Datos sintéticos en cada demostración y ninguna información de terceros.'],
      ],
    },
    journal: {
      kicker: 'Berceon Journal',
      title: 'Ideas sobre negocio, finanzas y tecnología.',
      lead: 'Artículos de fondo, escritos con calma y con fuentes comprobables.',
      cta: 'Ir al Journal',
    },
    creator: {
      kicker: 'Quién está detrás',
      quote: 'Berceon es un proyecto personal: lo diseña y lo construye <em>una sola persona</em>.',
      body: [
        'Soy Antonio Rodríguez Berceruelo. Trabajo en operaciones financieras y datos, y construyo Berceon fuera de mi jornada para explorar cómo la tecnología puede resolver problemas reales de negocio.',
        'Berceon no es una empresa constituida y no tiene clientes ni empleados. Es una marca tecnológica independiente en construcción, y esta web cuenta su estado tal como es.',
      ],
      role: 'Creador de Berceon',
      about: 'Sobre Berceon',
    },
    cta: {
      kicker: 'Contacto',
      title: '¿Hablamos?',
      lead: 'Si quieres comentar una idea, un producto o una oportunidad profesional, escríbeme directamente. Respondo yo.',
      primary: 'Contactar',
      secondary: ['LinkedIn', LINKEDIN],
    },
  },

  /* ---------- Productos (índice) ---------- */
  productsPage: {
    title: 'Productos',
    description: 'El ecosistema Berceon: Desk, Core, Docs y Flow, y las líneas futuras Insights, Labs y Agents. Cada producto indica su estado real.',
    kicker: 'Productos',
    h1: 'Un ecosistema que crece producto a producto.',
    lead: 'Berceon se construye por piezas. Algunas funcionan hoy, otras están en pruebas y otras son, de momento, una dirección de trabajo. Aquí se distingue con claridad cuál es cuál.',
    legendTitle: 'Tres estados y solo tres',
    legend: [
      ['functional', 'Existe, funciona y se usa. Puede ser de uso personal y no estar abierto al público.'],
      ['prototype', 'Hay piezas que funcionan, pero todavía no forman un producto completo.'],
      ['future', 'Es una dirección de trabajo. Sin capturas, sin fechas y sin botón de acceso.'],
    ],
    more: 'Ver el producto',
  },

  /* ---------- Fichas de producto ---------- */
  product: {
    labels: {
      status: 'Estado', audience: 'Para quién', availability: 'Disponibilidad', origin: 'Origen',
      problem: 'El problema', today: 'Qué hace hoy', vision: 'Hacia dónde va', related: 'En el ecosistema',
      now: 'Hoy', next: 'Siguiente', later: 'Más adelante', modules: 'Paneles', principles: 'Principios de diseño',
    },
    desk: {
      title: 'Berceon Desk',
      description: 'Berceon Desk es un espacio de trabajo personal que une tareas, agenda, notas y objetivos, con asistentes de IA que proponen y una persona que decide.',
      letter: 'D',
      h1: 'Tu trabajo, tu agenda y tus objetivos en un mismo escritorio.',
      lead: 'Desk es un espacio de trabajo personal que une tareas, calendario, notas y objetivos, y que permite a los asistentes de IA preparar el trabajo mientras tú decides.',
      cta: ['Preguntar por Desk', 'contact'],
      facts: [
        ['status', 'Funcional, en uso diario'],
        ['audience', 'Profesionales que organizan su propio trabajo'],
        ['availability', 'Aplicación de uso personal privado. Demo pública con datos ficticios'],
        ['origin', 'Proyecto personal de software'],
      ],
      caption: 'Capturas de la demo pública en escritorio y móvil. Todos los datos son ficticios.',
      shots: {
        desktop: 'Vista Hoy de la demo de Berceon Desk en escritorio, con la próxima cita, las prioridades y la agenda del día.',
        mobile: 'Vista Hoy de la demo en móvil, con la próxima cita, las prioridades y la barra de navegación inferior.',
      },
      demoGuide: {
        title: 'Prueba un día de ejemplo',
        steps: [
          ['Abre Hoy', 'Mira la próxima cita y las prioridades de la jornada ficticia. «Organízame el día» propone un horario y no cambia nada hasta que lo apruebas.'],
          ['Pasa a Agenda', 'En el móvil está dentro de «Más». Cambia de día para ver sus citas junto a las tareas.'],
          ['Apunta algo', 'Crea una nota o una tarea con «Apuntar» o el botón +. Al recargar vuelven los datos de ejemplo.'],
        ],
      },
      problem: {
        title: 'El trabajo está repartido en demasiados sitios.',
        body: [
          'Tareas en una aplicación, citas en otra, notas en una tercera y los objetivos del trimestre en un documento que nadie abre. Cada mañana empieza recomponiendo el día a mano.',
          'Los asistentes de IA pueden ayudar, pero solo si conocen ese contexto y si alguien conserva la última palabra sobre lo que hacen.',
        ],
      },
      features: [
        ['Captura en lenguaje natural', 'Una frase basta para crear una tarea, una nota, un recordatorio o un evento, con su fecha y su área.'],
        ['Agenda y tareas en Hoy', 'Consulta lo que tienes previsto, las tareas del día y lo que necesita respuesta.'],
        ['Proyectos y objetivos', 'Organiza las tareas por proyecto y sigue sus hitos dentro de cada objetivo.'],
        ['Calendarios conectados', 'Lectura de calendarios externos para ver compromisos y tareas en una sola agenda.'],
        ['Asistentes conectados', 'Los asistentes de IA compatibles pueden consultar la agenda y preparar tareas o notas a través de un conector. Tú decides qué hacer con sus propuestas.'],
        ['Aplicación instalable y avisos', 'Funciona como aplicación web instalable en el móvil, con acceso mediante llave de acceso (passkey) y notificaciones.'],
      ],
      audience: {
        title: 'Para quien organiza su propio trabajo.',
        body: 'Desk está pensado para profesionales con varias áreas a la vez —trabajo, proyectos, vida personal— que quieren un único sitio donde decidir qué importa hoy. Ahora mismo tiene un único usuario: su creador.',
      },
      roadmap: [
        ['Hoy', 'Aplicación en uso diario por su creador.'],
        ['Demo pública', 'Entorno de demostración con datos ficticios, para probar la aplicación sin cuenta.'],
        ['Más adelante', 'Configuración para otros usuarios. Sin fecha: dependerá de lo que enseñe el uso.'],
      ],
      related: [
        ['Docs', 'Los entregables en PDF y la lectura de documentos de Desk son el origen de Berceon Docs.'],
        ['Flow', 'Flow reúne procedimientos paso a paso y mapas de proceso; hoy es un prototipo con demo pública.'],
        ['Insights', 'Los resúmenes y las métricas de actividad apuntan a la línea de analítica.'],
      ],
      ctaBlock: { kicker: 'Berceon Desk', title: '¿Quieres saber cómo funciona?', lead: 'La aplicación personal sigue siendo privada. Puedes probar la demo con datos ficticios o contactar conmigo para saber cómo está construida.', primary: 'Contactar' },
    },
    core: {
      title: 'Berceon Core',
      description: 'Berceon Core es una plataforma de paneles para operaciones financieras, en uso diario en un entorno real, con una demo pública de datos ficticios.',
      letter: 'C',
      h1: 'Paneles para operaciones financieras, en uso diario.',
      lead: 'Core es una plataforma de paneles para operaciones financieras: saldo vivo, impagados, conciliación bancaria, riesgo, banco y clientes. Se usa a diario en un entorno real, y su demo pública solo contiene datos ficticios.',
      cta: ['Hablar sobre Core', 'contact'],
      facts: [
        ['status', 'Prototipo, en uso diario en un entorno real'],
        ['audience', 'Equipos de finanzas y operaciones'],
        ['availability', 'Demo pública con datos ficticios en core.berceon.es'],
      ],
      caption: 'Esquema ilustrativo, no una captura de pantalla. La demo pública solo contiene datos ficticios.',
      problem: {
        title: 'La operativa financiera vive entre bancos, hojas de cálculo y sistemas que no se hablan.',
        body: [
          'Saber cuánto hay en cada cuenta, qué cobros han llegado, qué facturas siguen pendientes y qué riesgo se acumula con cada cliente obliga a cruzar a mano extractos, listados y correos.',
          'Ese trabajo es repetitivo y sensible a errores, y sin embargo decide cosas importantes. Tenerlo a la vista en paneles claros es el primer paso para hacerlo bien.',
        ],
      },
      modulesLead: 'Seis paneles. En la demo pública, todos se muestran con datos ficticios.',
      modules: [
        ['Saldo vivo', 'Lo que está pendiente de cobro en cada momento.'],
        ['Impagados', 'Seguimiento de lo vencido y no cobrado.'],
        ['Conciliación bancaria', 'Cruce de los movimientos del banco con las operaciones.'],
        ['Riesgo', 'Exposición y concentración del riesgo.'],
        ['Banco', 'Cuentas y movimientos bancarios.'],
        ['Clientes', 'La situación de cada cliente en una sola vista.'],
      ],
      audience: {
        title: 'Para equipos de finanzas y operaciones.',
        body: 'Core está pensado para quienes siguen cada día cobros, impagados, riesgo y conciliación bancaria. Hoy se usa a diario en un entorno real; la demo pública permite verlo con datos ficticios.',
      },
      roadmap: [
        ['Hoy', 'Aplicación en uso diario en un entorno real y demo pública con datos ficticios.'],
        ['Siguiente', 'Seguir afinando los paneles con lo que enseña el uso diario.'],
        ['Más adelante', 'Sin fechas comprometidas: lo que cambie se contará aquí.'],
      ],
      related: [
        ['Flow', 'Flow reúne procedimientos paso a paso y mapas de proceso; también es un prototipo con demo pública.'],
        ['Docs', 'La lectura de facturas y justificantes podría alimentar los paneles financieros más adelante.'],
        ['Journal', 'Las decisiones de diseño se explicarán en artículos, empezando por la conciliación bancaria.'],
      ],
      ctaBlock: { kicker: 'Berceon Core', title: '¿Trabajas en finanzas u operaciones?', lead: 'Puedes probar la demo, que solo contiene datos ficticios, y contarme qué te parece. Me interesa la opinión de quien vive estos procesos cada día.', primary: 'Contactar' },
    },
    docs: {
      title: 'Berceon Docs',
      description: 'Berceon Docs es la línea de inteligencia documental de Berceon: lectura de documentos, extracción de datos con revisión humana y generación de documentos.',
      letter: 'D',
      h1: 'Documentos que se leen, se comprueban y se entienden.',
      lead: 'Docs agrupa las piezas de inteligencia documental de Berceon: leer fotografías y PDF, extraer sus datos indicando qué debe revisar una persona y generar documentos listos para compartir.',
      cta: ['Preguntar por Docs', 'contact'],
      facts: [
        ['status', 'Prototipo: componentes en uso dentro de Desk'],
        ['audience', 'Quien trabaja con facturas, justificantes e informes'],
        ['availability', 'No es todavía un producto independiente'],
        ['origin', 'Desarrollo propio, probado con documentos ficticios'],
      ],
      caption: 'Esquema de funcionamiento con un documento ficticio. No es una captura de un producto disponible.',
      problem: {
        title: 'Los datos importantes siguen llegando dentro de documentos.',
        body: [
          'Facturas, justificantes, contratos, informes: la información que mueve un proceso suele estar en un PDF o en una fotografía, y alguien tiene que copiarla a mano.',
          'La lectura automática ahorra ese trabajo, pero se equivoca. Lo que hace falta es una herramienta que diga qué ha leído con seguridad y qué conviene comprobar.',
        ],
      },
      features: [
        ['Lectura de fotografías y documentos', 'Interpretación de imágenes y PDF para obtener su contenido en forma de texto y datos. En uso hoy en el asistente personal de Berceon.'],
        ['Generación de documentos', 'Los resultados de un trabajo —un informe, una comparativa, un plan— se guardan como entregables y se exportan a PDF. En uso hoy dentro de Desk.'],
        ['Extracción con revisión', 'Cada campo extraído indicará si se ha leído con seguridad o necesita que alguien lo compruebe. En diseño.'],
      ],
      audience: {
        title: 'Para quien trabaja con documentos todos los días.',
        body: 'Administración, finanzas y operaciones: cualquier proceso que empieza con un documento que hay que leer, comprobar y trasladar a otro sistema.',
      },
      roadmap: [
        ['Hoy', 'Piezas sueltas que funcionan dentro de Desk y del asistente personal.'],
        ['Siguiente', 'Banco de pruebas con documentos ficticios para medir aciertos y errores de lectura.'],
        ['Más adelante', 'Producto independiente y conexión con Berceon Core. Sin fecha.'],
      ],
      related: [
        ['Desk', 'Docs nace de las funciones documentales de Desk y seguirá integrándose con él.'],
        ['Core', 'La lectura de facturas y justificantes podría alimentar los paneles financieros más adelante.'],
        ['Labs', 'Las mediciones de precisión seguirán el protocolo de Labs y se publicarán en el Journal.'],
      ],
      ctaBlock: { kicker: 'Berceon Docs', title: '¿Tienes un proceso lleno de documentos?', lead: 'Cuéntame cómo es. Me ayuda a decidir qué debe resolver Docs primero.', primary: 'Contactar' },
    },
  },

  /* ---------- Journal ---------- */
  journal: {
    title: 'Berceon Journal',
    description: 'Artículos, análisis e ideas sobre negocio, finanzas y operaciones, fintech, inteligencia artificial, automatización y productividad.',
    kicker: 'Berceon Journal',
    h1: 'Ideas sobre negocio, finanzas y tecnología.',
    lead: 'Artículos de fondo y notas de análisis. Escritos con calma, revisados por una persona y con fuentes que se pueden comprobar.',
    all: 'Todos',
    featured: 'Destacado',
    latest: 'Últimos artículos',
    searchLabel: 'Buscar en el Journal',
    searchPlaceholder: 'Buscar artículos',
    found: '{n} resultados',
    none: 'No hay artículos que coincidan.',
    minutes: 'min de lectura',
    by: 'Por',
    sources: 'Fuentes',
    accessed: 'consultado el',
    related: 'Sigue leyendo',
    tagsLabel: 'Etiquetas',
    tagTitle: 'Etiqueta',
    categoryTitle: 'Categoría',
    back: 'Volver al Journal',
    draft: 'Borrador',
    draftNotice: 'Este texto no está publicado: está pendiente de la revisión y la aprobación de su autor y solo es visible en la vista previa interna.',
    empty: {
      title: 'Los primeros artículos están en revisión.',
      body: 'El Journal publica solo textos comprobados por su autor, uno a uno. Estos son los primeros temas en preparación; aparecerán aquí cuando estén listos.',
      note: 'Sin fechas: se publican cuando están bien.',
      rss: 'Suscribirse por RSS',
    },
    upcoming: [
      ['La tecnología al servicio del negocio', 'negocio'],
      ['El futuro de la conciliación bancaria', 'finanzas-operaciones'],
      ['IA con supervisión humana', 'ia'],
      ['Cómo automatizar sin perder el control de un proceso', 'automatizacion'],
      ['Productividad personal y espacios de trabajo inteligentes', 'productividad'],
      ['Open Banking y el futuro de la gestión financiera', 'fintech'],
    ],
    categories: {
      negocio: 'Negocio',
      'finanzas-operaciones': 'Finanzas y operaciones',
      fintech: 'Fintech',
      ia: 'Inteligencia artificial',
      automatizacion: 'Automatización',
      productividad: 'Productividad',
      'producto-tecnologia': 'Producto y tecnología',
      ideas: 'Ideas',
    },
    categoryBase: '/journal/categoria/',
    tagBase: '/journal/etiqueta/',
    rules: {
      kicker: 'Normas editoriales',
      title: 'Cómo se escribe el Journal.',
      items: [
        ['Fuentes comprobables', 'Las afirmaciones de hecho citan documentos que cualquiera puede consultar.'],
        ['Revisión humana', 'Los textos pueden prepararse con ayuda de IA, pero nada se publica sin que su autor lo revise y lo apruebe.'],
        ['Sin contenido copiado', 'No se reproducen artículos de otros medios ni se publican noticias sin verificar.'],
      ],
    },
  },

  /* ---------- Casos de estudio ---------- */
  cases: {
    title: 'Casos de estudio',
    description: 'Los casos de estudio de Berceon documentan un problema, la solución y su resultado, distinguiendo lo medido de lo estimado.',
    kicker: 'Casos de estudio',
    h1: 'Casos de estudio, con la evidencia a la vista.',
    lead: 'Un caso de estudio solo es útil si se puede creer. Los de Berceon seguirán siempre la misma estructura y dirán con claridad qué se ha medido y qué no.',
    stateTitle: 'Todavía no hay casos publicados.',
    state: 'El primero documentará Berceon Desk cuando haya mediciones suficientes para contarlo con rigor. Hasta entonces, esta página explica cómo serán.',
    structureKicker: 'La estructura',
    structureTitle: 'Cinco apartados, siempre los mismos.',
    structure: [
      ['Contexto', 'Qué proceso es, quién lo hace y con qué herramientas.'],
      ['Problema', 'Qué cuesta tiempo, dónde aparecen los errores y cómo se sabía.'],
      ['Solución', 'Qué se construyó, qué se descartó y por qué.'],
      ['Resultado', 'Qué cambió, con cifras y con su grado de evidencia.'],
      ['Límites', 'Qué no se ha podido comprobar y qué queda por hacer.'],
    ],
    evidenceKicker: 'El grado de evidencia',
    evidenceTitle: 'Cada cifra lleva su etiqueta.',
    evidence: [
      ['Medido', 'Hay un registro que lo demuestra y un método que otra persona podría repetir.'],
      ['Estimado', 'Se apoya en datos parciales y en supuestos que se indican.'],
      ['Hipótesis', 'Es lo que se espera que ocurra. Aún no hay datos.'],
    ],
    cta: { kicker: 'Casos de estudio', title: '¿Quieres ver el primero cuando salga?', lead: 'Se anunciará en el Journal y en LinkedIn.', primary: 'Contactar' },
  },

  /* ---------- Sobre Berceon ---------- */
  about: {
    title: 'Sobre Berceon',
    description: 'Berceon es una marca tecnológica independiente creada por Antonio Rodríguez Berceruelo. Qué es, qué no es y cómo se construye.',
    kicker: 'Sobre Berceon',
    h1: 'La tecnología al servicio del negocio.',
    lead: 'Berceon es una marca tecnológica independiente que desarrolla herramientas de inteligencia financiera, productividad, datos y automatización. Empieza por lo pequeño y crece producto a producto.',
    what: {
      kicker: 'Qué es',
      title: 'Una marca para construir productos con criterio.',
      body: [
        'Berceon nace de una convicción sencilla: la tecnología solo sirve si resuelve un problema que alguien tiene de verdad. Por eso cada línea de trabajo parte de un proceso concreto —organizar una jornada, conciliar un banco, leer una factura— y no de una tecnología en busca de uso.',
        'El ecosistema se organiza en ocho líneas: Desk, Core, Docs, Flow, Insights, Labs, Agents y Journal. No todas existen todavía, y esta web lo dice en cada página.',
      ],
    },
    isnt: {
      kicker: 'Qué no es',
      title: 'Las cosas, por su nombre.',
      items: [
        ['No es una empresa constituida', 'Berceon es un proyecto personal. No hay sociedad, clientes, empleados ni ingresos.'],
        ['No vende nada', 'Ningún producto está a la venta. Las demos públicas solo contienen datos ficticios.'],
        ['No promete lo que no existe', 'Los productos se describen con uno de tres estados —funcional, prototipo o línea futura— y sin fechas que no se puedan cumplir.'],
        ['No usa datos de terceros', 'Todas las demostraciones se hacen con datos ficticios.'],
      ],
    },
    how: {
      kicker: 'Cómo se construye',
      title: 'Con asistentes de IA y con una persona al mando.',
      body: [
        'Berceon se desarrolla con ayuda de asistentes de inteligencia artificial que programan, revisan y documentan. Es una forma de trabajar eficaz, y también una responsabilidad: cada cambio se prueba, se revisa y lo aprueba una persona antes de publicarse.',
        'Esa misma regla se aplica a los productos. La automatización prepara y propone; las decisiones que importan las toma alguien que responde de ellas.',
      ],
    },
    creator: {
      kicker: 'Perfil',
      title: 'Antonio Rodríguez Berceruelo',
      role: 'Creador de Berceon',
      body: [
        'Trabajo en operaciones financieras y datos. Mi día a día consiste en entender procesos de negocio, encontrar dónde se pierde tiempo y convertir trabajo manual en herramientas.',
        'Berceon es el lugar donde construyo esas ideas por mi cuenta, fuera de mi jornada laboral y con mis propios medios: productos pequeños, bien pensados y explicados con honestidad.',
      ],
      facts: [
        ['Ámbito', 'Operaciones financieras, datos y automatización'],
        ['Herramientas', 'Python, SQL, hojas de cálculo, Power BI, desarrollo asistido por IA'],
        ['Idiomas de la web', 'Español e inglés; portugués previsto'],
        ['Ubicación', 'España'],
      ],
    },
    cta: { kicker: 'Contacto', title: '¿Hablamos?', lead: 'Ideas, productos u oportunidades profesionales: escríbeme directamente.', primary: 'Contactar', secondary: ['LinkedIn', LINKEDIN] },
  },

  /* ---------- Contacto ---------- */
  contact: {
    title: 'Contacto',
    description: 'Contacta con el creador de Berceon por LinkedIn o por correo electrónico. Sin formularios, sin cookies y sin seguimiento.',
    kicker: 'Contacto',
    h1: 'Hablemos.',
    lead: 'Si quieres comentar una idea, un producto o una oportunidad profesional, escríbeme. Al otro lado estoy yo, no un formulario.',
    items: [
      ['LinkedIn', 'Antonio Rodríguez Berceruelo', LINKEDIN],
      ['Correo', EMAIL, `mailto:${EMAIL}?subject=Berceon`],
      ['GitHub', 'github.com/antonioberce', GITHUB],
    ],
    asideTitle: 'Antes de escribir',
    aside: [
      ['Qué puedes esperar', 'Una respuesta personal, normalmente en pocos días.'],
      ['Qué no hay', 'Formularios, boletines ni seguimiento. Esta web no usa cookies ni analítica.'],
      ['Sobre los productos', 'Ninguno está a la venta. Puedo explicarte cómo funcionan y en qué punto están.'],
    ],
  },

  /* ---------- Legal ---------- */
  legalPage: {
    title: 'Aviso legal',
    description: 'Titularidad, condiciones de uso y propiedad intelectual del sitio web berceon.es.',
    kicker: 'Legal',
    h1: 'Aviso legal',
    updated: 'Última actualización: 19 de diciembre de 2026',
    sections: [
      ['Titular del sitio', [
        'El sitio web berceon.es es un sitio personal cuyo titular es Antonio Rodríguez Berceruelo, persona física residente en España.',
        `Contacto: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
        '«Berceon» es el nombre de un proyecto personal. No corresponde a una sociedad mercantil constituida ni inscrita.',
      ]],
      ['Naturaleza del sitio', [
        'Este sitio (berceon.es) tiene carácter informativo. No ofrece servicios de pago y no permite contratar ni comprar. Sus únicas zonas interactivas son las demostraciones de producto, publicadas en subdominios propios (core.berceon.es, flow.berceon.es y desk-demo.berceon.es), que solo contienen datos ficticios.',
        'Los productos descritos indican su estado real (funcional, prototipo o línea futura). La descripción de una línea futura no supone un compromiso de disponibilidad ni de plazos.',
      ]],
      ['Propiedad intelectual', [
        'Los textos, el diseño, los diagramas y el código de este sitio son obra de su titular, salvo que se indique otra cosa. Puedes citarlos con mención de la fuente y enlace a la página original.',
        'Las tipografías Inter y Plus Jakarta Sans se distribuyen bajo la licencia SIL Open Font License 1.1.',
        'Las marcas y los nombres de terceros que puedan mencionarse pertenecen a sus respectivos titulares y se citan solo con fines informativos.',
      ]],
      ['Responsabilidad', [
        'El contenido se ofrece con fines informativos y se procura mantenerlo exacto y actualizado, sin que ello constituya asesoramiento profesional, financiero ni jurídico.',
        'Los enlaces a sitios de terceros se facilitan como referencia. El titular no responde de su contenido ni de su disponibilidad.',
      ]],
      ['Legislación aplicable', [
        'Este aviso se rige por la legislación española.',
      ]],
    ],
  },
  privacyPage: {
    title: 'Privacidad y cookies',
    description: 'berceon.es no usa cookies ni analítica y no recoge datos mediante formularios. Qué datos técnicos se tratan y cómo ejercer tus derechos.',
    kicker: 'Legal',
    h1: 'Privacidad y cookies',
    updated: 'Última actualización: 19 de diciembre de 2026',
    sections: [
      ['En pocas palabras', [
        'Este sitio no usa cookies, no incluye herramientas de analítica ni de publicidad, no carga recursos de terceros y no tiene formularios. No se elabora ningún perfil de quien lo visita.',
        'Las demos (core.berceon.es, flow.berceon.es y desk-demo.berceon.es) guardan tus preferencias y los cambios que hagas en el almacenamiento local de tu navegador. No envían esos datos a ningún servidor, no usan cookies de seguimiento y solo contienen datos ficticios.',
      ]],
      ['Responsable', [
        `Antonio Rodríguez Berceruelo. Contacto: <a href="mailto:${EMAIL}">${EMAIL}</a>.`,
      ]],
      ['Datos técnicos de navegación', [
        'El sitio se sirve desde un proveedor de alojamiento (Render) y su red de distribución. Como cualquier servidor web, ese proveedor puede registrar datos técnicos de cada petición —dirección IP, fecha y hora, página solicitada y tipo de navegador— para prestar el servicio y protegerlo frente a usos indebidos.',
        'El titular del sitio no utiliza esos registros para identificar a los visitantes ni los combina con otros datos.',
      ]],
      ['Si me escribes', [
        'Si contactas por correo electrónico o por LinkedIn, tus datos (nombre, dirección y contenido del mensaje) se usarán únicamente para responderte. La base jurídica es tu propia solicitud. No se ceden a terceros ni se usan para enviarte comunicaciones comerciales.',
        'Los mensajes se conservan el tiempo necesario para atender la conversación. Puedes pedir en cualquier momento que se eliminen.',
      ]],
      ['Tus derechos', [
        'Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a la dirección de contacto. Si consideras que no se han atendido correctamente, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
      ]],
      ['Demos de producto', [
        'Las demostraciones de Berceon Core (core.berceon.es), Berceon Flow (flow.berceon.es) y Berceon Desk (desk-demo.berceon.es) se publican en subdominios propios y solo contienen datos ficticios.',
        'Para funcionar, guardan en el almacenamiento local de tu navegador tus preferencias y los cambios que hagas en ellas. Esos datos no se envían a ningún servidor y puedes borrarlos cuando quieras desde los ajustes del navegador.',
        'Las demos no usan cookies de seguimiento, analítica ni publicidad. Como en este sitio, el proveedor de alojamiento puede registrar los datos técnicos de cada petición.',
      ]],
      ['Cookies', [
        'Este sitio no instala cookies propias ni de terceros, ni utiliza almacenamiento local para seguir tu navegación. Por eso no verás un aviso de cookies.',
        'Las demos usan el almacenamiento local del navegador solo para lo descrito en «Demos de producto», nunca para seguir tu navegación, y no usan cookies de seguimiento.',
        'La tipografía se sirve desde este mismo dominio; no se hacen peticiones a servicios externos de fuentes.',
      ]],
    ],
  },

  /* ---------- Sistema de diseño ---------- */
  system: {
    title: 'Sistema de diseño',
    description: 'Referencia visual del sistema de diseño de Berceon: color, tipografía, espaciado y componentes.',
    kicker: 'Referencia interna',
    h1: 'Sistema de diseño',
    lead: 'La identidad de Berceon en una página: colores, tipografía, espaciado y componentes tal como se usan en esta web y en los productos.',
    sections: { color: 'Color', type: 'Tipografía', space: 'Espacio y forma', brand: 'Marca y productos', components: 'Componentes', states: 'Estados' },
    colors: [
      ['Noche', '#0A1030', 'Texto principal y bloques oscuros'], ['Zafiro', '#1250E6', 'Acción principal, enlaces, foco'], ['Zafiro profundo', '#0831AC', 'Pulsado y texto sobre tinte'],
      ['Franja', '#A9CBFF', 'La luz de la marca; acento sobre oscuro'], ['Tinte de zafiro', '#E9EFFF', 'Fondo de etiqueta funcional'], ['Perla alterna', '#F2F1EC', 'Fondo alterno'],
      ['Perla', '#FBFAF7', 'Fondo general'], ['Blanco', '#FFFFFF', 'Superficies'], ['Gris azulado', '#565E80', 'Texto secundario'],
    ],
    typeNote: 'Plus Jakarta Sans para titulares y logotipo (pesos 620 y 640); Inter para el texto (400). Las dos, variables y servidas desde el propio dominio.',
    samples: [['Display', 'Tecnología para trabajar mejor'], ['Título 2', 'Un ecosistema que crece'], ['Título 3', 'Automatizar sin perder el control'], ['Entradilla', 'Herramientas diseñadas para resolver problemas reales de negocio.'], ['Texto', 'Cada producto nace de un proceso real que cuesta tiempo o genera errores.'], ['Nota', 'Representación ilustrativa con datos ficticios.']],
    spaceNote: 'Escala de 4 px: 4, 8, 12, 16, 24, 32, 48, 64 y 96. Radios de 6, 10, 16, 21 y 28 px (los dos últimos, los de la marca). Retícula de 12 columnas con ancho máximo de 1216 px.',
    primary: 'Acción principal', ghost: 'Acción secundaria', linkLabel: 'Enlace con flecha',
    fieldLabel: 'Campo de búsqueda', chipsLabel: 'Filtros', tableLabel: 'Tabla',
    table: { head: ['Línea', 'Qué es', 'Estado'], rows: [['Desk', 'Productividad', 'functional'], ['Core', 'Finanzas', 'prototype'], ['Insights', 'Datos', 'future']] },
  },

  notFound: {
    title: 'Página no encontrada',
    description: 'La página que buscas no existe o ha cambiado de dirección.',
    kicker: 'Error 404',
    h1: 'Esta página no existe.',
    lead: 'Puede que el enlace esté anticuado o que la dirección tenga un error.',
    primary: 'Volver al inicio',
    secondary: 'Ver productos',
  },
};
