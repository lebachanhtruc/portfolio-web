import type { MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getNextV3Project, type V3Project } from '../../data/v3Projects';
import { V3_COPY } from '../../locales/v3Copy';
import { encodeMediaPath } from '../../utils/media';
import BeforeAfterSlider from '../BeforeAfterSlider';
import { TactileLightScrub } from './TactileLightScrub';

export interface V3CaseStudyPageProps {
  project: V3Project;
  backOrigin: 'work' | 'archive';
  onBack: () => void;
  onSelectProject: (slug: string) => void;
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

export function V3CaseStudyPage({
  project,
  backOrigin,
  onBack,
  onSelectProject
}: V3CaseStudyPageProps) {
  const { language } = useLanguage();
  const copy = V3_COPY[language];
  const nextProject = getNextV3Project(project.slug);

  const backHref = backOrigin === 'archive' ? '/archive' : '/';
  const backLabel =
    backOrigin === 'archive' ? copy.caseStudy.backToArchive : copy.caseStudy.backToWork;

  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onBack();
  };

  const handleNextClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onSelectProject(nextProject.slug);
  };

  const liveLinkLabel =
    project.liveUrlKind === 'cmykPdf'
      ? copy.caseStudy.links.cmykPdf
      : project.liveUrlKind === 'bilingualPdf'
        ? copy.caseStudy.links.bilingualPdf
        : copy.caseStudy.links.liveSite;

  const hasExternalLinks = Boolean(
    project.liveUrl ||
      project.figmaUrl ||
      project.tokensUrl ||
      project.repoUrl ||
      project.sourceUrl
  );

  return (
    <article className="v3-case-page">
      <div className="v3-case-grid">
        {/* Left Sticky Sidebar (36% — Zero Nested Scroll Trap, Deliverable Links Above Fold) */}
        <aside className="v3-case-sidebar">
          <div className="v3-case-header">
            <a href={backHref} className="v3-case-back" onClick={handleBackClick}>
              <span aria-hidden="true">←</span>
              <span>{backLabel}</span>
            </a>

            <h1 className="v3-case-title">{project.title[language]}</h1>

            {hasExternalLinks && (
              <div className="v3-case-links">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-text-link"
                  >
                    {liveLinkLabel}
                  </a>
                )}
                {project.figmaUrl && (
                  <a
                    href={project.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-text-link"
                  >
                    {copy.caseStudy.links.figmaSystem}
                  </a>
                )}
                {project.tokensUrl && (
                  <a
                    href={project.tokensUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-text-link"
                  >
                    {copy.caseStudy.links.tokensJson}
                  </a>
                )}
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-text-link"
                  >
                    {copy.caseStudy.links.sourceCode}
                  </a>
                )}
                {project.sourceUrl && (
                  <a
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="v3-text-link"
                  >
                    {copy.caseStudy.links.beforeReference}
                  </a>
                )}
              </div>
            )}
          </div>

          <div className="v3-case-details">
            <div className="v3-case-narrative">
              {project.narrative[language].map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <dl className="v3-case-meta">
            <dt>{copy.caseStudy.metaLabels.clientType}</dt>
            <dd>{project.clientType[language]}</dd>

            <dt>{copy.caseStudy.metaLabels.role}</dt>
            <dd>{project.role[language]}</dd>

            <dt>{copy.caseStudy.metaLabels.method}</dt>
            <dd>{project.method[language]}</dd>

            <dt>{copy.caseStudy.metaLabels.deliverables}</dt>
            <dd>{project.deliverables[language]}</dd>

            <dt>{copy.caseStudy.metaLabels.year}</dt>
            <dd>{project.year}</dd>
          </dl>

          {project.swatches.length > 0 && (
            <ul
              className="v3-case-swatches"
              style={{ listStyle: 'none' }}
              aria-label={copy.caseStudy.swatchesLabel}
            >
              {project.swatches.map((swatch) => (
                <li key={`${swatch.hex}-${swatch.label}`} className="v3-case-swatch">
                  <span
                    className="v3-case-swatch-dot"
                    style={{ backgroundColor: swatch.hex }}
                    aria-hidden="true"
                  />
                  <span>
                    {swatch.label} ({swatch.hex})
                  </span>
                </li>
              ))}
              </ul>
            )}
          </div>
        </aside>

        {/* Right Scrollable Plate Stack (64%) */}
        <div className="v3-case-plates">
          {project.heroPlate && (
            <figure className="v3-plate v3-case-hero-plate">
              <div className="v3-plate-frame">
                <img
                  src={encodeMediaPath(project.heroPlate.src)}
                  alt={project.heroPlate.caption[language]}
                  width={project.heroPlate.width}
                  height={project.heroPlate.height}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  className="v3-plate-img"
                />
              </div>
              <figcaption className="v3-plate-caption">
                {project.heroPlate.caption[language]}
              </figcaption>
            </figure>
          )}

          {project.pairs.map((pair, idx) => (
            <figure key={`${pair.original}-${idx}`} className="v3-plate">
              <div className="v3-plate-slider-wrap">
                <BeforeAfterSlider
                  original={pair.original}
                  edited={pair.edited}
                  beforeLabel={pair.beforeLabel?.[language] ?? copy.caseStudy.slider.before}
                  afterLabel={pair.afterLabel?.[language] ?? copy.caseStudy.slider.after}
                  priorityLoad={!project.heroPlate && idx === 0}
                  initialPosition={65}
                  minimalLabels={Boolean(project.heroPlate)}
                />
              </div>
              <figcaption className="v3-plate-caption">{pair.caption[language]}</figcaption>
            </figure>
          ))}

          {project.lightScrub && (
            <TactileLightScrub spec={project.lightScrub} language={language} />
          )}

          {project.plates.map((plate, idx) => (
            <figure key={`${plate.src}-${idx}`} className="v3-plate">
              <div className="v3-plate-frame">
                <img
                  src={encodeMediaPath(plate.src)}
                  alt={plate.caption[language]}
                  width={plate.width}
                  height={plate.height}
                  loading={project.pairs.length === 0 && idx === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  className="v3-plate-img"
                />
              </div>
              <figcaption className="v3-plate-caption">{plate.caption[language]}</figcaption>
            </figure>
          ))}

          {project.videos.map((video, idx) => (
            <figure key={`${video.src}-${idx}`} className="v3-plate">
              <div
                className={
                  video.vertical
                    ? 'v3-plate-frame v3-plate-frame--vertical'
                    : 'v3-plate-frame'
                }
              >
                <video
                  src={encodeMediaPath(video.src)}
                  poster={encodeMediaPath(video.poster)}
                  controls
                  playsInline
                  preload="metadata"
                  className={
                    video.vertical
                      ? 'v3-plate-video v3-plate-video--vertical'
                      : 'v3-plate-video'
                  }
                />
              </div>
              <figcaption className="v3-plate-caption">{video.caption[language]}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Unified Next Project Footer Bar (Strictly After Gallery on Desktop & Mobile) */}
      <nav className="v3-case-next-bar" aria-label={copy.caseStudy.nextProject}>
        <div className="v3-container">
          <div className="v3-case-next">
            <span className="v3-case-next-label">{copy.caseStudy.nextProject}</span>
            <a
              href={`/work/${nextProject.slug}`}
              className="v3-case-next-btn"
              onClick={handleNextClick}
            >
              <span>{nextProject.title[language]}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </nav>
    </article>
  );
}

export default V3CaseStudyPage;
