export const siteConfig = {
  name: 'Bryan Salamone',
  role: 'Desarrollador',
  location: 'Montevideo, Uruguay',
  email: 'bryan-salamone2016@hotmail.com',
  social: {
    github: 'https://github.com/IngBryan',
    linkedin: 'https://www.linkedin.com/in/bryan-salamone-ab65401b3/',
  },
} as const;

export interface ExperienceHighlight {
  title: string;
  problem: string;
  developmentTime?: string;
  solution: string;
  challenges?: string;
  result: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  companyUrl?: string;
  logo?: string;
  description: string;
  highlights?: ExperienceHighlight[];
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    period: '2026 - Presente',
    role: 'Software Engineer',
    company: 'Hinweiss',
    companyUrl: 'https://www.hinweiss.com/landing/index.html',
    logo: '/hinweiss_logo.jfif',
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
          'Usando Claude, la primera iteración fue un prototipo funcional pero no escalable, con responsabilidades mal separadas. Aprendí a evaluar mejor cada herramienta externa antes de sumarla y a priorizar el diseño de la solución antes de programar, evitando introducir deuda técnica a futuro.',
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
    technologies: ['Java', 'Next.js', 'AWS', 'JUnit', 'Mockito', 'MockServer'],
  },
  {
    period: '2025 - 2026',
    role: 'Desarrollador Jr',
    company: 'Montevideo COMM',
    companyUrl: 'https://www.montevideocomm.uy',
    logo: '/LogoMontevideoCOMM.jpg',
    description:
      'Desarrollo y mantenimiento full-stack de aplicaciones empresariales con Java EE. Migré aplicaciones a versiones más recientes, desplegándolas en servidores Windows y Linux (Tomcat, JBoss, WildFly), y participé en desarrollos de Facturación Electrónica.',
    technologies: ['Java EE', 'Tomcat', 'JBoss', 'WildFly', 'MySQL', 'Python', 'Pandas'],
  },
];

export interface ProjectData {
  id: string;
  mainRoutes: { route: string; type: 'image' | 'video' }[];
  title1: string;
  title2: string;
  body: string;
  tags: string[];
  imageTechnology: { src: string; alt: string; tooltip: string }[];
  imageLeft: boolean;
  demoUrl?: string;
  githubUrl?: string;
}

export const projects: ProjectData[] = [
  {
    id: 'Portfolio',
    mainRoutes: [{ route: '/portfolio.PNG', type: 'image' }],
    title1: 'Proyecto Destacado',
    title2: 'Mi Portafolio',
    body: `Este portafolio fue desarrollado con React, TypeScript, CSS, HTML y Bootstrap.
Cada sección tiene un objetivo específico: presentarme, mostrar mis proyectos, listar mis conocimientos y ofrecer una forma de contactarme fácilmente.`,
    tags: ['React', 'TypeScript', 'CSS', 'Bootstrap'],
    imageTechnology: [
      { src: '/react48.png', alt: 'React', tooltip: 'React' },
      { src: '/typescript48.png', alt: 'TypeScript', tooltip: 'TypeScript' },
      { src: '/html48.png', alt: 'HTML', tooltip: 'HTML' },
      { src: '/css48.png', alt: 'CSS', tooltip: 'CSS' },
      { src: '/bootstrap48.png', alt: 'Bootstrap', tooltip: 'Bootstrap' },
    ],
    imageLeft: false,
    githubUrl: 'https://github.com/IngBryan/portfolio',
  },
  {
    id: 'Antel',
    mainRoutes: [
      { route: '/Antel1.PNG', type: 'image' },
      { route: '/AntelChallenge2025.mp4', type: 'video' },
    ],
    title1: 'Proyecto Destacado',
    title2: 'Antel Challenge',
    body: `Proyecto realizado para Antel Tech Challenge 2025 - Desafío Accesa.

Automatizamos un reporte SLA usando Python, Google Cloud (Vertex AI y Buckets) y desplegamos la app en la nube con Gunicorn.`,
    tags: ['Python', 'Vertex AI', 'Google Cloud', 'Gunicorn'],
    imageTechnology: [
      { src: '/python.png', alt: 'Python', tooltip: 'Python' },
      { src: '/VetexIA.png', alt: 'Vertex AI', tooltip: 'Vertex AI' },
      { src: '/google-cloud.png', alt: 'Google Cloud', tooltip: 'Google Cloud' },
      { src: '/html48.png', alt: 'HTML', tooltip: 'HTML' },
      { src: '/bootstrap48.png', alt: 'Bootstrap', tooltip: 'Bootstrap' },
    ],
    imageLeft: true,
    githubUrl: 'https://github.com/IngBryan/Antel-Tech-Challenge-2025',
  },
];

export interface TechCategory {
  name: string;
  items: { name: string; src?: string; alt: string }[];
  featured?: boolean;
}

export const techCategories: TechCategory[] = [
  {
    name: 'Front-End',
    featured: true,
    items: [
      { name: 'TypeScript', src: '/typescript.png', alt: 'TypeScript' },
      { name: 'React', src: '/react.png', alt: 'React' },
      { name: 'Next.js', src: '/nextjs.svg', alt: 'Next.js' },
      { name: 'TailwindCSS', src: '/tailwindcss.svg', alt: 'TailwindCSS' },
    ],
  },
  {
    name: 'Back-End',
    items: [
      { name: 'Java', src: '/java.png', alt: 'Java' },
      { name: 'Spring Boot', src: '/spring.png', alt: 'Spring Boot' },
      { name: 'Python', src: '/python.png', alt: 'Python' },
      { name: 'JUnit', src: '/junit.svg', alt: 'JUnit' },
      { name: 'Mockito', src: '/mockito.png', alt: 'Mockito' },
      { name: 'MockServer', src: '/mockserver.png', alt: 'MockServer' },
    ],
  },
  {
    name: 'Bases de Datos',
    items: [
      { name: 'PostgreSQL', src: '/postgresql.png', alt: 'PostgreSQL' },
      { name: 'MySQL', src: '/mysql.png', alt: 'MySQL' },
      { name: 'BigQuery', src: '/bigquery.svg', alt: 'BigQuery' },
      { name: 'MongoDB', src: '/mongodb.svg', alt: 'MongoDB' },
    ],
  },
  {
    name: 'Cloud y DevOps',
    items: [
      { name: 'AWS', src: '/aws.svg', alt: 'AWS' },
      { name: 'Google Cloud', src: '/google-cloud.png', alt: 'Google Cloud' },
      { name: 'Docker', src: '/docker.svg', alt: 'Docker' },
      { name: 'Tomcat', src: '/tomcat.svg', alt: 'Tomcat' },
      { name: 'WildFly', src: '/wildfly.png', alt: 'WildFly' },
      { name: 'Git', src: '/git.svg', alt: 'Git' },
    ],
  },
  {
    name: 'Otras Herramientas',
    items: [
      { name: 'Claude Code', src: '/claude.svg', alt: 'Claude Code' },
      { name: 'GitHub', src: '/github.svg', alt: 'GitHub' },
      { name: 'Bitbucket', src: '/bitbucket.svg', alt: 'Bitbucket' },
    ],
  },
];
