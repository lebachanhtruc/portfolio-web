import { useState, useEffect, useRef, useId } from 'react';
import projectsData from '../data/projects.json';
import BeforeAfterSlider from './BeforeAfterSlider';
import ViewportVideo from './ViewportVideo';
import { useLanguage } from '../contexts/LanguageContext';
import { encodeMediaPath } from '../utils/media';
import { scrollToElement, scrollToElementById } from '../utils/scroll';

export interface GalleryItem {
  kind: 'pair' | 'image' | 'video';
  src: string;
  original?: string;
  edited?: string;
  btsVideo?: string;
  impactBadge?: string;
  title: string;
  subtitle: string;
  brand: string;
}

interface CaseMeta {
  pill: string;
  tools: string[];
  swatches: string[];
}

const CASE_STUDY_META: Record<string, CaseMeta> = {
  AtelierDuNordFashion360: {
    pill: 'FASHION 360° SPEC',
    tools: ['Ai', 'Ps', 'Veo', 'CMYK'],
    swatches: ['#111110', '#3B3128', '#C9A46A', '#F2EFE9']
  },
  CaseStudyLXRStudio: {
    pill: 'LUXURY STUDIO',
    tools: ['Lr', 'Ps', 'Studio', 'QC'],
    swatches: ['#111110', '#C4281C', '#D8B56C', '#F2EFE9']
  },
  CaseStudyLXRLuxury: {
    pill: 'EDITORIAL CAMPAIGN',
    tools: ['Ps', 'Lr', 'Pr', 'MJ'],
    swatches: ['#191817', '#A46A3C', '#E6DEC8', '#EBB03E']
  },
  AICommercialTVCsGoogleFlow: {
    pill: 'AI COMMERCIAL TVC',
    tools: ['Veo', 'Flow', 'Ps', 'Pr'],
    swatches: ['#1A120E', '#EBB03E', '#F3C969', '#F4F1EA']
  },
  CaseStudyShushuGastronomy: {
    pill: 'CULINARY & AI',
    tools: ['Lr', 'Ps', 'MJ', 'Studio'],
    swatches: ['#181615', '#D64F2A', '#E2B46E', '#F4EFE6']
  },
  CaseStudyLimeGriffintown: {
    pill: 'F&B BRAND VISUALS',
    tools: ['Lr', 'Ps', 'MJ', 'Uber'],
    swatches: ['#1A241E', '#96B852', '#D96432', '#F3EDE2']
  },
  CaseStudySeasonalFineDining: {
    pill: 'SEASONAL CAMPAIGNS',
    tools: ['Lr', 'Ps', 'MJ'],
    swatches: ['#1C1416', '#9E2A2B', '#DFB775', '#F6F1E9']
  },
  DigitalMenu4KAndCommercialAds: {
    pill: '4K MOTION & REELS',
    tools: ['Pr', 'Ps', '4K', '9:16'],
    swatches: ['#111110', '#EBB03E', '#F2C14E', '#F2EFE9']
  },
  Project9AigeneratedVideoforpublicScreenTV: {
    pill: 'STOREFRONT TV LOOP',
    tools: ['Pr', 'Veo', '55"', 'TV'],
    swatches: ['#161615', '#D9921F', '#D9A14A', '#F4F1EA']
  },
  DMGAerospaceRebrand2026: {
    pill: 'BRAND IDENTITY & EDITORIAL',
    tools: ['Ai', 'Id', 'Fg', 'CMYK'],
    swatches: ['#0E1116', '#C83219', '#1D4ED8', '#F4F5F7']
  },
  WebsiteDesignPatisserieDzung: {
    pill: 'BRAND SYSTEM & WEB 0→1',
    tools: ['Ai', 'Id', 'Fg', 'GA4'],
    swatches: ['#143D2B', '#FCF8F0', '#E8A838', '#B93524']
  },
  TYMScreenRetailSignage: {
    pill: 'RETAIL TV SIGNAGE',
    tools: ['Gemini', 'TV 9:16', 'QR', 'QA'],
    swatches: ['#111110', '#EBB03E', '#38BDF8', '#F2EFE9']
  },
  CommercialPrintPrePressArchive: {
    pill: 'PRE-PRESS & PANTONE',
    tools: ['Ai', 'Id', 'CMYK', '101 C'],
    swatches: ['#1A1A19', '#F7EA48', '#D9921F', '#F2EFE9']
  },
  MenuDesignAndStorefrontBranding: {
    pill: 'PRINT & VINYL',
    tools: ['Ai', 'Id', 'Ps', 'CMYK'],
    swatches: ['#181817', '#D9921F', '#E9DFCF', '#3B3732']
  }
};

