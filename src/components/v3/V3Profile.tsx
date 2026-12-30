import { useRef } from 'react';
import type { CSSProperties, MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useCounterParallax, useScrollReveal } from '../../hooks/useMotionEngine';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3ProfileProps {
  onOpenCv: () => void;
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/lebachanhtruc/';

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

export function V3Profile({ onOpenCv }: V3ProfileProps) {
  const { language } = useLanguage();
  const copy = V3_COPY[language];

  const sectionRef = useRef<HTMLElement>(null);
  const copyColRef = useRef<HTMLDivElement>(null);
  const portraitFrameRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  const isRevealed = useScrollReveal(sectionRef);
  useCounterParallax(sectionRef, copyColRef, portraitFrameRef, portraitImgRef);

  const handleCvClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onOpenCv();
  };

  return (
    <section
      ref={sectionRef}
      id="profile"
      className={`v3-profile${isRevealed ? ' is-revealed' : ''}`}
    >
      <div className="v3-container">
        <div className="v3-profile-top">
          <div ref={copyColRef} className="v3-profile-copy">
            <h2 className="v3-profile-statement">
              {copy.profile.statementLines.map((line, idx) => (
                <span key={line} className="v3-mask-line">
                  <span
                    className="v3-mask-inner"
                    style={{ '--v3-delay': `${idx * 95}ms` } as CSSProperties}
                  >
                    {idx < copy.profile.statementLines.length - 1 ? `${line} ` : line}
                  </span>
                </span>
              ))}
            </h2>

            <div className="v3-profile-body">
              <p
                className="v3-reveal-up"
                style={{ '--v3-delay': '120ms' } as CSSProperties}
              >
                {copy.profile.p1}
              </p>
              <p
                className="v3-reveal-up"
                style={{ '--v3-delay': '210ms' } as CSSProperties}
              >
                {copy.profile.p2}
              </p>
            </div>

            <div
              className="v3-profile-actions v3-reveal-up"
              style={{ '--v3-delay': '280ms' } as CSSProperties}
            >
              <a href="/?mode=cv" className="v3-pill-btn" onClick={handleCvClick}>
                {copy.profile.cvCta}
              </a>
              <a href="mailto:lebachanhtruc@gmail.com" className="v3-text-link">
                lebachanhtruc@gmail.com ↗
              </a>
            </div>
          </div>

          <figure className="v3-portrait-figure">
            <div ref={portraitFrameRef} className="v3-portrait-frame">
              <img
                ref={portraitImgRef}
                src="/Media/v3/portrait-truc-le-studio-darkroom-v4.webp"
                alt={copy.profile.portraitAlt}
                width={1080}
                height={1350}
                loading="lazy"
                decoding="async"
                className="v3-portrait-img"
              />
            </div>
            <figcaption className="v3-portrait-caption">
              {copy.profile.portraitCaption}
            </figcaption>
          </figure>
        </div>

        {/* 3-Column Swiss Metadata Strip (Staggered Monograph Reveal) */}
        <div className="v3-profile-meta-grid">
          <div
            className="v3-profile-meta-col v3-reveal-up"
            style={{ '--v3-delay': '80ms' } as CSSProperties}
          >
            <h3 className="v3-profile-meta-heading">{copy.profile.colDisciplinesTitle}</h3>
            <ul className="v3-profile-meta-list">
              {copy.profile.colDisciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            className="v3-profile-meta-col v3-reveal-up"
            style={{ '--v3-delay': '180ms' } as CSSProperties}
          >
            <h3 className="v3-profile-meta-heading">{copy.profile.colClientsTitle}</h3>
            <ul className="v3-profile-meta-list">
              {copy.profile.colClients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div
            className="v3-profile-meta-col v3-reveal-up"
            style={{ '--v3-delay': '280ms' } as CSSProperties}
          >
            <h3 className="v3-profile-meta-heading">{copy.profile.colDirectTitle}</h3>
            <ul className="v3-profile-meta-list">
              <li>
                <a href="/?mode=cv" className="v3-text-link" onClick={handleCvClick}>
                  {copy.profile.cvLinkLabel} ↗
                </a>
              </li>
              <li>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-text-link"
                >
                  {copy.profile.linkedinLabel} ↗
                </a>
              </li>
              <li>
                <a href="mailto:lebachanhtruc@gmail.com" className="v3-text-link">
                  lebachanhtruc@gmail.com
                </a>
              </li>
              <li>{copy.profile.locationLabel}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default V3Profile;
