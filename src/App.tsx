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
import { useI18n } from './i18n/context';
import { asset } from './utils/asset';

function App() {
  useSpotlight();
  const { t } = useI18n();

  const navSections = [
    { id: 'section0', text: t.nav.home },
    { id: 'section1', text: t.nav.about },
    { id: 'section2', text: t.nav.experience },
    { id: 'section3', text: t.nav.projects },
    { id: 'section4', text: t.nav.tech },
    { id: 'section5', text: t.nav.contact },
  ];

  return (
    <>
      <div className="parallax-bg" aria-hidden="true" />
      <div className="parallax-stars" aria-hidden="true" />

      <Nav sections={navSections} />

      <Hero onNavigate={scrollToSection} />

      <section className="container section text-white" id="section1" aria-labelledby="about-heading">
        <ScrollReveal>
          <h2 id="about-heading" className="about-text about-text--lead">
            {t.about.lead}
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <p className="text-start about-text mt-3">
            {t.about.introBeforeLink}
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
            {t.about.introAfterLink}
          </p>
        </ScrollReveal>
        <ScrollReveal delay={160}>
          <p className="text-start about-text about-text--body mt-4">{t.about.body}</p>
        </ScrollReveal>
      </section>

      <Experience />

      <section className="container section text-white" id="section3" aria-labelledby="projects-heading">
        <ScrollReveal>
          <p className="section-eyebrow">{t.projects.eyebrow}</p>
          <h2 id="projects-heading" className="section-title">
            {t.projects.title}
          </h2>
        </ScrollReveal>
        {projects.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 100}>
            <Card
              mainRoutes={project.mainRoutes}
              title1={t.projects.items[project.id].eyebrow}
              title2={t.projects.items[project.id].title}
              body={t.projects.items[project.id].body}
              tags={project.tags}
              imageTechnology={project.imageTechnology}
              imageLeft={project.imageLeft}
              id={project.id}
              demoUrl={project.demoUrl}
              githubUrl={project.githubUrl}
              articleUrl={project.articleUrl}
              architectureUrl={project.architectureUrl}
            />
          </ScrollReveal>
        ))}
      </section>

      <TechStack />

      <section className="container section text-white contact-section" id="section5" aria-labelledby="contact-heading">
        <ScrollReveal>
          <p className="section-eyebrow section-eyebrow--center">{t.contact.eyebrow}</p>
          <h2 id="contact-heading" className="section-title section-title--center">
            {t.contact.title}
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
