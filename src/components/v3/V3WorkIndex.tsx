import { useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V3_FEATURED_PROJECTS } from '../../data/v3Projects';
import { usePointerMicroParallax } from '../../hooks/useMotionEngine';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3WorkIndexProps {
  onSelectProject: (slug: string) => void;
  onOpenArchive: () => void;
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function V3WorkIndex({ onSelectProject, onOpenArchive }: V3WorkIndexProps) {
  const { language } = useLanguage();
  const copy = V3_COPY[language];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const zoneRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  usePointerMicroParallax(zoneRef, parallaxRef, 10);

  const activeProject = V3_FEATURED_PROJECTS[activeIndex] ?? V3_FEATURED_PROJECTS[0];
  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(V3_FEATURED_PROJECTS.length).padStart(2, '0');

  const handleProjectClick = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onSelectProject(slug);
  };

  const handleArchiveClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onOpenArchive();
  };

  return (
    <section id="work" className="v3-work-section">
      <div className="v3-container">
        <div className="v3-section-head">
          <h2 className="v3-section-title">{copy.work.title}</h2>
          <span className="v3-section-count">{copy.work.years}</span>
        </div>

        <div ref={zoneRef} className="v3-index-layout">
          {/* Sticky 16:10 Matte Preview Stage with Fine-Pointer Micro-Parallax */}
          <div className="v3-index-stage-wrap">
            <div className="v3-preview-frame" aria-hidden="true">
              <div ref={parallaxRef} className="v3-preview-parallax">
                {V3_FEATURED_PROJECTS.map((project, idx) => (
                  <img
                    key={project.slug}
                    src={project.previewSrc}
                    alt=""
                    width={1440}
                    height={900}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`v3-preview-layer${idx === activeIndex ? ' is-active' : ''}`}
                  />
                ))}
              </div>
            </div>

            <div className="v3-preview-caption" aria-live="polite">
              <span>
                {formattedIndex} / {formattedTotal}
              </span>
              <span>{activeProject.title[language]}</span>
            </div>
          </div>

          {/* 6-Row Hairline Index with Sibling Dimming & Mobile Inline Thumbnails */}
          <div>
            <ol
              className={`v3-work-list${isHovering ? ' has-hover' : ''}`}
              onMouseLeave={() => setIsHovering(false)}
            >
              {V3_FEATURED_PROJECTS.map((project, idx) => {
                const isActive = idx === activeIndex && isHovering;
                return (
                  <li
                    key={project.slug}
                    className={`v3-work-row${isActive ? ' is-active' : ''}`}
                  >
                    <a
                      href={`/work/${project.slug}`}
                      className="v3-work-row-link"
                      onClick={(event) => handleProjectClick(event, project.slug)}
                      onMouseEnter={() => {
                        setActiveIndex(idx);
                        setIsHovering(true);
                      }}
                      onFocus={() => {
                        setActiveIndex(idx);
                        setIsHovering(true);
                      }}
                      onBlur={() => setIsHovering(false)}
                    >
                      <span className="v3-work-title-cell">
                        <img
                          src={project.previewSrc}
                          alt=""
                          width={144}
                          height={90}
                          loading="lazy"
                          decoding="async"
                          className="v3-work-mobile-thumb"
                        />
                        <span className="v3-work-title">{project.title[language]}</span>
                      </span>
                      <span className="v3-work-discipline">{project.discipline[language]}</span>
                      <span className="v3-work-year">{project.year}</span>
                      <span className="v3-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>

            <div className="v3-archive-link-row">
              <a
                href="/archive"
                className="v3-archive-cta"
                onClick={handleArchiveClick}
              >
                <span>{copy.work.allProjects}</span>
                <span className="v3-archive-cta-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default V3WorkIndex;
