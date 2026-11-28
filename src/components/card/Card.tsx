import { Carousel } from './components';
import { TechIconProps } from '../TechIcon/TechIcon';
import { useI18n } from '../../i18n/context';
import { asset } from '../../utils/asset';

export interface Data {
  route: string;
  type: 'image' | 'video';
}

interface Props {
  mainRoutes: Data[];
  title1: string;
  title2: string;
  body: string;
  tags: string[];
  imageTechnology: TechIconProps[];
  imageLeft: boolean;
  id: string;
  demoUrl?: string;
  githubUrl?: string;
  articleUrl?: string;
  architectureUrl?: string;
}

export const Card = (p: Props) => {
  const { t } = useI18n();

  const media =
    p.mainRoutes.length > 0 ? (
      <div className="col-md-4 project-card__media d-flex align-items-center position-relative">
        <img
          src={asset('/Gradient-3.png')}
          alt=""
          className="position-absolute top-0 start-0 w-100 h-100 project-card__media-bg"
          loading="lazy"
        />
        <div className="position-relative w-100" style={{ zIndex: 1 }}>
          <Carousel id={p.id} items={p.mainRoutes} />
        </div>
      </div>
    ) : (
      <div className="col-md-4 d-flex align-items-center">
        <div className="project-visual" aria-hidden="true">
          <span className="project-visual__glyph">&lt;/&gt;</span>
        </div>
      </div>
    );

  return (
    <article className="project-card spotlight" aria-labelledby={`project-${p.id}`}>
      <div className={`row g-0 ${p.imageLeft ? 'flex-column-reverse flex-md-row' : 'flex-column flex-md-row'}`}>
        {p.imageLeft && media}

        <div className={`col-md-7 d-flex align-items-center ${!p.imageLeft ? 'me-0 me-sm-4' : 'ms-0 ms-sm-4'}`}>
          <div className="card-body p-3 p-md-4">
            <p className="project-card__subtitle">{p.title1}</p>
            <h3 id={`project-${p.id}`} className="project-card__title">
              {p.title2}
            </h3>
            <p className="project-card__body-text">{p.body}</p>

            <ul className="project-card__tags" aria-label={t.projects.techsLabel}>
              {p.tags.map((tag) => (
                <li key={tag} className="tag-pill">
                  {tag}
                </li>
              ))}
            </ul>

            {(p.demoUrl || p.githubUrl || p.articleUrl || p.architectureUrl) && (
              <div className="project-card__actions">
                {p.demoUrl && (
                  <a
                    href={p.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    {t.projects.viewDemo}
                  </a>
                )}
                {p.githubUrl && (
                  <a
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    {t.projects.viewCode}
                  </a>
                )}
                {p.articleUrl && (
                  <a
                    href={asset(p.articleUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    {t.projects.viewArticle}
                  </a>
                )}
                {p.architectureUrl && (
                  <a
                    href={asset(p.architectureUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-card__link"
                  >
                    {t.projects.viewArchitecture}
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {!p.imageLeft && media}
      </div>

      <div className="row pb-3">
        <div className="col-12 d-flex justify-content-center gap-3 flex-wrap px-3">
          {p.imageTechnology.map((item, index) => (
            <img
              key={index}
              src={asset(item.src)}
              alt={item.alt}
              title={item.tooltip}
              loading="lazy"
              width={48}
              height={48}
              className={`project-card__tech-icon${
                item.src.endsWith('.svg') ? ' project-card__tech-icon--bleed' : ''
              }`}
            />
          ))}
        </div>
      </div>
    </article>
  );
};
