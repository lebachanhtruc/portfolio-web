import { useId, useMemo, useRef, useState } from 'react';
import type { KeyboardEvent, MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V3_PROJECTS } from '../../data/v3Projects';
import { usePointerMicroParallax } from '../../hooks/useMotionEngine';
import { V3_COPY, type V3ArchiveFilterId } from '../../locales/v3Copy';

export interface V3ArchivePageProps {
  onSelectProject: (slug: string) => void;
  onBackToWork: () => void;
}

const ARCHIVE_TABS: readonly V3ArchiveFilterId[] = [
  'all',
  'Luxury',
  'Brand',
  'Culinary',
  'Print'
];

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function V3ArchivePage({ onSelectProject, onBackToWork }: V3ArchivePageProps) {
  const { language } = useLanguage();
  const copy = V3_COPY[language];
  const tabIdPrefix = useId();

  const [activeFilter, setActiveFilter] = useState<V3ArchiveFilterId>('all');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovering, setIsHovering] = useState(false);

  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const zoneRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);

  usePointerMicroParallax(zoneRef, parallaxRef, 10);

  const categoryCounts = useMemo(() => {
    const counts: Record<V3ArchiveFilterId, number> = {
      all: V3_PROJECTS.length,
      Luxury: 0,
      Brand: 0,
      Culinary: 0,
      Print: 0
    };
    for (const p of V3_PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return V3_PROJECTS;
    return V3_PROJECTS.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const safeActiveIndex = Math.min(activeIndex, Math.max(0, filteredProjects.length - 1));
  const activeProject = filteredProjects[safeActiveIndex] ?? filteredProjects[0];

  const selectTab = (nextFilter: V3ArchiveFilterId, moveFocus = false) => {
    setActiveFilter(nextFilter);
    setActiveIndex(0);
    setIsHovering(false);
    if (moveFocus) {
      const nextIdx = ARCHIVE_TABS.indexOf(nextFilter);
      const targetBtn = tabRefs.current[nextIdx];
      targetBtn?.focus();
    }
  };

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIdx = (currentIdx + 1) % ARCHIVE_TABS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (currentIdx - 1 + ARCHIVE_TABS.length) % ARCHIVE_TABS.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = ARCHIVE_TABS.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      selectTab(ARCHIVE_TABS[nextIdx], true);
    }
  };

  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onBackToWork();
  };

  const handleProjectClick = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onSelectProject(slug);
  };

  const activeTabId = `${tabIdPrefix}-tab-${activeFilter}`;
  const panelId = `${tabIdPrefix}-panel`;
  const formattedIndex = String(safeActiveIndex + 1).padStart(2, '0');
  const formattedTotal = String(filteredProjects.length).padStart(2, '0');

  return (
    <section className="v3-archive-page">
      <div className="v3-container">
        <a href="/" className="v3-case-back" onClick={handleBackClick}>
          <span aria-hidden="true">←</span>
          <span>{copy.archive.backToWork}</span>
        </a>

        <div className="v3-archive-header">
          <h1 className="v3-archive-title">{copy.archive.title}</h1>
          <span className="v3-archive-count">
            {formattedTotal} / {String(V3_PROJECTS.length).padStart(2, '0')}
          </span>
        </div>

        {/* Quiet Text Category Tabs with Full ARIA Tablist & Roving Keyboard Navigation */}
        <div
          className="v3-archive-tabs"
          role="tablist"
          aria-label={copy.archive.filterAria}
        >
          {ARCHIVE_TABS.map((tabId, idx) => {
            const isSelected = activeFilter === tabId;
            return (
              <button
                key={tabId}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                id={`${tabIdPrefix}-tab-${tabId}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                className="v3-archive-tab"
                onClick={() => selectTab(tabId, false)}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
              >
                {copy.archive.tabs[tabId]} ({categoryCounts[tabId]})
              </button>
            );
          })}
        </div>

        <div id={panelId} role="tabpanel" aria-labelledby={activeTabId}>
          {filteredProjects.length === 0 ? (
            <p>{copy.archive.empty}</p>
          ) : (
            <div ref={zoneRef} className="v3-index-layout">
              {/* Live 16:10 Matte Preview Stage */}
              <div className="v3-index-stage-wrap">
                <div className="v3-preview-frame" aria-hidden="true">
                  <div ref={parallaxRef} className="v3-preview-parallax">
                    {filteredProjects.map((project, idx) => (
                      <img
                        key={project.slug}
                        src={project.previewSrc}
                        alt=""
                        width={1200}
                        height={750}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className={`v3-preview-layer${idx === safeActiveIndex ? ' is-active' : ''}`}
                      />
                    ))}
                  </div>
                </div>

                {activeProject && (
                  <div className="v3-preview-caption" aria-live="polite">
                    <span>
                      {formattedIndex} / {formattedTotal}
                    </span>
                    <span>{activeProject.title[language]}</span>
                  </div>
                )}
              </div>

              {/* Directory List of Matching Projects */}
              <ol
                className={`v3-work-list${isHovering ? ' has-hover' : ''}`}
                onMouseLeave={() => setIsHovering(false)}
              >
                {filteredProjects.map((project, idx) => {
                  const isActive = idx === safeActiveIndex && isHovering;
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
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default V3ArchivePage;
