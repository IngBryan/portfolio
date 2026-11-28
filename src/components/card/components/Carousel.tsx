import { useState } from 'react';
import { Data } from '../Card';
import { useI18n } from '../../../i18n/context';
import { asset } from '../../../utils/asset';

interface CarouselProps {
  items: Data[];
  id: string;
}

export const Carousel = ({ items, id }: CarouselProps) => {
  const { t } = useI18n();
  const [showModal, setShowModal] = useState(false);
  const [modalContent, setModalContent] = useState<{ route: string; type: string } | null>(null);

  const openModal = (item: { route: string; type: string }) => {
    if (item.type !== 'image') return;
    setModalContent(item);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setModalContent(null);
  };

  return (
    <>
      <div id={id} className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          {items.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target={`#${id}`}
              data-bs-slide-to={index}
              className={index === 0 ? 'active' : ''}
              aria-current={index === 0 ? 'true' : undefined}
              aria-label={`Slide ${index + 1}`}
            />
          ))}
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              className="carousel-nav carousel-nav--prev"
              data-bs-target={`#${id}`}
              data-bs-slide="prev"
              aria-label={t.projects.prevSlide}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 5l-7 7 7 7" />
              </svg>
            </button>
            <button
              type="button"
              className="carousel-nav carousel-nav--next"
              data-bs-target={`#${id}`}
              data-bs-slide="next"
              aria-label={t.projects.nextSlide}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        <div className="carousel-inner">
          {items.map((item, index) => (
            <div key={index} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
              {item.type === 'image' ? (
                <div className="carousel-media-wrapper" onClick={() => openModal(item)}>
                  <img
                    src={asset(item.route)}
                    className="d-block w-100"
                    alt={`${t.projects.slideAlt} ${index + 1}`}
                    loading="lazy"
                  />
                  <button
                    type="button"
                    className="carousel-expand-btn"
                    aria-label={t.projects.expandImage}
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(item);
                    }}
                  >
                    {t.projects.expand}
                  </button>
                </div>
              ) : (
                <video className="d-block w-100" controls preload="metadata">
                  <source src={asset(item.route)} type="video/mp4" />
                  {t.projects.videoFallback}
                </video>
              )}
            </div>
          ))}
        </div>
      </div>

      {showModal && modalContent && modalContent.type === 'image' && (
        <div
          className="image-modal"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label={t.projects.enlargedView}
        >
          <button type="button" className="image-modal__close" onClick={handleClose}>
            {t.projects.close}
          </button>
          <img
            src={asset(modalContent.route)}
            className="image-modal__img"
            alt={t.projects.enlargedAlt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
};
