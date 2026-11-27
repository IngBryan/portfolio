import './App.css';
import {
  Nav,
  Card,
  ContactForm,
  Hero,
  Experience,
  TechStack,
  Footer,
  ScrollReveal,
} from './components';
import { scrollToSection } from './components/nav/Nav';
import { projects } from './data/site';
import { useSpotlight } from './hooks/useSpotlight';
import { asset } from './utils/asset';

const NAV_SECTIONS = [
  { id: 'section0', text: 'Inicio' },
  { id: 'section1', text: 'Sobre mí' },
  { id: 'section2', text: 'Experiencia' },
  { id: 'section3', text: 'Proyectos' },
  { id: 'section4', text: 'Tecnologías' },
  { id: 'section5', text: 'Contacto' },
];

function App() {
  useSpotlight();

  return (
    <>
      <div className="parallax-bg" aria-hidden="true" />

      <Nav sections={NAV_SECTIONS} />

      <Hero onNavigate={scrollToSection} />

      <section className="container section text-white" id="section1" aria-labelledby="about-heading">
        <ScrollReveal>
          <h2 id="about-heading" className="about-text about-text--lead">
            Soy Analista en Computación.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <p className="text-start about-text mt-3">
            Estudiante avanzado de Ingeniería en Computación (UdelaR), actualmente realizando mi proyecto de
            grado. Trabajo como Software Engineer en{' '}
            <a
              href="https://www.hinweiss.com/landing/index.html"
              target="_blank"
              rel="noopener noreferrer"
              className="about-company-link"
            >
              <img
                src={asset('/hinweiss_logo.jfif')}
                alt="Logo Hinweiss"
                loading="lazy"
                width={27}
                height={28}
              />
              Hinweiss
            </a>
            , desarrollando aplicaciones full-stack con Java, Next.js y AWS.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={160}>
          <p className="text-start about-text about-text--body mt-4">
            Me gusta desarrollar end to end, desde entender el problema hasta ponerlo en producción y
            monitorearlo. Disfruto optimizar sistemas: rediseñé procesos críticos de sincronización de datos
            que pasaron a tardar un 60% menos.
          </p>
        </ScrollReveal>
      </section>

      <Experience />

      <section className="container section text-white" id="section3" aria-labelledby="projects-heading">
        <ScrollReveal>
          <p className="section-eyebrow">02 — Trabajos</p>
          <h2 id="projects-heading" className="section-title">
            Proyectos
          </h2>
        </ScrollReveal>
        {projects.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 100}>
            <Card
              mainRoutes={project.mainRoutes}
              title1={project.title1}
              title2={project.title2}
              body={project.body}
              tags={project.tags}
              imageTechnology={project.imageTechnology}
              imageLeft={project.imageLeft}
              id={project.id}
              demoUrl={project.demoUrl}
              githubUrl={project.githubUrl}
            />
          </ScrollReveal>
        ))}
      </section>

      <TechStack />

      <section className="container section text-white contact-section" id="section5" aria-labelledby="contact-heading">
        <ScrollReveal>
          <p className="section-eyebrow section-eyebrow--center">04 — Hablemos</p>
          <h2 id="contact-heading" className="section-title section-title--center">
            Contacto
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <ContactForm />
        </ScrollReveal>
      </section>

      <Footer />
    </>
  );
}

export default App;
