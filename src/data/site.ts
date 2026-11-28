export const siteConfig = {
  name: 'Bryan Salamone',
  location: 'Montevideo, Uruguay',
  email: 'bryan-salamone2016@hotmail.com',
  social: {
    github: 'https://github.com/IngBryan',
    linkedin: 'https://www.linkedin.com/in/bryan-salamone-ab65401b3/',
  },
} as const;

export type ExperienceId = 'hinweiss' | 'mvdcomm';

export interface ExperienceItem {
  id: ExperienceId;
  company: string;
  companyUrl?: string;
  logo?: string;
  technologies: string[];
}

export const experience: ExperienceItem[] = [
  {
    id: 'hinweiss',
    company: 'Hinweiss',
    companyUrl: 'https://www.hinweiss.com/landing/index.html',
    logo: '/hinweiss_logo.jfif',
    technologies: ['Java', 'Next.js', 'AWS', 'JUnit', 'Mockito', 'MockServer'],
  },
  {
    id: 'mvdcomm',
    company: 'Montevideo COMM',
    companyUrl: 'https://www.montevideocomm.uy',
    logo: '/LogoMontevideoCOMM.jpg',
    technologies: ['Java EE', 'Tomcat', 'JBoss', 'WildFly', 'MySQL', 'Python', 'Pandas'],
  },
];

export type ProjectId = 'CargaUy' | 'Portfolio' | 'Antel';

export interface ProjectData {
  id: ProjectId;
  mainRoutes: { route: string; type: 'image' | 'video' }[];
  tags: string[];
  imageTechnology: { src: string; alt: string; tooltip: string }[];
  imageLeft: boolean;
  demoUrl?: string;
  githubUrl?: string;
  articleUrl?: string;
  architectureUrl?: string;
}

export const projects: ProjectData[] = [
  {
    id: 'CargaUy',
    mainRoutes: [
      { route: '/cargauy-arquitectura.webp', type: 'image' },
      { route: '/cargauy-despliegue.webp', type: 'image' },
      { route: '/cargauy-demo.mp4', type: 'video' },
    ],
    tags: ['Jakarta EE', 'Next.js', 'Kubernetes', 'RabbitMQ', 'MongoDB', 'OpenShift'],
    imageTechnology: [
      { src: '/java.png', alt: 'Java', tooltip: 'Java / Jakarta EE' },
      { src: '/nextjs.svg', alt: 'Next.js', tooltip: 'Next.js' },
      { src: '/postgresql.png', alt: 'PostgreSQL', tooltip: 'PostgreSQL' },
      { src: '/mongodb.svg', alt: 'MongoDB', tooltip: 'MongoDB' },
      { src: '/rabbitmq.svg', alt: 'RabbitMQ', tooltip: 'RabbitMQ' },
      { src: '/kubernetes.svg', alt: 'Kubernetes', tooltip: 'Kubernetes' },
    ],
    imageLeft: true,
    githubUrl: 'https://github.com/IngBryan/TSE_CENTRAL',
    articleUrl: '/cargauy-articulo-tecnico.pdf',
    architectureUrl: '/cargauy-documento-arquitectura.pdf',
  },
  {
    id: 'Antel',
    mainRoutes: [
      { route: '/Antel1.PNG', type: 'image' },
      { route: '/AntelChallenge2025.mp4', type: 'video' },
    ],
    tags: ['Python', 'Vertex AI', 'Google Cloud', 'Gunicorn'],
    imageTechnology: [
      { src: '/python.png', alt: 'Python', tooltip: 'Python' },
      { src: '/VetexIA.png', alt: 'Vertex AI', tooltip: 'Vertex AI' },
      { src: '/google-cloud.png', alt: 'Google Cloud', tooltip: 'Google Cloud' },
      { src: '/html48.png', alt: 'HTML', tooltip: 'HTML' },
      { src: '/bootstrap48.png', alt: 'Bootstrap', tooltip: 'Bootstrap' },
    ],
    imageLeft: false,
    githubUrl: 'https://github.com/IngBryan/Antel-Tech-Challenge-2025',
  },
  {
    id: 'Portfolio',
    mainRoutes: [],
    tags: ['React', 'TypeScript', 'CSS', 'Bootstrap'],
    imageTechnology: [
      { src: '/react48.png', alt: 'React', tooltip: 'React' },
      { src: '/typescript48.png', alt: 'TypeScript', tooltip: 'TypeScript' },
      { src: '/html48.png', alt: 'HTML', tooltip: 'HTML' },
      { src: '/css48.png', alt: 'CSS', tooltip: 'CSS' },
      { src: '/bootstrap48.png', alt: 'Bootstrap', tooltip: 'Bootstrap' },
    ],
    imageLeft: true,
    githubUrl: 'https://github.com/IngBryan/portfolio',
  },
];

