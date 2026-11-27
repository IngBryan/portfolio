import { experience } from '../../data/site';
import { ScrollReveal } from '../ScrollReveal/ScrollReveal';
import { useI18n } from '../../i18n/context';
import { asset } from '../../utils/asset';

export const Experience = () => {
  const { t } = useI18n();
  const labels = t.experience.labels;

  return (
    <section className="container section text-white" id="section2" aria-labelledby="experience-heading">
      <ScrollReveal>
        <p className="section-eyebrow">{t.experience.eyebrow}</p>
        <h2 id="experience-heading" className="section-title">
          {t.experience.title}
        </h2>
      </ScrollReveal>

      <div className="timeline">
        {experience.map((item, index) => {
          const content = t.experience.items[item.id];

          return (
            <ScrollReveal key={item.id} delay={index * 100}>
              <article className="timeline__item">
                <div className="timeline__marker" aria-hidden="true" />
                <div className="timeline__card degrade spotlight">
                  <div className="timeline__header">
                    <div className="timeline__meta">
                      <span className="timeline__period">{content.period}</span>
                      {item.logo && (
                        <img
                          src={asset(item.logo)}
                          alt=""
                          className="timeline__logo"
                          loading="lazy"
                          width={32}
                          height={32}
                        />
                      )}
                    </div>
                    <h3 className="timeline__role">{content.role}</h3>
                    {item.companyUrl ? (
                      <a
                        href={item.companyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="timeline__company"
                      >
                        {item.company}
                      </a>
                    ) : (
                      <span className="timeline__company">{item.company}</span>
                    )}
                  </div>
                  <p className="timeline__description">{content.description}</p>
                  {content.highlights.length > 0 && (
                    <div className="timeline__highlights">
                      {content.highlights.map((highlight) => (
                        <article key={highlight.title} className="highlight-card">
                          <h4 className="highlight-card__title">{highlight.title}</h4>
                          <p className="highlight-card__row">
                            <span className="highlight-card__label">{labels.problem}</span>{' '}
                            {highlight.problem}
                          </p>
                          {highlight.developmentTime && (
                            <p className="highlight-card__row">
                              <span className="highlight-card__label">{labels.developmentTime}</span>{' '}
                              {highlight.developmentTime}
                            </p>
                          )}
                          <p className="highlight-card__row">
                            <span className="highlight-card__label">{labels.solution}</span>{' '}
                            {highlight.solution}
                          </p>
                          {highlight.challenges && (
                            <p className="highlight-card__row">
                              <span className="highlight-card__label">{labels.challenges}</span>{' '}
                              {highlight.challenges}
                            </p>
                          )}
                          <p className="highlight-card__row">
                            <span className="highlight-card__label">{labels.result}</span>{' '}
                            {highlight.result}
                          </p>
                        </article>
                      ))}
                    </div>
                  )}
                  <ul className="timeline__tags">
                    {item.technologies.map((tech) => (
                      <li key={tech} className="tag-pill">
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </ScrollReveal>
          );
        })}
      </div>
    </section>
  );
};