const getPosterPath = (videoPath: string): string | undefined => {
  const filename = videoPath.split('/').pop() || '';
  if (filename.startsWith('menu-dong-demo')) return '/Media/posters/menu-dong-demo.jpg';
  if (filename.startsWith('clip-influencer-demo')) return '/Media/posters/clip-influencer-demo.jpg';
  if (filename.startsWith('real-tv-demo')) return '/Media/posters/real-tv-demo.jpg';
  if (filename.startsWith('Animated_Curry_Maison')) return '/Media/posters/Animated_Curry_Maison_720p.jpg';
  if (filename.startsWith('House Grill Vermicelli Chicken')) return '/Media/posters/House Grill Vermicelli Chicken 720p.jpg';
  if (filename.startsWith('Pho_Soupe_720p')) return '/Media/posters/Pho_Soupe_720p.jpg';
  if (filename.startsWith('lxr-mothers-day-contact-sheet')) return '/Media/posters/lxr-mothers-day-contact-sheet.jpg';
  if (filename.startsWith('atelier-du-nord-campaign-18s-9x16')) return '/Media/atelier-du-nord/atelier-du-nord-9x16-poster.jpg';
  if (filename.startsWith('atelier-du-nord-campaign-18s-16x9')) return '/Media/atelier-du-nord/atelier-du-nord-16x9-poster.jpg';
  if (filename.startsWith('IMG_4950')) return '/Media/posters/IMG_4950_web.jpg';
  if (filename.startsWith('IMG_4955')) return '/Media/posters/IMG_4955_web.jpg';
  if (filename.startsWith('tvc-lau-thai-tom-yum')) return '/Media/posters/tvc-lau-thai-tom-yum.jpg';
  if (filename.startsWith('tvc-bap-xao-tom-kho')) return '/Media/posters/tvc-bap-xao-tom-kho.jpg';
  if (filename.startsWith('tvc-xoi-ga-mam-nhi')) return '/Media/posters/tvc-xoi-ga-mam-nhi.jpg';
  if (filename.startsWith('tvc-banh-bong-lan-trung-muoi')) return '/Media/posters/tvc-banh-bong-lan-trung-muoi.jpg';
  return undefined;
};

const getObjectPosition = (src: string) => {
  const lowerSrc = src.toLowerCase();
  if (lowerSrc.includes('103846843_687281425460136_2423623817171570336_n')) {
    return 'left center';
  }
  if (lowerSrc.includes('general tao chicken')) {
    return 'left bottom';
  }
  if (lowerSrc.includes('lxr-cny-dior-saddle')) {
    return 'center 88%';
  }
  return undefined;
};

