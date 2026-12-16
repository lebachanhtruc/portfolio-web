import type { MouseEvent } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { V3_COPY } from '../../locales/v3Copy';

export interface V3ProfileProps {
  onOpenCv: () => void;
}

const LINKEDIN_URL = 'https://www.linkedin.com/in/lebachanhtruc/';
const GITHUB_URL = 'https://github.com/lebachanhtruc';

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

  const handleCvClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onOpenCv();
  };

  return (
    <section id="profile" className="v3-profile">
      <div className="v3-container">
        <div className="v3-profile-top">
          <div className="v3-profile-copy">
            <h2 className="v3-profile-statement">{copy.profile.statement}</h2>

            <div className="v3-profile-body">
              <p>{copy.profile.p1}</p>
              <p>{copy.profile.p2}</p>
            </div>

            <div className="v3-profile-actions">
              <a href="/?mode=cv" className="v3-pill-btn" onClick={handleCvClick}>
                {copy.profile.cvCta}
              </a>
              <a href="mailto:lebachanhtruc@gmail.com" className="v3-text-link">
                lebachanhtruc@gmail.com ↗
              </a>
            </div>
          </div>

          <figure className="v3-portrait-figure">
            <div className="v3-portrait-frame">
              <img
                src="/Media/v3/portrait-truc-le-bw.webp"
                alt={copy.profile.portraitAlt}
                width={640}
                height={800}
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

        {/* 3-Column Swiss Metadata Strip */}
        <div className="v3-profile-meta-grid">
          <div className="v3-profile-meta-col">
            <h3 className="v3-profile-meta-heading">{copy.profile.colDisciplinesTitle}</h3>
            <ul className="v3-profile-meta-list">
              {copy.profile.colDisciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="v3-profile-meta-col">
            <h3 className="v3-profile-meta-heading">{copy.profile.colClientsTitle}</h3>
            <ul className="v3-profile-meta-list">
              {copy.profile.colClients.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="v3-profile-meta-col">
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
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="v3-text-link"
                >
                  {copy.profile.githubLabel} ↗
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
