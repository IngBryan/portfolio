export const es = {
  htmlLang: 'es',
  documentTitle: 'Bryan Salamone | Desarrollador',
  nav: {
    home: 'Inicio',
    about: 'Sobre mí',
    experience: 'Experiencia',
    projects: 'Proyectos',
    tech: 'Tecnologías',
    contact: 'Contacto',
    mainNav: 'Navegación principal',
    openMenu: 'Abrir menú de navegación',
    switchLanguage: 'Switch to English',
  },
  hero: {
    sectionLabel: 'Inicio',
    badgeRole: 'Software Engineer',
    greeting: 'Hola! Soy ',
    name: 'Bryan Salamone.',
    taglineLead: 'Un Desarrollador que',
    taglineMain: 'Aprende',
    taglineHighlight: 'Continuamente...',
    taglineSub: 'Porque quedarse quieto es quedarse atrás.',
    ctaProjects: 'Ver proyectos',
    ctaContact: 'Contactar',
    photoAlt: 'Foto de Bryan Salamone',
  },
  about: {
    lead: 'Soy Analista en Computación.',
    introBeforeLink:
      'Estudiante avanzado de Ingeniería en Computación (UdelaR), actualmente realizando mi proyecto de grado. Trabajo como Software Engineer en ',
    introAfterLink: ', desarrollando aplicaciones full-stack con Java, Next.js y AWS.',
    body: 'Me gusta desarrollar end to end, desde entender el problema hasta ponerlo en producción y monitorearlo. Disfruto optimizar sistemas: rediseñé procesos críticos de sincronización de datos que pasaron a tardar un 60% menos.',
  },
  experience: {
    eyebrow: '01 — Trayectoria',
    title: 'Experiencia Laboral',
    present: '2026 - Presente',
    labels: {
      problem: 'Problema:',
      developmentTime: 'Tiempo de desarrollo:',
      solution: 'Solución:',
      challenges: 'Problemas encontrados:',
      result: 'Resultado:',
    },
    items: {
      hinweiss: {
        period: '2026 - Presente',
        role: 'Software Engineer',
        description:
          'Desarrollo full-stack con Java y Next.js, desplegado sobre AWS. Mantengo y extiendo el orquestador de sincronización de datos de la empresa, integrándolo con plataformas externas (Brevo, Meta, WIS, iComm).',
        highlights: [
          {
            title: 'Wizard de campañas de email marketing usando GrapesJS',
            problem:
              'Desde la plataforma ya se podían armar las segmentaciones de clientes, pero para lanzar la campaña de email había que salir del sistema e ingresar manualmente al proveedor de email marketing, repitiendo ese paso cada vez.',
            developmentTime: '2 semanas',
            solution:
              'Construí un wizard donde cada proveedor declara sus pasos y campos mediante el patrón de diseño Strategy. \nEn el frontend, un único formulario genérico arma la pantalla a partir de esos campos, sin tener que programar una pantalla distinta por proveedor. Agregué una capa intermedia entre el frontend y los proveedores (BFF) que actúa como Facade: una única puerta de entrada que despacha por acción y normaliza la respuesta de cada proveedor a un contrato único. \nEn el backend combiné los patrones de diseño Strategy + Template Method para compartir la lógica común entre proveedores, y Factory para instanciar el cliente correcto según el tenant.',
            challenges:
              'La primera versión salió rápido pero poco escalable: las responsabilidades estaban mezcladas y el mantenimiento iba a salir caro. La rediseñé antes de seguir avanzando, y me quedaron dos costumbres: evaluar cada herramienta externa antes de sumarla y darle tiempo al diseño antes de programar.',
            result:
              'La campaña se arma y lanza sin salir de la plataforma. Al desacoplar cada proveedor del flujo mediante Strategy y Factory, sumar uno nuevo es declarar su estrategia, sin tocar el wizard ni el resto del backend.',
          },
          {
            title: 'Connection Monitor Task',
            problem:
              'Las caídas de conexión a las bases de datos de los clientes se detectaban recién cuando los propios clientes las notaban y se quejaban molestos.',
            developmentTime: '1 semana',
            solution:
              'Desarrollé un sistema que verifica periódicamente las conexiones a las distintas bases de datos y envía alertas automáticas por Slack, con distintos niveles de gravedad.',
            challenges:
              'En una primera versión las alertas funcionaban, pero mostraban más información de la necesaria (excepciones, etc.), generando ruido en Slack y dificultando prestarles atención. En una segunda iteración simplifiqué el contenido: cada alerta tiene ahora un llamado a la acción claro.',
            result:
              'Permite detectar caídas y tomar medidas ante cada una antes de que el cliente note la interrupción del servicio, con una estrategia que evita falsos positivos.',
          },
        ],
      },
      mvdcomm: {
        period: '2025 - 2026',
        role: 'Desarrollador Jr',
        description:
          'Desarrollo y mantenimiento full-stack de aplicaciones empresariales con Java EE. Migré aplicaciones a versiones más recientes, desplegándolas en servidores Windows y Linux (Tomcat, JBoss, WildFly), y participé en desarrollos de Facturación Electrónica.',
        highlights: [],
      },
    },
  },
  projects: {
    eyebrow: '02 — Trabajos',
    title: 'Proyectos',
    viewDemo: 'Ver demo',
    viewArticle: 'Artículo técnico',
    viewArchitecture: 'Documento de arquitectura',
    viewCode: 'GitHub',
    techsLabel: 'Tecnologías del proyecto',
    prevSlide: 'Anterior',
    nextSlide: 'Siguiente',
    expand: 'Ampliar',
    expandImage: 'Ampliar imagen',
    close: 'Cerrar',
    enlargedView: 'Vista ampliada de imagen',
    enlargedAlt: 'Imagen ampliada del proyecto',
    slideAlt: 'Captura del proyecto, slide',
    videoFallback: 'Tu navegador no soporta la reproducción de videos.',
    items: {
      CargaUy: {
        eyebrow: 'Proyecto Destacado',
        title: 'Carga.uy',
        body: `Plataforma para gestionar y fiscalizar el transporte de carga regulado por el MTOP, desarrollada en el Taller de Sistemas Empresariales (FIng, UdelaR): Jakarta EE sobre WildFly, tres frontends en Next.js, PostgreSQL y MongoDB.

Trabajé en el componente central, sobre todo en el servicio de fiscalización automática —consume los eventos de tracking desde RabbitMQ, los persiste en MongoDB y aplica reglas configurables que abren casos de infracción—, en el dashboard y los reportes del backoffice, y en el despliegue: Kubernetes sobre la nube de ANTEL, nodos periféricos en OpenShift, autoescalado con KEDA y HPA, integración con Grafana Cloud mediante Alloy y pruebas de carga con k6.

En la prueba de estrés el sistema sostuvo unos 12.450 eventos/s confirmados sin pérdidas (20,9 millones de eventos) y las consultas del frontoffice respondieron con un p95 de 59 ms.`,
      },
      Portfolio: {
        eyebrow: 'Proyecto Destacado',
        title: 'Mi Portafolio',
        body: `Este portafolio fue desarrollado con React, TypeScript, CSS, HTML y Bootstrap.
Cada sección tiene un objetivo específico: presentarme, mostrar mis proyectos, listar mis conocimientos y ofrecer una forma de contactarme fácilmente.`,
      },
      Antel: {
        eyebrow: 'Proyecto Destacado',
        title: 'Antel Challenge',
        body: `Proyecto realizado para Antel Tech Challenge 2025 - Desafío Accesa.

Automatizamos un reporte SLA usando Python, Google Cloud (Vertex AI y Buckets) y desplegamos la app en la nube con Gunicorn.`,
      },
    },
  },
  tech: {
    eyebrow: '03 — Stack',
    title: 'Tecnologías',
    categories: {
      frontend: 'Front-End',
      backend: 'Back-End',
      databases: 'Bases de Datos',
      cloud: 'Cloud y DevOps',
      tools: 'Otras Herramientas',
    },
  },
  contact: {
    eyebrow: '04 — Hablemos',
    title: 'Contacto',
    infoTitle: 'Hablemos',
    locationLabel: 'Ubicación',
    socialLabel: 'Redes',
    form: {
      name: 'Nombre',
      namePlaceholder: 'Nombre / Empresa',
      email: 'Correo',
      emailPlaceholder: 'Correo',
      phone: 'Teléfono',
      phonePlaceholder: 'Teléfono (opcional)',
      message: 'Mensaje',
      messagePlaceholder: 'Mensaje...',
      submit: 'Enviar',
      submitting: 'Enviando...',
      success: 'Tu mensaje fue enviado correctamente.',
      closeToast: 'Cerrar notificación',
    },
    errors: {
      name: 'El nombre es obligatorio',
      email: 'Correo inválido',
      message: 'Debe ingresar un mensaje',
    },
  },
};

export type Dictionary = typeof es;
