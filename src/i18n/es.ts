export const es = {
  meta: {
    title: "Diseño y desarrollo web a medida | dishape",
    description:
      "La misma persona diseña, programa, publica y mantiene tu web. Diseño, desarrollo, infraestructura y analítica en un solo lugar, sin coordinar proveedores.",
  },
  nav: {
    work: "Trabajos",
    services: "Servicios",
    ai: "IA",
    process: "Proceso",
    stack: "Stack",
    benefits: "Beneficios",
    blog: "Blog",
    contact: "Contacto",
    audit: "Auditoría",
    cta: "Hablemos",
    book: "Agendar 10 min",
  },
  hero: {
    badge: "Disponible para nuevos proyectos",
    // Una línea por renglón; el hero las escalona.
    lines: [
      "Sitios web rápidos,",
      "bien diseñados",
      "y fáciles de encontrar,",
      "para profesionales",
      "y negocios.",
    ],
    subtitle:
      "Diseño, desarrollo, servidor y analítica a cargo de la misma persona, que además mantiene el sitio después de publicarlo.",
    ctaPrimary: "Agendar 10 min",
    ctaSecondary: "Escribir por WhatsApp",
  },
  trust: {
    // Datos de industria con fuente — usados como lente diagnóstica, no como resultados propios.
    // Los casos reales van en la sección Trabajos; acá no hay testimonios.
    caption: "Lo que está en juego cuando un sitio está mal hecho",
    metrics: [
      { prefix: "", count: 53, suffix: "%", label: "abandona un sitio que tarda más de 3 s en cargar" },
      { prefix: "+", count: 8, suffix: "%", label: "más conversión por cada 0,1 s de mejora en velocidad" },
      { prefix: "", count: 68, suffix: "%", label: "de las experiencias online empiezan en un buscador" },
      { prefix: "−", count: 24, suffix: "%", label: "menos abandono al cumplir Core Web Vitals" },
    ],
    stance:
      "Por eso en cada proyecto el rendimiento es lo primero que resuelvo, antes que cualquier otra capa. Es la base sobre la que se apoya todo lo demás.",
    sources: "Fuentes: Google · Deloitte · BrightEdge",
  },
  value: {
    eyebrow: "Cómo se trabaja",
    title: "Un solo interlocutor para todo el proyecto.",
    intro:
      "Coordinar diseñador, programador, administrador de servidores y agencia por separado cuesta tiempo, y el margen de cada uno se suma a la factura. Acá hay una sola persona que domina todas las piezas y responde por cómo encajan entre sí.",
    items: [
      ["user", "Un único interlocutor", "El trato es directo con quien diseña, programa y publica el proyecto. Sin intermediarios que traduzcan lo que el negocio necesita."],
      ["timer", "Menos fricción", "Sin reuniones entre equipos ni esperas entre proveedores. El proyecto avanza en una sola dirección."],
      ["wallet", "Menos costo", "Una sola persona en lugar de tres o cuatro proveedores. El presupuesto va al producto, no a coordinar el overhead."],
      ["layers", "Decisiones con criterio", "Cada decisión técnica se toma con el panorama completo: diseño, rendimiento, seguridad y escalabilidad alineados desde el inicio."],
    ],
  },
  work: {
    label: "Trabajos",
    title: "Sitios hechos y en producción.",
    intro: "Diseño, desarrollo, servidor y mantenimiento a cargo de la misma persona.",
    visit: "Ver sitio",
    items: [
      {
        key: "vaportec",
        name: "Vaportec",
        domain: "vaportec.com.ar",
        url: "https://vaportec.com.ar",
        body: "Fabricante de juntas rotativas en Munro. Sitio migrado de WordPress a Astro, en español e inglés, con catálogo de productos y panel propio para cargarlos.",
        tags: "Diseño · Desarrollo · Migración · Servidor",
        alt: "Portada del sitio de Vaportec",
      },
      {
        key: "apc",
        name: "APC Brokers",
        domain: "apcbrokers.com.ar",
        url: "https://apcbrokers.com.ar",
        body: "Broker de seguros. Una página por cada seguro, con formulario de cotización que guarda cada pedido.",
        tags: "Diseño · Desarrollo · Formularios · Servidor",
        alt: "Portada del sitio de APC Brokers",
      },
      {
        key: "orca",
        name: "ORCA",
        domain: "orca.dishape.dev",
        url: "https://orca.dishape.dev",
        body: "Software para call centers, producto propio. Web pública, demo en vivo y la aplicación completa.",
        tags: "Producto · Diseño · Desarrollo · Infraestructura",
        alt: "Portada del sitio de ORCA",
      },
    ],
  },
  services: {
    eyebrow: "Servicios",
    title: "Servicios",
    intro: "Todo lo que un proyecto necesita para funcionar bien y convertir visitas en clientes.",
    more: "Páginas dedicadas:",
    items: [
      ["pen-tool", "Diseño UI/UX", "Interfaces ordenadas, donde cada elemento guía al usuario hacia la acción que importa: comprar, contactar, registrarse."],
      ["code", "Desarrollo a medida", "Aplicaciones hechas para el negocio, no adaptadas de una plantilla. Código propio que se puede mantener y ampliar sin reescribir desde cero."],
      ["database", "Bases de datos", "Modelado y optimización de datos pensados desde el inicio para que las consultas sigan siendo rápidas cuando el volumen crezca."],
      ["plug", "Integraciones con terceros", "Pasarelas de pago, CRMs, APIs y automatizaciones conectadas a los sistemas que el negocio ya usa."],
      ["server", "Infraestructura y hosting", "Servidores, dominios, certificados SSL y despliegue automático. La parte que casi nadie ve y que define si el sitio se cae o aguanta."],
      ["bar-chart-3", "Analítica y conversión", "Medición de eventos reales para saber qué hacen los visitantes y dónde se van. Sin datos, optimizar es adivinar."],
    ],
  },
  ai: {
    eyebrow: "IA y automatización",
    title: "IA aplicada a problemas concretos, no a la moda",
    intro:
      "Inteligencia artificial puesta donde reduce trabajo manual o mejora la atención: respuestas a toda hora, procesos que corren solos y decisiones apoyadas en datos. Solo donde hay un problema real que resolver.",
    items: [
      ["bot", "Chatbots y asistentes", "Atención a toda hora con IA entrenada sobre la información del negocio, que responde con su tono y deriva a una persona cuando hace falta."],
      ["workflow", "Automatización de procesos", "Flujos que se encargan de las tareas repetitivas: clasificar, responder, cargar y mover datos sin intervención manual."],
      ["share-2", "Agentes y MCP", "La IA conectada a las herramientas y los datos del negocio vía Model Context Protocol, para que ejecute acciones y no solo responda."],
      ["database", "Datos inteligentes (RAG)", "Búsqueda y respuestas sobre los documentos propios del negocio, con análisis y enriquecimiento automático."],
    ],
  },
  process: {
    eyebrow: "Proceso",
    title: "Cómo trabajo",
    intro: "Un proceso claro y predecible, con un precio cerrado antes de empezar.",
    steps: [
      ["1", "Definición de objetivos", "Primero entiendo el negocio, sus usuarios y qué resultado se busca. De ahí salen el alcance, las prioridades y las métricas de éxito."],
      ["2", "Diseño y propuesta técnica", "Diseño de la interfaz, definición de la arquitectura y una propuesta con tiempos, entregables y precio cerrado."],
      ["3", "Desarrollo e integraciones", "El producto se construye por partes, con entregas parciales. En cada etapa hay algo funcionando para ver, no solo al final."],
      ["4", "Lanzamiento y optimización", "Puesta en producción, monitoreo, analítica y mejoras apoyadas en los datos reales de uso."],
    ],
  },
  stack: {
    eyebrow: "Stack",
    title: "Con qué trabajo",
    intro:
      "Cada capa elegida por una razón, no por moda. Esto es lo que corro en producción.",
    groups: [
      ["Frontend", ["React", "Next.js", "TypeScript", "Tailwind CSS", "Astro"]],
      ["Backend", ["Node.js", "Express", "PHP", "Laravel", "APIs REST"]],
      ["Bases de datos", ["PostgreSQL", "MySQL", "MongoDB", "Redis", "Firebase", "Supabase"]],
      ["Infraestructura / DevOps", ["Vercel", "AWS", "VPS", "Docker", "CI/CD", "Nginx", "Cloudflare"]],
      ["Analytics & Pagos", ["Google Analytics", "GTM", "Search Console", "Stripe", "MercadoPago", "Mailing"]],
    ],
  },
  results: {
    eyebrow: "Beneficios",
    title: "Beneficios para tu negocio",
    intro:
      "La parte que se nota en el negocio: que el sitio cargue, que aparezca en Google y que la venta se concrete sin fricción.",
    cta: "Hablemos de tu proyecto",
    items: [
      ["gauge", "Velocidad real", "Core Web Vitals en verde y tiempos de carga bajos. Cada décima de segundo cuenta: mejora la conversión y el puesto en Google."],
      ["search", "SEO técnico desde el día uno", "Estructura, metadatos y rendimiento resueltos desde el inicio, cuando corregirlos es barato y no una reconstrucción."],
      ["shield-check", "Seguridad y backups", "HTTPS, protección ante ataques y copias de seguridad automáticas, para que un incidente no se lleve puesto el negocio."],
      ["credit-card", "Pagos y automatización", "Stripe, MercadoPago y flujos automáticos que cobran, facturan y registran sin pasos manuales que se traben."],
      ["wrench", "Soporte y mantenimiento", "Actualizaciones, monitoreo y soporte después del lanzamiento. El sitio no queda abandonado el día que sale a producción."],
      ["smartphone", "Impecable en el celular", "Donde la mayoría de los clientes entra primero. El sitio se ve y funciona bien en cualquier pantalla, sin versiones rotas."],
    ],
  },
  contact: {
    eyebrow: "Contacto",
    title: "¿Listo para empezar tu proyecto?",
    intro:
      "Con una descripción breve del proyecto, devuelvo una propuesta clara en menos de 24 horas.",
    form: {
      name: "Nombre *",
      namePh: "Tu nombre",
      email: "Email *",
      emailPh: "tu@email.com",
      company: "Empresa (opcional)",
      companyPh: "Nombre de tu empresa",
      message: "Mensaje *",
      messagePh: "Una breve descripción del proyecto: qué se necesita y en qué plazos.",
      submit: "Enviar mensaje",
      sending: "Enviando…",
      success: "Mensaje enviado. Respondo en menos de 24 horas.",
      error: "El mensaje no se pudo enviar. Otra opción es escribir por WhatsApp.",
      // Escrito para quien llega desde un reporte de auditoría: es el mensaje
      // del visitante, no nuestro, y queda editable. Dice de qué sitio habla y
      // deja el link del reporte; no enumera hallazgos, que ya están ahí.
      // Neutro respecto del resultado — un reporte sin problemas también
      // termina acá. {url} y {report} los completa src/scripts/contact.ts.
      auditPrefill:
        "Hice la auditoría de {url} y quiero hablar de lo que salió en el reporte:\n{report}\n\n",
    },
    asideTitle: "¿Hablamos directo?",
    asideBody:
      "Para una conversación más directa, o si el proyecto ya está definido, cualquiera de estos canales sirve.",
    calendlyLabel: "Videollamada",
    calendlyValue: "Agendar llamada de 10 min",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    whatsappPrefill: "Hola! Me interesa hablar sobre un proyecto.",
    responseTime: "Respuesta en menos de 24 hs",
  },
  footer: {
    tagline: "Diseño, desarrollo e infraestructura web de una sola mano.",
    rights: "Todos los derechos reservados.",
    sectionsTitle: "Secciones",
    servicesTitle: "Servicios",
    elsewhereTitle: "En otros lados",
  },
  servicePages: {
    web: {
      slug: "desarrollo-web",
      navLabel: "Desarrollo web",
      metaTitle: "Desarrollo web a medida para empresas | dishape",
      metaDescription:
        "Sitios y aplicaciones web a medida, diseñados, programados y mantenidos por una sola persona. Código propio, rápido y pensado para convertir visitas en clientes.",
      eyebrow: "Desarrollo web",
      h1: "Desarrollo web a medida, de la primera línea de código al deploy.",
      subtitle:
        "Sitios y aplicaciones hechos para tu negocio, no adaptados de una plantilla. La misma persona los diseña, los programa, los publica y los mantiene.",
      ctaPrimary: "Hablemos de tu proyecto",
      ctaSecondary: "Ver todo lo que hago",
      back: "Volver al inicio",
      includes: {
        eyebrow: "Qué incluye",
        title: "Todo lo que necesita el proyecto, en un solo lugar",
        intro:
          "Desde el diseño hasta el servidor donde corre. Una sola persona responde por cómo encaja cada pieza.",
        items: [
          ["pen-tool", "Diseño de la interfaz", "Pantallas pensadas para guiar al usuario hacia la acción que importa, no solo para que se vean bien."],
          ["code", "Código propio", "Aplicaciones que se pueden mantener y ampliar sin reescribir desde cero cuando el negocio crece."],
          ["gauge", "Rendimiento desde el inicio", "Core Web Vitals en verde y tiempos de carga bajos, resueltos durante el desarrollo y no después."],
          ["search", "SEO técnico", "Estructura, metadatos y velocidad listos para que Google entienda e indexe el sitio."],
          ["smartphone", "Responsive real", "El sitio funciona igual de bien en el celular, donde entra la mayoría de los clientes."],
          ["server", "Deploy y mantenimiento", "Puesta en producción, hosting y soporte después del lanzamiento. El sitio no queda abandonado."],
        ],
      },
      why: {
        eyebrow: "Por qué importa",
        title: "La velocidad no es un detalle técnico, es conversión",
        body:
          "El 53 % de los visitantes abandona un sitio que tarda más de 3 segundos en cargar, y cada 0,1 s de mejora puede sumar hasta un 8 % de conversión. Por eso el rendimiento es lo primero que resuelvo, antes que cualquier otra capa.",
        points: [
          ["Un único responsable", "El trato es directo con quien diseña y programa, sin intermediarios que traduzcan lo que el negocio necesita."],
          ["Sin sorpresas", "Precio cerrado antes de empezar y entregas parciales para ver el avance en cada etapa."],
          ["Pensado para crecer", "La arquitectura se define para que sumar funciones más adelante no implique rehacer todo."],
        ],
      },
    },
    ecommerce: {
      slug: "tienda-online",
      navLabel: "Tienda online",
      metaTitle: "Tienda online a medida | dishape",
      metaDescription:
        "Tiendas online propias, rápidas y listas para vender. Pagos con Stripe y MercadoPago, integraciones y analítica, desarrolladas y mantenidas por una sola persona.",
      eyebrow: "Tienda online",
      h1: "Una tienda online propia, lista para vender sin fricción.",
      subtitle:
        "Tu propio e-commerce, no un alquiler en una plataforma que cobra comisión por venta. Rápido, integrado con tus medios de pago y pensado para que la compra se concrete.",
      ctaPrimary: "Hablemos de tu proyecto",
      ctaSecondary: "Ver todo lo que hago",
      back: "Volver al inicio",
      includes: {
        eyebrow: "Qué incluye",
        title: "De la vidriera al checkout, todo conectado",
        intro:
          "Una tienda no es solo un catálogo: es pagos, stock, envíos y datos funcionando juntos sin que nada se trabe.",
        items: [
          ["credit-card", "Pagos integrados", "Stripe y MercadoPago conectados para cobrar sin redirecciones que pierdan la venta."],
          ["package", "Catálogo y stock", "Gestión de productos, variantes e inventario adaptada a cómo trabaja tu negocio."],
          ["gauge", "Carga rápida", "Cada décima cuenta: una tienda lenta es una venta perdida antes de empezar."],
          ["smartphone", "Compra desde el celular", "La mayoría compra desde el teléfono. El checkout funciona impecable en cualquier pantalla."],
          ["bar-chart-3", "Analítica de ventas", "Medición de eventos reales para saber dónde se cae la compra y dónde optimizar."],
          ["plug", "Integraciones", "Facturación, envíos, CRM y automatizaciones conectadas a los sistemas que ya usas."],
        ],
      },
      why: {
        eyebrow: "Por qué importa",
        title: "Una tienda propia no te cobra comisión por cada venta",
        body:
          "Las plataformas de alquiler se llevan un porcentaje de cada operación y te atan a sus reglas. Una tienda a medida es tuya: el margen queda en tu negocio y las decisiones también.",
        points: [
          ["Sin comisión por venta", "Pagas el desarrollo una vez, no un porcentaje de cada compra para siempre."],
          ["Control total", "Diseño, reglas y datos son tuyos, sin depender de lo que permita una plataforma cerrada."],
          ["Optimizada para convertir", "Cada paso del checkout pensado para reducir el abandono, con datos para seguir mejorando."],
        ],
      },
    },
    ai: {
      slug: "chatbots-ia",
      navLabel: "Chatbots & IA",
      metaTitle: "Chatbots e IA para empresas | dishape",
      metaDescription:
        "Chatbots y asistentes con IA entrenados sobre la información de tu negocio. Atención a toda hora, integrados a tus herramientas, aplicados a problemas concretos.",
      eyebrow: "Chatbots & IA",
      h1: "IA aplicada a tu negocio, no a la moda.",
      subtitle:
        "Chatbots y asistentes entrenados sobre tu propia información, que responden a toda hora con tu tono y derivan a una persona cuando hace falta.",
      ctaPrimary: "Hablemos de tu proyecto",
      ctaSecondary: "Ver todo lo que hago",
      back: "Volver al inicio",
      includes: {
        eyebrow: "Qué incluye",
        title: "Atención que no duerme, entrenada sobre tu negocio",
        intro:
          "No un bot enlatado: un asistente que conoce tu información, habla con tu tono y sabe cuándo dar paso a una persona.",
        items: [
          ["bot", "Chatbots a medida", "Atención automática entrenada sobre la información real del negocio, no respuestas genéricas."],
          ["clock", "Disponible 24/7", "Responde consultas a cualquier hora, sin que se pierda una oportunidad por horario."],
          ["database", "Datos propios (RAG)", "Búsqueda y respuestas sobre tus documentos, con análisis y enriquecimiento automático."],
          ["share-2", "Agentes y MCP", "La IA conectada a tus herramientas vía Model Context Protocol, para que ejecute acciones y no solo responda."],
          ["workflow", "Deriva cuando hace falta", "Identifica cuándo una consulta necesita una persona y pasa el contexto completo."],
          ["bar-chart-3", "Medición", "Registro de qué preguntan los usuarios para mejorar la atención con datos."],
        ],
      },
      why: {
        eyebrow: "Por qué importa",
        title: "La IA suma cuando resuelve un problema real, no cuando está de moda",
        body:
          "Puesta donde corresponde, la IA reduce trabajo manual y mejora la atención: respuestas inmediatas, procesos que corren solos y decisiones apoyadas en datos. Puesta de adorno, solo agrega ruido.",
        points: [
          ["Sobre un problema concreto", "Primero el problema, después la herramienta. La IA va solo donde hay algo real que resolver."],
          ["Integrada, no aislada", "Conectada a las herramientas y datos que ya usas, para que ejecute y no solo conteste."],
          ["Con tu voz", "Entrenada sobre tu información y tu tono, para que la atención se sienta parte del negocio."],
        ],
      },
    },
    automation: {
      slug: "automatizacion",
      navLabel: "Automatización",
      metaTitle: "Automatización de procesos | dishape",
      metaDescription:
        "Automatización de tareas repetitivas y flujos de trabajo: clasificar, responder, cargar y mover datos sin intervención manual. Integrado a las herramientas que ya usas.",
      eyebrow: "Automatización",
      h1: "Las tareas repetitivas se las dejas al software.",
      subtitle:
        "Flujos que se encargan del trabajo manual y repetitivo: clasificar, responder, cargar y mover datos entre tus sistemas, sin que nadie tenga que hacerlo a mano.",
      ctaPrimary: "Hablemos de tu proyecto",
      ctaSecondary: "Ver todo lo que hago",
      back: "Volver al inicio",
      includes: {
        eyebrow: "Qué incluye",
        title: "Menos trabajo manual, menos errores",
        intro:
          "Todo lo que hoy alguien hace a mano de forma repetitiva es candidato a automatizarse: tiempo que vuelve al negocio.",
        items: [
          ["workflow", "Flujos a medida", "Automatizaciones diseñadas sobre cómo trabaja tu negocio, no plantillas rígidas."],
          ["plug", "Conexión entre sistemas", "Tus herramientas, CRMs y APIs hablando entre sí sin copiar y pegar datos."],
          ["mail", "Respuestas automáticas", "Mensajes, notificaciones y seguimientos que salen solos en el momento justo."],
          ["database", "Carga y movimiento de datos", "Información que se clasifica, registra y mueve entre sistemas sin intervención manual."],
          ["file-text", "Reportes automáticos", "Informes que se generan y envían solos, listos para tomar decisiones."],
          ["shield-check", "Menos errores", "Lo que hace el software no se olvida ni se equivoca al tipear. Menos errores, menos retrabajo."],
        ],
      },
      why: {
        eyebrow: "Por qué importa",
        title: "El tiempo en tareas repetitivas es tiempo que no vuelve",
        body:
          "Cada proceso manual cuesta horas y abre la puerta a errores. Automatizarlo libera ese tiempo para lo que de verdad mueve el negocio, y baja el costo de cada operación.",
        points: [
          ["Tiempo recuperado", "Las horas que hoy se van en tareas repetitivas vuelven al trabajo que importa."],
          ["Menos errores", "El software no se cansa ni se distrae: la misma tarea sale igual siempre."],
          ["Escala sin sumar costos", "Más volumen no significa más trabajo manual ni más gente para lo mismo."],
        ],
      },
    },
  },
  blog: {
    metaTitle: "Blog | dishape",
    metaDescription:
      "Artículos sobre desarrollo web, tiendas online, rendimiento e IA aplicada a negocios. Respuestas claras a lo que conviene saber antes de encarar un proyecto.",
    eyebrow: "Blog",
    title: "Notas sobre web, negocio y conversión",
    intro:
      "Lo que conviene saber antes de encarar un proyecto: precios, decisiones técnicas y por qué algunas cosas mueven las ventas y otras no.",
    readingSuffix: "de lectura",
    back: "Volver al blog",
    postedOn: "Publicado el",
    updatedOn: "Actualizado el",
    relatedTitle: "Servicio relacionado",
    ctaTitle: "¿Tienes un proyecto en mente?",
    ctaBody:
      "Con una descripción breve, te devuelvo una propuesta clara en menos de 24 horas.",
    ctaButton: "Hablemos de tu proyecto",
  },
  consent: {
    message:
      "Usamos cookies para medir el tráfico y mejorar tu experiencia. Se pueden aceptar o rechazar.",
    accept: "Aceptar",
    reject: "Rechazar",
  },
  audit: {
    meta: {
      // 56 characters: this string is the landing's <title>, and the tool warns
      // any visitor whose title runs past TITLE_MAX (60). Pinned by
      // tests/unit/i18n-audit.spec.ts against the constant itself.
      title: "Auditoría web gratis | Diagnóstico de tu sitio | dishape",
      description:
        "Basta con la URL de tu sitio para obtener un diagnóstico técnico: SEO, rendimiento y cómo se ve tu web al compartirla. Gratis y sin registro.",
      // schema.org WebApplication.name — the product's name, not the SEO
      // title. The pipe-delimited title above is written for a SERP snippet;
      // as a schema name it reads as three fragments glued together.
      appName: "Auditoría web dishape",
    },
    hero: {
      eyebrow: "Herramienta gratuita",
      title: "¿Qué está frenando a tu sitio?",
      subtitle:
        "Un diagnóstico técnico de tu web en menos de un minuto: qué ve Google, qué tan rápido carga y cómo se ve cuando alguien comparte el link. Sin registro y sin costo.",
      // Accessible name for the URL field; the design shows only a placeholder.
      label: "Dirección de tu sitio",
      placeholder: "tusitio.com",
      submit: "Analizar mi sitio",
      analyzing: "Analizando…",
      disclaimer: "Analizamos la página que indiques, no todo el sitio.",
    },
    whatWeCheck: {
      // {count} comes from the check registry, never from a typed number — and
      // the registry holds SEO and sharing only. Performance is measured by
      // PageSpeed, not counted, so the eyebrow names it apart instead of
      // letting the number appear to cover the third card below it.
      eyebrow: "{count} chequeos + rendimiento",
      title: "Qué revisa el análisis.",
      // Deliberately not report.categoryIntro: those say "esta página",
      // meaning the audited page. On the landing nothing has been audited yet,
      // so the same sentence would point at nothing.
      cards: {
        seo: "Título, meta descripción, canónica, encabezados, sitemap, hreflang y HTTPS: lo que Google necesita para entender una página.",
        social:
          "Open Graph, Twitter Card y favicon: lo que decide cómo se ve un link cuando alguien lo pega en WhatsApp o LinkedIn.",
        perf: "Velocidad de carga medida con la API de PageSpeed Insights de Google, con datos de laboratorio y de usuarios reales cuando el sitio tiene tráfico suficiente.",
      },
    },
    errors: {
      url_invalid: "Esa dirección no parece válida. El formato esperado es algo como tusitio.com",
      url_blocked: "No podemos analizar direcciones internas o privadas.",
      url_unreachable: "No pudimos acceder a esa página. ¿Está en línea?",
      not_html: "Esa dirección no devuelve una página web.",
      too_large: "La página es demasiado pesada para analizarla.",
      rate_limited: "Alcanzaste el límite de análisis. En un rato vuelve a estar disponible.",
      server: "Algo falló de nuestro lado. Intenta de nuevo.",
    },
    report: {
      auditedOn: "Analizado el",
      urgent: "Lo más urgente",
      urgentEmpty: "No encontramos problemas críticos en esta página.",
      categories: {
        seo: "SEO técnico",
        social: "Al compartir",
        perf: "Rendimiento",
      },
      categoryIntro: {
        seo: "Qué encuentra Google cuando entra a esta página.",
        social: "Qué ve alguien cuando comparte el link en WhatsApp o LinkedIn.",
        perf: "Qué tan rápido carga, medido por Google.",
      },
      passedCount: "{passed} de {total} chequeos",
      showPassed: "Ver los {count} chequeos que pasaron",
      // Una categoría con un solo chequeo aprobado es el caso límite, no un
      // borde: el <details> aparece apenas hay uno (FindingList.astro:32). El
      // singular no lleva {count} — "el chequeo" antes que "1 chequeo".
      showPassedOne: "Ver el chequeo que pasó",
      status: {
        pass: "Bien",
        warn: "A mejorar",
        fail: "Problema",
        // Not a verdict: we could not determine this one either way.
        na: "Sin determinar",
      },
      severity: { critical: "Crítico", important: "Importante", minor: "Menor" },
      found: "Qué encontramos",
      why: "Por qué importa",
      fix: "Cómo se resuelve",
      measuring: "Midiendo el rendimiento con Google…",
      measuringNote: "Esto tarda unos segundos.",
      vitalsUnavailable:
        "No pudimos medir el rendimiento en este momento. El resto del diagnóstico sigue siendo válido.",
      // Caption for the score card, where the long sentence does not fit.
      vitalsUnavailableShort: "No se pudo medir",
      fieldTitle: "Datos de usuarios reales",
      labTitle: "Medición de laboratorio",
      weight: "Peso",
      noFieldData:
        "Este sitio no tiene tráfico suficiente para que Google reporte datos de usuarios reales.",
      sharePreview: "Así se ve tu link al compartirlo",
      sharePreviewBroken:
        "Esta página no tiene imagen para compartir, así que el link se ve vacío.",
      copyLink: "Copiar link del reporte",
      copied: "Link copiado",
      reAudit: "Analizar otro sitio",
      expiredTitle: "Este reporte ya no está disponible.",
      expiredBody:
        "Los reportes se guardan 30 días. Pasado ese plazo el link deja de funcionar. Volver a analizar el sitio toma menos de un minuto.",
    },
    cta: {
      title: "Encontramos {count} cosas para resolver en esta página.",
      // Un solo problema es el reporte de un sitio casi limpio, justamente el
      // que más mira un prospecto: "1 cosas" ahí se lee como una plantilla rota.
      titleOne: "Encontramos una cosa para resolver en esta página.",
      titleClean: "Esta página está bien resuelta.",
      body:
        "Cada uno de estos puntos tiene una solución concreta. Si te interesa que los resolvamos, hablemos y te contamos qué implica.",
      bodyOne:
        "Este punto tiene una solución concreta. Si te interesa que lo resolvamos, hablemos y te contamos qué implica.",
      bodyClean:
        "Si estás por encarar un proyecto nuevo o te interesa llevar esto más lejos, hablemos.",
      button: "Quiero resolver esto",
    },
    faq: {
      title: "Preguntas frecuentes",
      items: [
        [
          "¿Es realmente gratis?",
          "Sí. No pedimos email ni registro, y el reporte completo se ve al instante.",
        ],
        [
          "¿Qué analiza exactamente?",
          // El número tiene que cubrir exactamente lo que cubre el registro de
          // chequeos: SEO y compartir. El rendimiento se mide con PageSpeed y
          // no se cuenta, igual que dice el eyebrow de whatWeCheck.
          "Alrededor de veinte chequeos técnicos sobre la página que se indique: SEO técnico (qué entiende Google) y cómo se ve el link al compartirlo. El rendimiento se mide aparte, con la API de PageSpeed Insights de Google, y no entra en esa cuenta.",
        ],
        [
          "¿Analiza todo mi sitio?",
          "No. Analiza la URL exacta que se indique. Para revisar varias páginas, el análisis se corre una vez por cada una.",
        ],
        [
          "¿Los datos de rendimiento son confiables?",
          "Vienen directo de la API de PageSpeed Insights de Google, la misma que usa PageSpeed. Cualquier número se puede verificar corriendo la herramienta oficial.",
        ],
        [
          "¿Guardan mi sitio o mis datos?",
          "Guardamos el reporte por 30 días para que puedas compartir el link. No pedimos datos personales.",
        ],
      ] as [string, string][],
    },
    checks: {
      "seo.title.present": {
        name: "Título de la página",
        why: "Es el texto que Google muestra como titular en los resultados de búsqueda. Sin título, el buscador inventa uno con lo que encuentra en la página.",
        found: "La página no tiene etiqueta <title>.",
        fix: "Falta un <title> descriptivo y único en el <head>, con el término por el que interesa que Google encuentre la página.",
      },
      "seo.title.length": {
        name: "Largo del título",
        why: "Google corta los títulos largos y descarta los muy cortos por poco informativos. Entre 30 y 60 caracteres se ve completo.",
        found: "El título tiene {actual} caracteres.",
        // warn se dispara por debajo de TITLE_MIN, así que un título de un
        // solo carácter llega hasta acá: "1 caracteres" es alcanzable.
        foundOne: "El título tiene un solo carácter.",
        foundEmpty: "Esta página no tiene título, así que no hay longitud que medir.",
        // "ajustar el título" apuntaba a algo que el chequeo había determinado
        // que no existe: su rama "na", donde no hay título. "na" se descarta
        // aguas arriba y nunca se renderiza (score.ts:55 lo saca de los
        // hallazgos ordenados y FindingList.astro:17 vuelve a filtrar a
        // fail|warn), así que solo llega la rama warn. Aun así un `fix` se
        // exige verdadero en toda rama que no sea pass: la regla es más
        // estricta que lo que se muestra, a propósito.
        fix: "El título debe tener entre 30 y 60 caracteres, con lo más importante al principio.",
      },
      "seo.description.present": {
        name: "Meta descripción",
        why: "Es el resumen que aparece debajo del título en los resultados. No afecta el posicionamiento, pero sí cuánta gente hace clic.",
        found: "La página no tiene meta descripción.",
        fix: "Falta <meta name=\"description\" content=\"…\"> con un resumen concreto de lo que ofrece la página.",
      },
      "seo.description.length": {
        name: "Largo de la meta descripción",
        why: "Google trunca las descripciones largas a mitad de frase. Entre 70 y 160 caracteres se muestra entera.",
        found: "La meta descripción tiene {actual} caracteres.",
        // Igual que seo.title.length: warn cubre todo lo que está por debajo
        // de DESC_MIN, incluido un solo carácter.
        foundOne: "La meta descripción tiene un solo carácter.",
        foundEmpty: "Esta página no tiene meta descripción, así que no hay longitud que medir.",
        // Igual que seo.title.length: en la rama "na" no hay descripción que
        // reescribir, y "na" nunca se renderiza (score.ts:55,
        // FindingList.astro:17). El requisito es verdadero ahí de todos modos.
        fix: "La meta descripción debe tener entre 70 y 160 caracteres.",
      },
      "seo.h1.unique": {
        name: "Encabezado principal único",
        why: "El H1 le dice al buscador de qué trata la página. Si hay varios o ninguno, esa señal se diluye.",
        found: "La página tiene {actual} encabezados H1.",
        fix: "Cada página lleva exactamente un H1, con el tema principal. El resto de los títulos van como H2 o H3.",
      },
      "seo.headings.hierarchy": {
        name: "Jerarquía de encabezados",
        why: "Los encabezados forman el índice de la página. Saltear niveles rompe esa estructura para buscadores y lectores de pantalla.",
        found: "Hay un salto de {from} a {to} sin pasar por el nivel intermedio.",
        foundEmpty: "Esta página no tiene encabezados que evaluar.",
        fix: "Conviene usar los encabezados en orden, sin saltear niveles. Si el salto es por estética, el tamaño se cambia con CSS, no el nivel.",
      },
      "seo.canonical": {
        name: "URL canónica",
        why: "Le dice a Google cuál es la versión oficial de la página. Sin ella, las variantes con parámetros compiten entre sí y reparten la señal.",
        found: "La canónica declarada es {found}.",
        foundEmpty: "Esta página no declara una URL canónica propia.",
        fix: "El <link rel=\"canonical\"> debe apuntar a la URL absoluta y definitiva de esta misma página.",
      },
      "seo.html.lang": {
        name: "Idioma declarado",
        why: "Sin el atributo lang, los buscadores adivinan el idioma y los lectores de pantalla lo pronuncian mal.",
        found: "La etiqueta <html> no declara el atributo lang.",
        fix: "El atributo lang va en la etiqueta <html>, por ejemplo <html lang=\"es\">.",
      },
      "seo.robots.txt": {
        name: "Archivo robots.txt",
        why: "Es lo primero que consulta un buscador al llegar. Sin él no hay bloqueo, pero tampoco forma de indicar dónde está el sitemap.",
        found: "No pudimos acceder a /robots.txt.",
        fix: "Con un robots.txt mínimo en la raíz del dominio basta, y es donde se declara la ubicación del sitemap.",
      },
      "seo.sitemap": {
        name: "Sitemap",
        why: "Le da a Google la lista completa de páginas a indexar, en vez de dejar que las descubra siguiendo links.",
        found: "No encontramos un sitemap accesible.",
        fix: "El sitemap.xml se genera y se declara en robots.txt con la línea Sitemap: https://tudominio.com/sitemap.xml",
      },
      "seo.noindex": {
        name: "Página indexable",
        why: "Una directiva noindex le pide a Google que excluya la página de los resultados. En una página pública casi siempre es un error de configuración.",
        found: "La página se declara noindex ({source}).",
        evidenceLabels: {
          meta: "por la etiqueta robots del <head>",
          header: "por el encabezado HTTP X-Robots-Tag",
        },
        fix: "La directiva noindex se quita del meta robots o del encabezado X-Robots-Tag. Suele quedar de un entorno de pruebas.",
      },
      "seo.hreflang": {
        name: "Etiquetas hreflang",
        why: "En un sitio con varios idiomas, indican qué versión mostrar a cada usuario. Un conjunto incompleto hace que Google las ignore por completo.",
        found: "Encontramos {count} etiquetas hreflang con un problema de configuración.",
        // Las dos ramas warn llegan a 1: "no-self" cuenta todas las entradas y
        // basta una sola alternativa sin autorreferencia (la forma habitual de
        // un sitio bilingüe a medio configurar); "invalid-code" cuenta las
        // inválidas, mínimo una por su propia guarda.
        foundOne: "Encontramos una etiqueta hreflang con un problema de configuración.",
        foundEmpty: "Esta página no declara etiquetas hreflang.",
        fix: "Cada versión debe listar todas las alternativas, incluida ella misma, con códigos de idioma válidos.",
      },
      "seo.https": {
        name: "Conexión segura",
        why: "Los navegadores marcan como \"no seguro\" cualquier sitio sin HTTPS, y Google lo usa como señal de posicionamiento.",
        found: "La página se sirve por HTTP, sin cifrar.",
        fix: "El sitio debe servirse por HTTPS, con un certificado TLS. Con Let's Encrypt es gratis y se renueva solo.",
      },
      "seo.http.redirect": {
        name: "Redirección a HTTPS",
        why: "Si la versión HTTP sigue respondiendo, existen dos copias de cada página y el tráfico se reparte entre ambas.",
        found: "http:// no redirige a https://",
        fix: "Todo el tráfico HTTP debe redirigirse a HTTPS con una redirección 301 permanente.",
      },
      "social.og.title": {
        name: "Título al compartir",
        why: "Es el titular que aparece cuando alguien pega el link en WhatsApp, LinkedIn o Slack. Sin él, cada plataforma improvisa.",
        found: "No hay etiqueta og:title.",
        fix: "Falta <meta property=\"og:title\" content=\"…\"> con el título que debe verse al compartir.",
      },
      "social.og.description": {
        name: "Descripción al compartir",
        why: "Es el texto debajo del titular en la tarjeta del link. Es lo que decide si alguien hace clic o sigue de largo.",
        found: "No hay etiqueta og:description.",
        fix: "Falta <meta property=\"og:description\"> con un resumen breve y concreto.",
      },
      "social.og.image": {
        name: "Imagen al compartir",
        why: "Un link sin imagen ocupa una fracción del espacio en el feed y recibe muchos menos clics que uno con tarjeta visual.",
        // The whole sentence lives in the label: a shared frame like "has a
        // problem: {reason}" asserts a defect before the branch is known, which
        // is false for "declares none" and dishonest for the unverified case.
        found: "{reason}",
        evidenceLabels: {
          missing: "Esta página no declara una imagen para compartir.",
          unreachable: "La imagen declarada no responde.",
          relative: "La imagen declarada usa una URL relativa, no una absoluta.",
          unverified: "No pudimos confirmar que la imagen declarada responda.",
        },
        fix: "La imagen para compartir debe medir 1200×630 px y declararse en og:image con la URL absoluta completa, incluido https://",
      },
      "social.twitter.card": {
        name: "Tarjeta de X/Twitter",
        why: "Define el formato de la vista previa en X. Sin ella el link se muestra en el formato más chico disponible.",
        found: "No hay etiqueta twitter:card.",
        fix: "El <meta name=\"twitter:card\" content=\"summary_large_image\"> debe ir en el <head>.",
      },
      "social.jsonld": {
        name: "Datos estructurados",
        why: "Le explican a Google qué es esta página en un formato que entiende. Habilitan resultados enriquecidos y son cada vez más importantes para que los asistentes de IA citen el sitio.",
        found: "{reason}",
        evidenceLabels: {
          missing: "Esta página no incluye datos estructurados.",
          unparseable: "El bloque JSON-LD declarado no es JSON válido.",
          "no-type": "El bloque JSON-LD declarado no indica un @type.",
        },
        // "Conviene incluir un bloque JSON-LD" era falso en las dos ramas warn:
        // social.ts:84 filtra por hasBlocks antes de los casos unparseable y
        // no-type, así que ahí el <script type="application/ld+json"> existe.
        // Mismo razonamiento que seo.canonical: lo que está mal es el contenido
        // del bloque, no su ausencia. El requisito nombra las dos propiedades
        // que el chequeo mira: JSON válido y un @type declarado.
        fix: "La página necesita un bloque JSON-LD válido, con el @type que corresponda (Organization, Product, Article, LocalBusiness…).",
      },
      "social.favicon": {
        name: "Favicon",
        why: "Es el ícono de la pestaña. Sin él, el sitio se vuelve difícil de encontrar entre veinte pestañas abiertas.",
        found: "No hay ícono declarado.",
        fix: "El <link rel=\"icon\" href=\"/favicon.svg\"> debe ir en el <head>.",
      },
    },
  },
} as const;