function ProjectGroup({
  project,
  caseNumber,
  onOpenLightbox,
  onOpenCvProfile,
  onOpenQuote
}: {
  project: any;
  caseNumber: string;
  onOpenLightbox: (items: GalleryItem[], startIndex: number) => void;
  onOpenCvProfile?: () => void;
  onOpenQuote?: (targetId?: string, offset?: number) => void;
}) {
  const { t, translations, language } = useLanguage();

  const getLocalizedCardTitle = (path: string) => {
    const cardTitlesObj = (translations as any)?.projects?.cardTitles;
    const baseName = (path.split('/').pop() || '').replace(/\.[^/.]+$/, '');
    if (cardTitlesObj?.showcaseMap?.[baseName]) {
      return cardTitlesObj.showcaseMap[baseName] as string;
    }

    let list: string[] = cardTitlesObj?.photography || ['Captured Frame'];
    if (
      project.brand?.includes('LXR') ||
      project.category === 'Luxury' ||
      project.title.toLowerCase().includes('product')
    ) {
      list = cardTitlesObj?.luxury || list;
    } else if (
      project.category === 'Culinary' ||
      project.category === 'AI x Photography' ||
      project.title === 'The Culinary Art'
    ) {
      list = cardTitlesObj?.food || list;
    } else if (project.category === 'Videography') {
      list = cardTitlesObj?.videography || list;
    }

    let hash = 0;
    for (let i = 0; i < path.length; i++) {
      hash = path.charCodeAt(i) + ((hash << 5) - hash);
    }
    return list[Math.abs(hash) % list.length];
  };

  const isWebsiteShowcase = Boolean(project.websiteShowcase);
  const isPlatformShowcase = Boolean(project.platformShowcase);
  const isBrandShowcase = Boolean(project.brandShowcase);
  const isFashion360Showcase = Boolean(project.fashion360Showcase);
  const showcaseData = isWebsiteShowcase
    ? (translations as any)?.projects?.websiteShowcase
    : null;
  const platformShowcaseData = isPlatformShowcase
    ? (translations as any)?.projects?.tymScreenShowcase
    : null;
  const brandShowcaseData = isBrandShowcase
    ? (translations as any)?.projects?.dmgShowcase
    : null;
  const fashion360Data = isFashion360Showcase
    ? (translations as any)?.projects?.fashion360Showcase
    : null;
  const caseBrief = (translations as any)?.projects?.caseBriefs?.[project.id] as
    | { challenge: string; workflow: string; deliverables: string; outcome: string }
    | undefined;
  const briefLabels = ((translations as any)?.projects?.briefLabels || {
    challenge: '01 / BRIEF',
    workflow: '02 / ROLE & WORKFLOW',
    deliverables: '03 / DELIVERABLES',
    outcome: '04 / OUTCOME'
  }) as { challenge: string; workflow: string; deliverables: string; outcome: string };
  const localizedCategory = isFashion360Showcase
    ? t('projects.fashion360Showcase.cardCategory')
    : isBrandShowcase
      ? t('projects.dmgShowcase.cardCategory')
      : isWebsiteShowcase
        ? t('projects.websiteShowcase.cardCategory')
        : isPlatformShowcase
          ? t('projects.tymScreenShowcase.cardCategory')
          : t(`projects.tabs.${project.category}`);

  const groupImpactBadge =
    project.id === 'AtelierDuNordFashion360'
      ? t('projects.slider.impactFashion360')
      : project.id === 'DMGAerospaceRebrand2026'
      ? t('projects.slider.impactDmgRebrand')
      : project.id === 'AICommercialTVCsGoogleFlow'
      ? t('projects.slider.impactAiTvcs')
      : project.id === 'CaseStudyLimeGriffintown' || project.id === 'CaseStudyShushuGastronomy'
        ? t('projects.slider.impactCulinary')
        : project.id === 'CaseStudyLXRLuxury'
          ? t('projects.slider.impactLuxury')
          : project.id === 'CaseStudySeasonalFineDining'
            ? t('projects.slider.impactCampaign')
            : project.id === 'MenuDesignAndStorefrontBranding'
              ? t('projects.slider.impactPrint')
              : project.id === 'CommercialPrintPrePressArchive'
                ? t('projects.slider.impactPrintShop')
                : project.id === 'CaseStudyLXRStudio'
                  ? t('projects.slider.impactLuxuryStudio')
                  : undefined;

  const meta: CaseMeta = CASE_STUDY_META[project.id] || {
    pill: project.category.toUpperCase(),
    tools: ['Ps', 'Ai'],
    swatches: ['#111110', '#EBB03E', '#F2EFE9']
  };

  const galleryItems: GalleryItem[] = [
    ...(project.pairs || []).map((pair: any) => ({
      kind: 'pair' as const,
      src: encodeMediaPath(pair.edited),
      original: pair.original,
      edited: pair.edited,
      impactBadge: groupImpactBadge,
      title: t('projects.slider.retouch'),
      subtitle: localizedCategory,
      brand: project.brand
    })),
    ...(project.standalone || []).map((src: string) => {
      let btsVideo: string | undefined;
      if (src.includes('Set0229.jpg')) {
        btsVideo = encodeMediaPath('/Media/Proof of work/IMG_4950_web.mp4');
      } else if (src.includes('Set0280.jpg')) {
        btsVideo = encodeMediaPath('/Media/Proof of work/IMG_4955_web.mp4');
      }
      const isVideo = src.toLowerCase().endsWith('.mp4') || src.toLowerCase().endsWith('.mov');
      return {
        kind: isVideo ? ('video' as const) : ('image' as const),
        src: encodeMediaPath(src),
        btsVideo,
        title: getLocalizedCardTitle(src),
        subtitle: localizedCategory,
        brand: project.brand
      };
    }),
    ...(project.motionPair || []).map((src: string) => ({
      kind: 'video' as const,
      src: encodeMediaPath(src),
      title: getLocalizedCardTitle(src),
      subtitle: localizedCategory,
      brand: project.brand
    })),
    ...(project.systemBoards || []).map((src: string) => ({
      kind: 'image' as const,
      src: encodeMediaPath(src),
      title: getLocalizedCardTitle(src),
      subtitle: localizedCategory,
      brand: project.brand
    }))
  ];

  const pairCount = project.pairs?.length || 0;
  const standaloneCount = project.standalone?.length || 0;
  const motionPairCount = project.motionPair?.length || 0;
  const itemCount = pairCount + (project.standalone?.length || 0);

  let gridClass = 'grid-4-col';
  if (isWebsiteShowcase) {
    gridClass = 'website-showcase-grid';
  } else if (project.featuredLandscapeFirst) {
    gridClass = 'featured-landscape-grid';
  } else if (project.landscapeShowcase) {
    gridClass = 'landscape-showcase-grid';
  } else if (project.portraitShowcase) {
    gridClass = 'grid-4-col portrait-showcase-grid';
  } else if (itemCount === 3) {
    gridClass = 'grid-3-col';
  } else if (itemCount === 2) {
    gridClass = 'grid-2-col';
  } else {
    gridClass = 'grid-4-col';
  }

  const isContainItem = () => Boolean(project.containMedia);

  const renderMedia = (src: string, index = 0) => {
    const safeSrc = encodeMediaPath(src);
    const isFeaturedVideo = Boolean(project.featuredLandscapeFirst && index === 0);
    if (src.toLowerCase().endsWith('.mp4') || src.toLowerCase().endsWith('.mov')) {
      const rawPoster = getPosterPath(src);
      return (
        <ViewportVideo
          src={safeSrc}
          poster={rawPoster ? encodeMediaPath(rawPoster) : undefined}
          width={isFeaturedVideo ? 1920 : 540}
          height={isFeaturedVideo ? 1080 : 960}
          className="project-video"
        />
      );
    }
    const position = isWebsiteShowcase ? 'top center' : getObjectPosition(src);
    return (
      <img
        src={safeSrc}
        alt={getLocalizedCardTitle(src)}
        loading="lazy"
        decoding="async"
        width={
          isBrandShowcase
            ? 1920
            : isWebsiteShowcase
              ? 1280
              : isFeaturedVideo
                ? 1920
                : project.landscapeShowcase
                  ? 1200
                  : project.portraitShowcase
                    ? 800
                    : 540
        }
        height={
          isBrandShowcase
            ? 1200
            : isWebsiteShowcase
              ? 800
              : isFeaturedVideo
                ? 1080
                : project.landscapeShowcase
                  ? 800
                  : project.portraitShowcase
                    ? 1000
                    : 960
        }
        className="project-img"
        style={position ? { objectPosition: position } : undefined}
      />
    );
  };

  return (
    <article id={`project-${project.id}`} className="project-group">
      {/* Behance Portfolio 2026 Case-Study Header */}
      <div className="case-header-grid">
        <div>
          <div className="case-pill-row">
            <span className="case-category-pill">{brandShowcaseData?.pill || meta.pill}</span>
            <span className="case-index-label">
              {((translations as any)?.projects?.projectPrefix || 'PROJECT')} {caseNumber} / {project.brand}
              {(fashion360Data?.studyBadge || brandShowcaseData?.studyBadge)
                ? ` · ${fashion360Data?.studyBadge || brandShowcaseData?.studyBadge}`
                : ''}
            </span>
          </div>
          <h3 className="project-group-title">{t(`projects.titles.${project.title}`)}</h3>
          {!caseBrief &&
            (fashion360Data?.subtitle || brandShowcaseData?.subtitle || showcaseData?.subtitle || platformShowcaseData?.subtitle) && (
              <p className="case-desc-copy">
                {fashion360Data?.subtitle || brandShowcaseData?.subtitle || showcaseData?.subtitle || platformShowcaseData?.subtitle}
              </p>
            )}
        </div>

        <div className="case-meta-col">
          {/* Software / AI Tool Badges */}
          <div className="case-tools-row" aria-label="Tools and stack">
            {meta.tools.map((tool, i) => (
              <span
                key={i}
                className={`tool-square-badge ${i === 0 ? 'accent-tool' : ''}`}
              >
                {language === 'fr' && tool === 'CMYK' ? 'CMJN' : tool}
              </span>
            ))}
          </div>

          {/* Client Impact / Proof Callout */}
          {groupImpactBadge && <div className="case-impact-box">{groupImpactBadge}</div>}

          {/* Project Color Palette Swatches */}
          <div className="case-swatches-row" aria-label="Project color palette">
            <span className="case-swatch-label">PALETTE</span>
            {meta.swatches.map((hex, i) => (
              <span
                key={i}
                className="case-swatch-chip"
                style={{ backgroundColor: hex }}
                title={hex}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mini Case-Study Brief (rendered above grid for standard projects; below flagship boards for DMG so artwork hits viewport immediately) */}
      {caseBrief && !isBrandShowcase && (
        <dl className="case-brief-grid" aria-label="Case study summary">
          <div className="case-brief-cell">
            <dt className="case-brief-label">{briefLabels.challenge}</dt>
            <dd className="case-brief-text">{caseBrief.challenge}</dd>
          </div>
          <div className="case-brief-cell">
            <dt className="case-brief-label">{briefLabels.workflow}</dt>
            <dd className="case-brief-text">{caseBrief.workflow}</dd>
          </div>
          <div className="case-brief-cell">
            <dt className="case-brief-label">{briefLabels.deliverables}</dt>
            <dd className="case-brief-text">{caseBrief.deliverables}</dd>
          </div>
          <div className="case-brief-cell case-brief-outcome">
            <dt className="case-brief-label">{briefLabels.outcome}</dt>
            <dd className="case-brief-text">{caseBrief.outcome}</dd>
          </div>
        </dl>
      )}

      {/* Live Links & Pre-Press PDF / Tokens Actions for Atelier du Nord 360° Spec Study */}
      {fashion360Data && (
        <div className="website-showcase-intro">
          <div className="website-showcase-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-live-btn"
              >
                {fashion360Data.pdfCta}
              </a>
            )}
            {project.tokensUrl && fashion360Data.tokensCta && (
              <a
                href={project.tokensUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn"
              >
                {fashion360Data.tokensCta}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Live Links & Print/Figma Actions for DMG Aerospace Concept Study */}
      {brandShowcaseData && (
        <div className="website-showcase-intro">
          <div className="website-showcase-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-live-btn"
              >
                {brandShowcaseData.pdfCta}
              </a>
            )}
            {project.figmaUrl && brandShowcaseData.figmaCta && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn website-showcase-figma-btn"
              >
                {brandShowcaseData.figmaCta}
              </a>
            )}
            {project.sourceUrl && brandShowcaseData.sourceCta && (
              <a
                href={project.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn"
              >
                {brandShowcaseData.sourceCta}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Live Links & Architecture Actions for Patisserie Dzung */}
      {showcaseData && (
        <div className="website-showcase-intro">
          <div className="website-showcase-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-live-btn"
              >
                {showcaseData.liveCta}
              </a>
            )}
            {project.figmaUrl && showcaseData.figmaCta && (
              <a
                href={project.figmaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn website-showcase-figma-btn"
              >
                {showcaseData.figmaCta}
              </a>
            )}
            {showcaseData.mapsCta && (
              <a
                href="https://www.google.com/maps/place/Patisserie+Dzung/@45.4714654,-73.4587648,17z/data=!3m1!4b1!4m6!3m5!1s0x4cc9054ca9b665f5:0x451da51af4413046!8m2!3d45.4714654!4d-73.4587648!16s%2Fg%2F11zx0_530d"
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn"
              >
                {showcaseData.mapsCta}
              </a>
            )}
            {showcaseData.igCta && (
              <a
                href="https://www.instagram.com/patisseriedzung/"
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn"
              >
                {showcaseData.igCta}
              </a>
            )}
            {onOpenQuote && (
              <button
                type="button"
                className="website-showcase-quote-btn"
                onClick={() => onOpenQuote('quote-website-card', 32)}
              >
                {showcaseData.quoteCta}
              </button>
            )}
            {onOpenCvProfile && showcaseData.cvSystemsCta && (
              <button
                type="button"
                className="website-showcase-quote-btn"
                onClick={onOpenCvProfile}
              >
                {showcaseData.cvSystemsCta}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Live Links & Architecture Actions for TYM Screen */}
      {platformShowcaseData && (
        <div className="website-showcase-intro">
          <div className="website-showcase-actions">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-live-btn"
              >
                {platformShowcaseData.liveCta}
              </a>
            )}
            {project.repoUrl && platformShowcaseData.repoCta && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="website-showcase-quote-btn"
              >
                {platformShowcaseData.repoCta}
              </a>
            )}
            {platformShowcaseData.tvcsCta && (
              <button
                type="button"
                className="website-showcase-quote-btn"
                onClick={() => void scrollToElementById('project-AICommercialTVCsGoogleFlow', 24)}
              >
                {platformShowcaseData.tvcsCta}
              </button>
            )}
            {onOpenCvProfile && platformShowcaseData.cvArchCta && (
              <button
                type="button"
                className="website-showcase-quote-btn"
                onClick={onOpenCvProfile}
              >
                {platformShowcaseData.cvArchCta}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Editorial Photography & Video Grid */}
      <div className={`projects-grid ${gridClass}`}>
        {project.pairs &&
          project.pairs.map((pair: any, index: number) => (
            <div key={`pair-${index}`} className="project-card">
              <div className="card-inner">
                <div className="media-wrapper slider-wrapper">
                  <BeforeAfterSlider
                    original={pair.original}
                    edited={pair.edited}
                    onExpand={() => onOpenLightbox(galleryItems, index)}
                  />
                </div>
                <div className="card-info">
                  <div className="card-info-left">
                    <h4 className="card-title">{t('projects.slider.retouch')}</h4>
                    <p className="card-subtitle">{localizedCategory}</p>
                  </div>
                  <div className="card-badge">{project.shortBrand || project.brand}</div>
                </div>
              </div>
            </div>
          ))}

        {project.standalone &&
          project.standalone.map((src: string, index: number) => {
            let easterEggVideo: string | undefined;
            let easterEggPoster: string | undefined;
            if (src.includes('Set0229.jpg')) {
              easterEggVideo = encodeMediaPath('/Media/Proof of work/IMG_4950_web.mp4');
              easterEggPoster = '/Media/posters/IMG_4950_web.jpg';
            } else if (src.includes('Set0280.jpg')) {
              easterEggVideo = encodeMediaPath('/Media/Proof of work/IMG_4955_web.mp4');
              easterEggPoster = '/Media/posters/IMG_4955_web.jpg';
            }
            const isEasterEggTarget = easterEggVideo !== undefined;
            const galleryIndex = pairCount + index;
            const isLandscapeCenterpiece = Boolean(
              project.landscapeShowcase &&
                project.standalone.length % 2 === 1 &&
                index === project.standalone.length - 1
            );
            const isWebsiteHeroCenterpiece = Boolean(
              isWebsiteShowcase &&
                project.standalone.length % 2 === 1 &&
                index === 0
            );

            return (
              <div
                key={`standalone-${index}`}
                className={`project-card ${isEasterEggTarget ? 'easter-egg-desktop' : ''} ${project.featuredLandscapeFirst && index === 0 ? 'featured-landscape-card' : ''} ${isLandscapeCenterpiece ? 'landscape-centerpiece-card' : ''} ${isWebsiteHeroCenterpiece ? 'website-showcase-hero-card' : ''}`.trim()}
                onMouseEnter={(e) => {
                  if (!isEasterEggTarget) return;
                  const vid = e.currentTarget.querySelector(
                    'video.hover-video'
                  ) as HTMLVideoElement | null;
                  if (vid && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                    vid.play().catch(() => {});
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isEasterEggTarget) return;
                  const vid = e.currentTarget.querySelector(
                    'video.hover-video'
                  ) as HTMLVideoElement | null;
                  vid?.pause();
                }}
              >
                <div className="card-inner">
                  <button
                    type="button"
                    className={`media-wrapper project-media-trigger ${isContainItem() ? 'contain-media' : ''}`}
                    onClick={() => onOpenLightbox(galleryItems, galleryIndex)}
                    aria-label={`${getLocalizedCardTitle(src)} — ${t('projects.slider.expand')}`}
                  >
                    {renderMedia(src, index)}
                    <span className="card-zoom-hint" aria-hidden="true">
                      ⤢
                    </span>
                    {isEasterEggTarget && easterEggVideo && (
                      <>
                        <span className="play-icon-overlay" aria-hidden="true">
                          ▶ {t('projects.cardTitles.behindScenesTag')}
                        </span>
                        <div className="easter-egg-video-container">
                          <video
                            src={easterEggVideo}
                            poster={easterEggPoster}
                            width={540}
                            height={960}
                            preload="none"
                            loop
                            muted
                            playsInline
                            className="hover-video"
                          />
                        </div>
                      </>
                    )}
                  </button>
                  <div className="card-info">
                    <div className="card-info-left">
                      <h4 className="card-title">{getLocalizedCardTitle(src)}</h4>
                      <p className="card-subtitle">{localizedCategory}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

        {/* Mobile Injected BTS Videos */}
        {project.standalone &&
          project.standalone.map((src: string, index: number) => {
            let easterEggVideo: string | undefined;
            let easterEggPoster: string | undefined;
            if (src.includes('Set0229.jpg')) {
              easterEggVideo = encodeMediaPath('/Media/Proof of work/IMG_4950_web.mp4');
              easterEggPoster = '/Media/posters/IMG_4950_web.jpg';
            } else if (src.includes('Set0280.jpg')) {
              easterEggVideo = encodeMediaPath('/Media/Proof of work/IMG_4955_web.mp4');
              easterEggPoster = '/Media/posters/IMG_4955_web.jpg';
            }
            if (!easterEggVideo) return null;

            return (
              <div key={`mobile-inject-${index}`} className="project-card easter-egg-mobile-only">
                <div className="card-inner">
                  <button
                    type="button"
                    className="media-wrapper project-media-trigger"
                    onClick={() =>
                      onOpenLightbox(
                        [
                          {
                            kind: 'video',
                            src: easterEggVideo!,
                            title: t('projects.cardTitles.bts'),
                            subtitle: t('projects.cardTitles.btsSub'),
                            brand: project.brand
                          }
                        ],
                        0
                      )
                    }
                    aria-label={t('projects.cardTitles.bts')}
                  >
                    <ViewportVideo
                      src={easterEggVideo}
                      poster={easterEggPoster}
                      className="project-video"
                    />
                  </button>
                  <div className="card-info">
                    <div className="card-info-left">
                      <h4 className="card-title">{t('projects.cardTitles.bts')}</h4>
                      <p className="card-subtitle">{t('projects.cardTitles.btsSub')}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
      </div>

      {/* Mini Case-Study Brief below flagship boards for DMG Brand System so visual identity leads the first screen */}
      {caseBrief && isBrandShowcase && (
        <dl className="case-brief-grid" aria-label="Case study summary" style={{ marginTop: '1.5rem' }}>
          <div className="case-brief-cell">
            <dt className="case-brief-label">{briefLabels.challenge}</dt>
            <dd className="case-brief-text">{caseBrief.challenge}</dd>
          </div>
          <div className="case-brief-cell">
            <dt className="case-brief-label">{briefLabels.workflow}</dt>
            <dd className="case-brief-text">{caseBrief.workflow}</dd>
          </div>
          <div className="case-brief-cell">
            <dt className="case-brief-label">{briefLabels.deliverables}</dt>
            <dd className="case-brief-text">{caseBrief.deliverables}</dd>
          </div>
          <div className="case-brief-cell case-brief-outcome">
            <dt className="case-brief-label">{briefLabels.outcome}</dt>
            <dd className="case-brief-text">{caseBrief.outcome}</dd>
          </div>
        </dl>
      )}

      {/* Fashion 360° Row 2: Equal-Height 9:16 Reel + 16:9 Hero Campaign Films */}
      {project.motionPair && project.motionPair.length > 0 && (
        <div className="fashion-360-motion-grid">
          {project.motionPair.map((src: string, idx: number) => {
            const galleryIndex = pairCount + standaloneCount + idx;
            const isReel = src.includes('9x16');
            const rawPoster = getPosterPath(src);
            return (
              <div
                key={`motion-${idx}`}
                className={`project-card ${isReel ? 'fashion-360-reel-card' : 'fashion-360-hero-video-card'}`}
              >
                <div className="card-inner">
                  <button
                    type="button"
                    className="media-wrapper project-media-trigger"
                    onClick={() => onOpenLightbox(galleryItems, galleryIndex)}
                    aria-label={`${getLocalizedCardTitle(src)} — ${t('projects.slider.expand')}`}
                  >
                    <ViewportVideo
                      src={encodeMediaPath(src)}
                      poster={rawPoster ? encodeMediaPath(rawPoster) : undefined}
                      width={isReel ? 1080 : 1920}
                      height={isReel ? 1920 : 1080}
                      className="project-video"
                    />
                    <span className="card-zoom-hint" aria-hidden="true">
                      ⤢
                    </span>
                  </button>
                  <div className="card-info">
                    <div className="card-info-left">
                      <h4 className="card-title">{getLocalizedCardTitle(src)}</h4>
                      <p className="card-subtitle">{localizedCategory}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Fashion 360° Row 3: 5-Format Omnichannel Spec Sheet & 4-Step Workflow Boards */}
      {project.systemBoards && project.systemBoards.length > 0 && (
        <div className="projects-grid landscape-showcase-grid fashion-360-boards-grid">
          {project.systemBoards.map((src: string, idx: number) => {
            const galleryIndex = pairCount + standaloneCount + motionPairCount + idx;
            return (
              <div key={`board-${idx}`} className="project-card">
                <div className="card-inner">
                  <button
                    type="button"
                    className="media-wrapper project-media-trigger contain-media"
                    onClick={() => onOpenLightbox(galleryItems, galleryIndex)}
                    aria-label={`${getLocalizedCardTitle(src)} — ${t('projects.slider.expand')}`}
                  >
                    <img
                      src={encodeMediaPath(src)}
                      alt={getLocalizedCardTitle(src)}
                      loading="lazy"
                      decoding="async"
                      width={1920}
                      height={1200}
                      className="project-img"
                    />
                    <span className="card-zoom-hint" aria-hidden="true">
                      ⤢
                    </span>
                  </button>
                  <div className="card-info">
                    <div className="card-info-left">
                      <h4 className="card-title">{getLocalizedCardTitle(src)}</h4>
                      <p className="card-subtitle">{localizedCategory}</p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}

const FEATURED_CULINARY_IDS = new Set([
  'AICommercialTVCsGoogleFlow',
  'CaseStudyShushuGastronomy',
  'DigitalMenu4KAndCommercialAds',
  'CaseStudyLimeGriffintown'
]);

export default function ProjectGrids({
  onOpenCvProfile,
  onOpenQuote
}: {
  onOpenCvProfile?: () => void;
  onOpenQuote?: (targetId?: string, offset?: number) => void;
}) {
  const { t, translations } = useLanguage();
  const tabs = ['Luxury', 'Web', 'Culinary', 'Print'];
  const [activeTab, setActiveTab] = useState('Luxury');
  const [showAllCulinary, setShowAllCulinary] = useState(false);
  const sectionRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  const lightboxRef = useRef<HTMLDialogElement>(null);
  const lightboxTitleId = useId();
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number;
    showingBts: boolean;
  } | null>(null);

  useEffect(() => {
    const sectionIds = ['Luxury', 'Web', 'Culinary', 'Print', 'Services'];
    const handleScrollActive = () => {
      const probeY = 190;
      let current = sectionIds[0];
      for (const id of sectionIds) {
        const el = document.getElementById(`section-${id}`);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= probeY) {
          current = id;
        }
      }
      setActiveTab((prev) => (prev !== current ? current : prev));
    };

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        handleScrollActive();
      });
    };

    handleScrollActive();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const handleClick = (event: MouseEvent) => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) dialog.close();
    };

    dialog.addEventListener('click', handleClick);
    return () => dialog.removeEventListener('click', handleClick);
  }, []);

  const isLightboxOpen = lightboxState !== null;

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length, showingBts: false }
            : null
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxState((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
                showingBts: false
              }
            : null
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isLightboxOpen]);

  const openLightbox = (items: GalleryItem[], startIndex: number) => {
    setLightboxState({ items, index: startIndex, showingBts: false });
    lightboxRef.current?.showModal();
  };

  const scrollToSection = (tab: string) => {
    setActiveTab(tab);
    if (tab === 'Pricing & Services' && onOpenQuote) {
      onOpenQuote('section-Pricing & Services', 20);
      return;
    }
    const el = sectionRefs.current[tab] || document.getElementById(`section-${tab}`);
    void scrollToElement(el, 20);
  };

  const chaptersCopy = ((translations as any)?.projects?.chapters || {}) as Record<
    string,
    { index: string; title: string; subtitle: string }
  >;
  const activeLightboxItem = lightboxState ? lightboxState.items[lightboxState.index] : null;

  let projectCounter = 0;

  return (
    <section className="projects-masterpiece-wrap surface-grid-dark no-print">
      <div className="container">
        {/* Sticky Physical Rounded Folder-Tab Navigation */}
        <div id="portfolio-nav-dock" className="sticky-nav-shell">
          <nav className="folder-tab-bar" aria-label="Portfolio chapters">
            {tabs.map((menuTab) => (
              <button
                key={menuTab}
                type="button"
                className={`folder-tab-btn ${activeTab === menuTab ? 'active' : ''}`}
                aria-current={activeTab === menuTab ? 'true' : undefined}
                onClick={() => scrollToSection(menuTab)}
              >
                {t(`projects.tabs.${menuTab}`)}
              </button>
            ))}
            {onOpenQuote && (
              <>
                <span className="folder-tab-divider" aria-hidden="true" />
                <button
                  type="button"
                  className="folder-tab-btn quote-tab"
                  onClick={() => scrollToSection('Services')}
                >
                  05 {t('projects.tabs.Pricing & Services')}
                </button>
              </>
            )}
          </nav>
        </div>

        {/* Chapters & Case Studies */}
        <div className="projects-container">
          {tabs.map((tab) => {
            const allTabProjects = projectsData.filter((p) => p.category === tab);
            if (allTabProjects.length === 0) return null;
            const chapter = chaptersCopy[tab];
            const isCulinaryChapter = tab === 'Culinary';
            const visibleTabProjects =
              isCulinaryChapter && !showAllCulinary
                ? allTabProjects.filter((p) => FEATURED_CULINARY_IDS.has(p.id))
                : allTabProjects;
            const hasHiddenCulinary =
              isCulinaryChapter && allTabProjects.length > visibleTabProjects.length;

            return (
              <div
                key={tab}
                id={`section-${tab}`}
                ref={(el) => {
                  sectionRefs.current[tab] = el;
                }}
                className="category-section"
              >
                {chapter && (
                  <header className="folder-chapter-divider">
                    <div className="folder-chapter-tab">
                      <span className="folder-tab-index">{chapter.index}</span>
                      <span>{t(`projects.tabs.${tab}`).replace(/^\d+\s+/, '')}</span>
                    </div>
                    <div className="folder-chapter-body">
                      <div>
                        <h2 className="editorial-chapter-title">{chapter.title}</h2>
                        <p className="editorial-chapter-subtitle">{chapter.subtitle}</p>
                      </div>
                    </div>
                  </header>
                )}

                {visibleTabProjects.map((project: any) => {
                  projectCounter += 1;
                  const caseNum = String(projectCounter).padStart(2, '0');
                  return (
                    <ProjectGroup
                      key={project.id}
                      project={project}
                      caseNumber={caseNum}
                      onOpenLightbox={openLightbox}
                      onOpenCvProfile={onOpenCvProfile}
                      onOpenQuote={onOpenQuote}
                    />
                  );
                })}

                {(hasHiddenCulinary || (isCulinaryChapter && showAllCulinary)) && (
                  <div className="culinary-expand-wrap">
                    <button
                      type="button"
                      className="studio-btn-ghost"
                      aria-expanded={showAllCulinary}
                      onClick={() => setShowAllCulinary((prev) => !prev)}
                    >
                      {showAllCulinary
                        ? t('projects.collapseCulinary')
                        : t('projects.expandCulinary')}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Dialog */}
      <dialog
        ref={lightboxRef}
        {...({ closedby: 'any' } as any)}
        onClose={() => setLightboxState(null)}
        aria-labelledby={lightboxTitleId}
        className="quote-native-dialog portfolio-lightbox-dialog"
      >
        {activeLightboxItem && (
          <div className="dialog-inner-box">
            <div className="dialog-top-bar">
              <div>
                <h3 id={lightboxTitleId}>{activeLightboxItem.title}</h3>
                <span className="lightbox-meta-sub">
                  {activeLightboxItem.subtitle} • {activeLightboxItem.brand} (
                  {lightboxState!.index + 1}/{lightboxState!.items.length})
                </span>
              </div>
              <div className="lightbox-header-actions">
                {activeLightboxItem.btsVideo && (
                  <button
                    type="button"
                    className="lightbox-nav-btn"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev ? { ...prev, showingBts: !prev.showingBts } : null
                      )
                    }
                  >
                    {lightboxState!.showingBts
                      ? t('projects.lightbox.viewPhoto')
                      : t('projects.lightbox.viewBts')}
                  </button>
                )}
                {lightboxState!.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lightbox-nav-btn"
                      onClick={() =>
                        setLightboxState((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.items.length) % prev.items.length,
                                showingBts: false
                              }
                            : null
                        )
                      }
                    >
                      {t('projects.lightbox.prev')}
                    </button>
                    <button
                      type="button"
                      className="lightbox-nav-btn"
                      onClick={() =>
                        setLightboxState((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index + 1) % prev.items.length,
                                showingBts: false
                              }
                            : null
                        )
                      }
                    >
                      {t('projects.lightbox.next')}
                    </button>
                  </>
                )}
                <form method="dialog">
                  <button type="submit" className="dialog-close-btn">
                    ✕ {t('projects.lightbox.close')}
                  </button>
                </form>
              </div>
            </div>

            <div className="dialog-media-stage portfolio-lightbox-stage">
              {lightboxState!.showingBts && activeLightboxItem.btsVideo ? (
                <video
                  key={activeLightboxItem.btsVideo}
                  src={activeLightboxItem.btsVideo}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="dialog-full-video"
                />
              ) : activeLightboxItem.kind === 'pair' &&
                activeLightboxItem.original &&
                activeLightboxItem.edited ? (
                <div className="lightbox-slider-shell">
                  <div className="lightbox-slider-box">
                    <BeforeAfterSlider
                      original={activeLightboxItem.original}
                      edited={activeLightboxItem.edited}
                      priorityLoad={true}
                    />
                  </div>
                  {activeLightboxItem.impactBadge && (
                    <p className="lightbox-impact-caption">
                      <span className="slider-impact-dot" aria-hidden="true" />
                      <span>{activeLightboxItem.impactBadge}</span>
                    </p>
                  )}
                </div>
              ) : activeLightboxItem.kind === 'video' ? (
                <video
                  key={activeLightboxItem.src}
                  src={activeLightboxItem.src}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="dialog-full-video"
                />
              ) : (
                <img
                  src={activeLightboxItem.src}
                  alt={activeLightboxItem.title}
                  className="dialog-full-img"
                />
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