export type TechCategoryId = 'frontend' | 'backend' | 'databases' | 'cloud' | 'tools';

export interface TechCategory {
  id: TechCategoryId;
  items: { name: string; src?: string; alt: string }[];
  featured?: boolean;
}

export const techCategories: TechCategory[] = [
  {
    id: 'frontend',
    featured: true,
    items: [
      { name: 'TypeScript', src: '/typescript.png', alt: 'TypeScript' },
      { name: 'React', src: '/react.png', alt: 'React' },
      { name: 'Next.js', src: '/nextjs.svg', alt: 'Next.js' },
      { name: 'TailwindCSS', src: '/tailwindcss.svg', alt: 'TailwindCSS' },
    ],
  },
  {
    id: 'backend',
    items: [
      { name: 'Java', src: '/java.png', alt: 'Java' },
      { name: 'Spring Boot', src: '/spring.png', alt: 'Spring Boot' },
      { name: 'Python', src: '/python.png', alt: 'Python' },
      { name: 'RabbitMQ', src: '/rabbitmq.svg', alt: 'RabbitMQ' },
      { name: 'JUnit', src: '/junit.svg', alt: 'JUnit' },
      { name: 'Mockito', src: '/mockito.png', alt: 'Mockito' },
      { name: 'MockServer', src: '/mockserver.png', alt: 'MockServer' },
    ],
  },
  {
    id: 'databases',
    items: [
      { name: 'PostgreSQL', src: '/postgresql.png', alt: 'PostgreSQL' },
      { name: 'MySQL', src: '/mysql.png', alt: 'MySQL' },
      { name: 'BigQuery', src: '/bigquery.svg', alt: 'BigQuery' },
      { name: 'MongoDB', src: '/mongodb.svg', alt: 'MongoDB' },
    ],
  },
  {
    id: 'cloud',
    items: [
      { name: 'AWS', src: '/aws.svg', alt: 'AWS' },
      { name: 'Google Cloud', src: '/google-cloud.png', alt: 'Google Cloud' },
      { name: 'Kubernetes', src: '/kubernetes.svg', alt: 'Kubernetes' },
      { name: 'OpenShift', src: '/openshift.svg', alt: 'OpenShift' },
      { name: 'Docker', src: '/docker.svg', alt: 'Docker' },
      { name: 'Tomcat', src: '/tomcat.svg', alt: 'Tomcat' },
      { name: 'WildFly', src: '/wildfly.png', alt: 'WildFly' },
      { name: 'Git', src: '/git.svg', alt: 'Git' },
    ],
  },
  {
    id: 'tools',
    items: [
      { name: 'Claude Code', src: '/claude.svg', alt: 'Claude Code' },
      { name: 'GitHub Actions', src: '/githubactions.svg', alt: 'GitHub Actions' },
      { name: 'Argo CD', src: '/argocd.svg', alt: 'Argo CD' },
      { name: 'SonarQube', src: '/sonarqube.svg', alt: 'SonarQube' },
      { name: 'Grafana', src: '/grafana.svg', alt: 'Grafana' },
      { name: 'k6', src: '/k6.svg', alt: 'k6' },
      { name: 'GitHub', src: '/github.svg', alt: 'GitHub' },
      { name: 'Bitbucket', src: '/bitbucket.svg', alt: 'Bitbucket' },
    ],
  },
];
