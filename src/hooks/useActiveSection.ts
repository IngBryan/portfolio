import { useEffect, useState } from 'react';

// Línea de referencia a la altura del viewport (0 a 1) usada para decidir
// cuál es la sección activa: la última cuyo borde superior ya la cruzó.
// Comparar por intersectionRatio favorecía a las secciones cortas (como
// "Sobre mí") frente a una vecina más alta, así que en su lugar se compara
// la posición del borde superior de cada sección.
const ACTIVE_LINE_RATIO = 0.35;

export function useActiveSection(sectionIds: string[]) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const updateActive = () => {
      const lineY = window.innerHeight * ACTIVE_LINE_RATIO;

      let current = sections[0].id;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= lineY) {
          current = section.id;
        }
      }
      setActiveId(current);
    };

    updateActive();

    let ticking = false;
    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateActive();
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);
    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }, [sectionIds]);

  return activeId;
}
