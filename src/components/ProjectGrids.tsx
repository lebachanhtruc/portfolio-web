import { useState, useEffect, useRef, useId } from 'react';
import projectsData from '../data/projects.json';
import BeforeAfterSlider from './BeforeAfterSlider';
import ViewportVideo from './ViewportVideo';
import { useLanguage } from '../contexts/LanguageContext';
import { encodeMediaPath } from '../utils/media';
import { scrollToElementById } from '../utils/scroll';
import type { WorkTabId } from './HeroSection';

export interface GalleryItem {
  kind: 'pair' | 'image' | 'video';
  src: string;
  original?: string;
  edited?: string;
  beforeLabel?: string;
  afterLabel?: string;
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
  previewLimit?: number;
}

const FEATURED_PROJECT_IDS = [
  'AtelierDuNordFashion360',
  'DMGAerospaceRebrand2026',
  'CaseStudyLXRStudio',
  'WebsiteDesignPatisserieDzung',
  'AICommercialTVCsGoogleFlow',
  'CommercialPrintPrePressArchive'
];

const CASE_STUDY_META: Record<string, CaseMeta> = {
  AtelierDuNordFashion360: {
    pill: 'FASHION 360° SPEC',
    tools: ['Ai', 'Ps', 'Veo', 'CMYK'],
    swatches: ['#111110', '#3B3128', '#C9A46A', '#F2EFE9'],
    previewLimit: 4
  },
  CaseStudyLXRStudio: {
    pill: 'LUXURY STUDIO',
    tools: ['Lr', 'Ps', 'Studio', 'QC'],
    swatches: ['#111110', '#C4281C', '#D8B56C', '#F2EFE9'],
    previewLimit: 4
  },
  CaseStudyLXRLuxury: {
    pill: 'EDITORIAL CAMPAIGN',
    tools: ['Ps', 'Lr', 'Pr', 'MJ'],
    swatches: ['#191817', '#A46A3C', '#E6DEC8', '#EBB03E'],
    previewLimit: 4
  },
  AICommercialTVCsGoogleFlow: {
    pill: 'AI COMMERCIAL TVC',
    tools: ['Veo', 'Flow', 'Ps', 'Pr'],
    swatches: ['#1A120E', '#EBB03E', '#F3C969', '#F4F1EA'],
    previewLimit: 4
  },
  CaseStudyShushuGastronomy: {
    pill: 'CULINARY & AI',
    tools: ['Lr', 'Ps', 'MJ', 'Studio'],
    swatches: ['#181615', '#D64F2A', '#E2B46E', '#F4EFE6'],
    previewLimit: 4
  },
  CaseStudyLimeGriffintown: {
    pill: 'F&B BRAND VISUALS',
    tools: ['Lr', 'Ps', 'MJ', 'Uber'],
    swatches: ['#1A241E', '#96B852', '#D96432', '#F3EDE2'],
    previewLimit: 4
  },
  CaseStudySeasonalFineDining: {
    pill: 'SEASONAL CAMPAIGNS',
    tools: ['Lr', 'Ps', 'MJ'],
    swatches: ['#1C1416', '#9E2A2B', '#DFB775', '#F6F1E9'],
    previewLimit: 4
  },
  DigitalMenu4KAndCommercialAds: {
    pill: '4K MOTION & REELS',
    tools: ['Pr', 'Ps', '4K', '9:16'],
    swatches: ['#111110', '#EBB03E', '#F2C14E', '#F2EFE9'],
    previewLimit: 3
  },
  Project9AigeneratedVideoforpublicScreenTV: {
    pill: 'STOREFRONT TV LOOP',
    tools: ['Pr', 'Veo', '55"', 'TV'],
    swatches: ['#161615', '#D9921F', '#D9A14A', '#F4F1EA'],
    previewLimit: 3
  },
  DMGAerospaceRebrand2026: {
    pill: 'BRAND IDENTITY & EDITORIAL',
    tools: ['Ai', 'Id', 'Fg', 'CMYK'],
    swatches: ['#0E1116', '#C83219', '#1D4ED8', '#F4F5F7'],
    previewLimit: 2
  },
  WebsiteDesignPatisserieDzung: {
    pill: 'BRAND SYSTEM & WEB 0→1',
    tools: ['Ai', 'Id', 'Fg', 'GA4'],
    swatches: ['#143D2B', '#FCF8F0', '#E8A838', '#B93524'],
    previewLimit: 2
  },
  TYMScreenRetailSignage: {
    pill: 'RETAIL TV SIGNAGE',
    tools: ['Gemini', 'TV 9:16', 'QR', 'QA'],
    swatches: ['#111110', '#EBB03E', '#38BDF8', '#F2EFE9'],
    previewLimit: 2
  },
  CommercialPrintPrePressArchive: {
    pill: 'PRE-PRESS & PANTONE',
    tools: ['Ai', 'Id', 'CMYK', '101 C'],
    swatches: ['#1A1A19', '#F7EA48', '#D9921F', '#F2EFE9'],
    previewLimit: 2
  },
  MenuDesignAndStorefrontBranding: {
    pill: 'PRINT & VINYL',
    tools: ['Ai', 'Id', 'Ps', 'CMYK'],
    swatches: ['#181817', '#D9921F', '#E9DFCF', '#3B3732'],
    previewLimit: 2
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
  if (filename.startsWith('atelier-du-nord-campaign-26s-9x16')) return '/Media/atelier-du-nord/atelier-du-nord-26s-9x16-poster.jpg';
  if (filename.startsWith('atelier-du-nord-campaign-26s-16x9')) return '/Media/atelier-du-nord/atelier-du-nord-26s-16x9-poster.jpg';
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
  onOpenQuote,
  onSwitchTabAndScroll
}: {
  project: any;
  caseNumber: string;
  onOpenLightbox: (items: GalleryItem[], startIndex: number) => void;
  onOpenCvProfile?: () => void;
  onOpenQuote?: (targetId?: string, offset?: number) => void;
  onSwitchTabAndScroll?: (tab: WorkTabId, targetId: string) => void;
}) {
  const { t, translations, language } = useLanguage();
  const [showAllMedia, setShowAllMedia] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);
  const notesPanelId = useId();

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
  const showcaseData = isWebsiteShowcase ? (translations as any)?.projects?.websiteShowcase : null;
  const platformShowcaseData = isPlatformShowcase ? (translations as any)?.projects?.tymScreenShowcase : null;
  const brandShowcaseData = isBrandShowcase ? (translations as any)?.projects?.dmgShowcase : null;
  const fashion360Data = isFashion360Showcase ? (translations as any)?.projects?.fashion360Showcase : null;
  const caseBrief = (translations as any)?.projects?.caseBriefs?.[project.id] as
    | { challenge: string; workflow: string; deliverables: string; outcome: string }
    | undefined;
  const briefLabels = ((translations as any)?.projects?.briefLabels || {
    challenge: '01 / BRIEF',
    workflow: '02 / ROLE & WORKFLOW',
    deliverables: '03 / DELIVERABLES',
    outcome: '04 / OUTCOME'
  }) as { challenge: string; workflow: string; deliverables: string; outcome: string };

  const uiCopy = ((translations as any)?.projects?.ui || {}) as {
    caseNotesOpen?: string;
    caseNotesClose?: string;
    showMorePrefix?: string;
    showMoreSuffix?: string;
    showLess?: string;
    toolsLabel?: string;
  };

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

  const oneLineSummary =
    (translations as any)?.projects?.oneLiners?.[project.id] ||
    groupImpactBadge ||
    caseBrief?.outcome ||
    '';

  const meta: CaseMeta = CASE_STUDY_META[project.id] || {
    pill: project.category.toUpperCase(),
    tools: ['Ps', 'Ai'],
    swatches: ['#111110', '#EBB03E', '#F2EFE9'],
    previewLimit: 4
  };

  const sliderPairLabels = (translations as any)?.projects?.sliderPairs?.[project.id] as
    | { before?: string; after?: string }
    | undefined;
  const craftProvenance = (translations as any)?.projects?.provenance?.[project.id] as string | undefined;
  const customExpandLabel = (translations as any)?.projects?.expandLabels?.[project.id] as string | undefined;

  // Build complete Lightbox gallery (always includes ALL frames regardless of collapsed preview!)
  const galleryItems: GalleryItem[] = [
    ...(project.pairs || []).map((pair: any) => ({
      kind: 'pair' as const,
      src: encodeMediaPath(pair.edited),
      original: pair.original,
      edited: pair.edited,
      beforeLabel: sliderPairLabels?.before,
      afterLabel: sliderPairLabels?.after,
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

  const allPairs: any[] = project.pairs || [];
  const allStandalone: string[] = project.standalone || [];
  const motionPair: string[] = project.motionPair || [];
  const systemBoards: string[] = project.systemBoards || [];

  const previewLimit = meta.previewLimit ?? 4;
  // Special curated preview split for Shushu (2 pairs + 2 standalone = 4 balanced items)
  const visiblePairs =
    !showAllMedia && project.id === 'CaseStudyShushuGastronomy'
      ? allPairs.slice(0, 2)
      : !showAllMedia
        ? allPairs.slice(0, previewLimit)
        : allPairs;

  const remainingSlots = Math.max(0, previewLimit - visiblePairs.length);
  const visibleStandalone = !showAllMedia ? allStandalone.slice(0, remainingSlots) : allStandalone;
  const visibleMotionPair = showAllMedia ? motionPair : [];
  const visibleSystemBoards = showAllMedia ? systemBoards : [];

  const totalAssets = allPairs.length + allStandalone.length + motionPair.length + systemBoards.length;
  const shownAssets =
    visiblePairs.length +
    visibleStandalone.length +
    visibleMotionPair.length +
    visibleSystemBoards.length;
  const hiddenCount = Math.max(0, totalAssets - shownAssets);

  const visibleRowCount = visiblePairs.length + visibleStandalone.length;
  let gridClass = 'grid-4-col';
  if (isWebsiteShowcase) {
    gridClass = 'website-showcase-grid';
  } else if (project.featuredLandscapeFirst) {
    gridClass = 'featured-landscape-grid';
  } else if (project.landscapeShowcase) {
    gridClass = 'landscape-showcase-grid';
  } else if (project.portraitShowcase) {
    gridClass = 'grid-4-col portrait-showcase-grid';
  } else if (visibleRowCount === 3) {
    gridClass = 'grid-3-col';
  } else if (visibleRowCount === 2) {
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

  const formattedTools = meta.tools
    .map((tool) => (language === 'fr' && tool === 'CMYK' ? 'CMJN' : tool))
    .join(' · ');

  const studyTag = fashion360Data?.studyBadge || brandShowcaseData?.studyBadge;
  const localizedPill =
    (translations as any)?.projects?.pills?.[project.id] ||
    brandShowcaseData?.pill ||
    meta.pill;

  return (
    <article id={`project-${project.id}`} className="project-group">
      {/* Layer 1: Quiet Flush-Left Header (Visual Lead hits viewport in <= 130px!) */}
      <div className="case-header-minimal">
        <div className="case-kicker-line">
          <span className="case-kicker-cat">
            {caseNumber} · {localizedPill}
          </span>
          <span className="case-kicker-meta">
            {project.brand}
            {craftProvenance ? ` · ${craftProvenance}` : ''}
            {studyTag ? ` · ${studyTag}` : ''}
          </span>
        </div>
        <h3 className="project-group-title">{t(`projects.titles.${project.title}`)}</h3>
        {oneLineSummary && <p className="case-outcome-line">{oneLineSummary}</p>}
      </div>

      {/* Layer 2: Curated Lead Visual Stage */}
      <div className={`projects-grid ${gridClass}`}>
        {visiblePairs.map((pair: any, index: number) => (
          <div key={`pair-${index}`} className="project-card slider-card">
            <div className="card-inner">
              <div className="media-wrapper slider-wrapper">
                <BeforeAfterSlider
                  original={pair.original}
                  edited={pair.edited}
                  beforeLabel={sliderPairLabels?.before}
                  afterLabel={sliderPairLabels?.after}
                  onExpand={() => onOpenLightbox(galleryItems, index)}
                />
              </div>
              <div className="card-info">
                <h4 className="card-title">{t('projects.slider.retouch')}</h4>
              </div>
            </div>
          </div>
        ))}

        {visibleStandalone.map((src: string, index: number) => {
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
          const galleryIndex = allPairs.length + index;

          return (
            <div
              key={`standalone-${index}`}
              className={`project-card ${isEasterEggTarget ? 'easter-egg-desktop' : ''} ${project.featuredLandscapeFirst && index === 0 ? 'featured-landscape-card' : ''}`.trim()}
              onMouseEnter={(e) => {
                if (!isEasterEggTarget) return;
                const vid = e.currentTarget.querySelector('video.hover-video') as HTMLVideoElement | null;
                if (vid && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                  vid.play().catch(() => {});
                }
              }}
              onMouseLeave={(e) => {
                if (!isEasterEggTarget) return;
                const vid = e.currentTarget.querySelector('video.hover-video') as HTMLVideoElement | null;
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
                  <h4 className="card-title">{getLocalizedCardTitle(src)}</h4>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Expanded Motion Pair (Fashion 360° 9:16 + 16:9 Films) */}
      {visibleMotionPair.length > 0 && (
        <div className="fashion-360-motion-grid">
          {visibleMotionPair.map((src: string, idx: number) => {
            const galleryIndex = allPairs.length + allStandalone.length + idx;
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
                    <h4 className="card-title">{getLocalizedCardTitle(src)}</h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Expanded System Boards (Fashion 360° Spec Sheets) */}
      {visibleSystemBoards.length > 0 && (
        <div className="projects-grid landscape-showcase-grid fashion-360-boards-grid">
          {visibleSystemBoards.map((src: string, idx: number) => {
            const galleryIndex = allPairs.length + allStandalone.length + motionPair.length + idx;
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
                    <h4 className="card-title">{getLocalizedCardTitle(src)}</h4>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Layer 3: Quiet Action & Opt-In Disclosure Bar */}
      <div className="case-footer-bar">
        <div className="case-footer-actions">
          {(hiddenCount > 0 || showAllMedia) && totalAssets > previewLimit && (
            <button
              type="button"
              className="case-expand-media-btn"
              aria-expanded={showAllMedia}
              onClick={() => setShowAllMedia((prev) => !prev)}
            >
              {showAllMedia
                ? uiCopy.showLess || 'Show fewer −'
                : customExpandLabel || `${uiCopy.showMorePrefix || '+ Show'} ${hiddenCount} ${uiCopy.showMoreSuffix || 'more'}`}
            </button>
          )}

          {/* At most 1 primary CTA + clean editorial text links */}
          {fashion360Data && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-primary-link"
            >
              {fashion360Data.pdfCta}
            </a>
          )}
          {fashion360Data && project.tokensUrl && fashion360Data.tokensCta && (
            <a
              href={project.tokensUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-secondary-link"
            >
              {fashion360Data.tokensCta}
            </a>
          )}

          {brandShowcaseData && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-primary-link"
            >
              {brandShowcaseData.pdfCta}
            </a>
          )}
          {brandShowcaseData && project.figmaUrl && brandShowcaseData.figmaCta && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-secondary-link"
            >
              {brandShowcaseData.figmaCta}
            </a>
          )}
          {brandShowcaseData && project.sourceUrl && brandShowcaseData.sourceCta && (
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-secondary-link"
            >
              {brandShowcaseData.sourceCta}
            </a>
          )}

          {showcaseData && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-primary-link"
            >
              {showcaseData.liveCta}
            </a>
          )}
          {showcaseData && project.figmaUrl && showcaseData.figmaCta && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-secondary-link"
            >
              {showcaseData.figmaCta}
            </a>
          )}
          {showcaseData && showcaseData.mapsCta && (
            <a
              href="https://www.google.com/maps/place/Patisserie+Dzung/@45.4714654,-73.4587648,17z/data=!3m1!4b1!4m6!3m5!1s0x4cc9054ca9b665f5:0x451da51af4413046!8m2!3d45.4714654!4d-73.4587648!16s%2Fg%2F11zx0_530d"
              target="_blank"
              rel="noopener noreferrer"
              className="case-secondary-link"
            >
              {showcaseData.mapsCta}
            </a>
          )}
          {showcaseData && onOpenQuote && (
            <button
              type="button"
              className="case-secondary-link"
              onClick={() => onOpenQuote('quote-website-card', 32)}
            >
              {showcaseData.quoteCta}
            </button>
          )}

          {platformShowcaseData && project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-primary-link"
            >
              {platformShowcaseData.liveCta}
            </a>
          )}
          {platformShowcaseData && project.repoUrl && platformShowcaseData.repoCta && (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="case-secondary-link"
            >
              {platformShowcaseData.repoCta}
            </a>
          )}
          {platformShowcaseData && platformShowcaseData.tvcsCta && (
            <button
              type="button"
              className="case-secondary-link"
              onClick={() =>
                onSwitchTabAndScroll
                  ? onSwitchTabAndScroll('Culinary', 'project-AICommercialTVCsGoogleFlow')
                  : void scrollToElementById('project-AICommercialTVCsGoogleFlow', 120)
              }
            >
              {platformShowcaseData.tvcsCta}
            </button>
          )}
          {platformShowcaseData && onOpenCvProfile && platformShowcaseData.cvArchCta && (
            <button
              type="button"
              className="case-secondary-link"
              onClick={onOpenCvProfile}
            >
              {platformShowcaseData.cvArchCta}
            </button>
          )}
        </div>

        {/* Opt-in Case Notes & Specs Accordion (Holds Full 4-Col Brief + Tools + Swatches) */}
        <button
          type="button"
          className="case-notes-toggle"
          aria-expanded={notesOpen}
          aria-controls={notesPanelId}
          onClick={() => setNotesOpen((prev) => !prev)}
        >
          <span>
            {notesOpen
              ? uiCopy.caseNotesClose || 'Hide notes & specs ▴'
              : uiCopy.caseNotesOpen || 'Case notes & specs ▾'}
          </span>
        </button>
      </div>

      {notesOpen && (
        <div id={notesPanelId} className="case-notes-panel">
          {caseBrief && (
            <dl className="case-brief-grid" aria-label={t('a11y.caseSummary')}>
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

          <div className="case-notes-meta">
            <span className="case-notes-tools">
              {uiCopy.toolsLabel || 'Stack & Craft'}: {formattedTools}
            </span>
            <div className="case-swatches-row" aria-label={t('a11y.colorPalette')}>
              {meta.swatches.map((hex, i) => (
                <span key={i} className="case-swatch-item">
                  <span
                    className="case-swatch-chip"
                    style={{ backgroundColor: hex }}
                    aria-hidden="true"
                  />
                  <span className="case-swatch-hex">{hex}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}

export default function ProjectGrids({
  activeTab,
  onTabChange,
  onOpenCvProfile,
  onOpenQuote
}: {
  activeTab: WorkTabId;
  onTabChange: (tab: WorkTabId) => void;
  onOpenCvProfile?: () => void;
  onOpenQuote?: (targetId?: string, offset?: number) => void;
}) {
  const { t, translations } = useLanguage();
  const lightboxRef = useRef<HTMLDialogElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const lightboxTitleId = useId();
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [lightboxState, setLightboxState] = useState<{
    items: GalleryItem[];
    index: number;
    showingBts: boolean;
  } | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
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

  // Open <dialog> after React mounts inner content so <button autoFocus> receives focus cleanly (P1-7)
  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (isLightboxOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isLightboxOpen && dialog.open) {
      dialog.close();
    }
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setLightboxState((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.items.length, showingBts: false } : null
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
  };

  const tabList: { id: WorkTabId; count: number }[] = [
    { id: 'Featured', count: FEATURED_PROJECT_IDS.length },
    { id: 'Luxury', count: projectsData.filter((p) => p.category === 'Luxury').length },
    { id: 'Web', count: projectsData.filter((p) => p.category === 'Web').length },
    { id: 'Culinary', count: projectsData.filter((p) => p.category === 'Culinary').length },
    { id: 'Print', count: projectsData.filter((p) => p.category === 'Print').length }
  ];

  const visibleProjects =
    activeTab === 'Featured'
      ? FEATURED_PROJECT_IDS.map((id) => projectsData.find((p) => p.id === id)).filter(Boolean)
      : projectsData.filter((p) => p.category === activeTab);

  const chaptersCopy = ((translations as any)?.projects?.chapters || {}) as Record<
    string,
    { index?: string; title: string; subtitle: string }
  >;
  const activeChapter = chaptersCopy[activeTab];
  const activeLightboxItem = lightboxState ? lightboxState.items[lightboxState.index] : null;

  const handleSelectTab = (tab: WorkTabId) => {
    onTabChange(tab);
    tabRefs.current[tab]?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    const dock = document.getElementById('portfolio-work');
    if (dock && dock.getBoundingClientRect().top < 40) {
      void scrollToElementById('portfolio-work', 64);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, currentIdx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIdx = (currentIdx + 1) % tabList.length;
    } else if (e.key === 'ArrowLeft') {
      nextIdx = (currentIdx - 1 + tabList.length) % tabList.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = tabList.length - 1;
    }
    if (nextIdx === null) return;
    e.preventDefault();
    const nextTab = tabList[nextIdx].id;
    handleSelectTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  const handleSwitchTabAndScroll = (tab: WorkTabId, targetId: string) => {
    onTabChange(tab);
    window.setTimeout(() => {
      void scrollToElementById(targetId, 124);
    }, 60);
  };

  return (
    <section id="portfolio-work" className="projects-masterpiece-wrap no-print">
      {/* Sticky Single-Row Discipline Filter Bar (Valid ARIA tablist + external action sibling) */}
      <div id="portfolio-nav-dock" className="work-sticky-bar">
        <div className="container work-tabs-shell">
          <div className="work-tabs-row" role="tablist" aria-label={t('a11y.portfolioCategories')}>
            {tabList.map((tab, idx) => (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`work-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls="work-tabpanel"
                tabIndex={activeTab === tab.id ? 0 : -1}
                className={`work-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => handleSelectTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
              >
                <span>{t(`projects.tabs.${tab.id}`)}</span>
                <span className="work-tab-count tabular-nums">({tab.count})</span>
              </button>
            ))}
          </div>

          {onOpenQuote && (
            <button
              type="button"
              className="work-tab-btn quote-tab"
              onClick={() => onOpenQuote('section-Services', 64)}
            >
              {t('projects.tabs.Pricing & Services')}
            </button>
          )}
        </div>
      </div>

      {/* Filtered Projects Stream (Zero 47,000px Marathon!) */}
      <div
        id="work-tabpanel"
        role="tabpanel"
        aria-labelledby={`work-tab-${activeTab}`}
        className="container"
      >
        {activeChapter && (
          <header className="work-chapter-intro" id={`section-${activeTab}`}>
            <h2 className="editorial-chapter-title">{activeChapter.title}</h2>
            <p className="editorial-chapter-subtitle">{activeChapter.subtitle}</p>
          </header>
        )}

        <div className="projects-container">
          {visibleProjects.map((project: any, idx: number) => (
            <ProjectGroup
              key={project.id}
              project={project}
              caseNumber={String(idx + 1).padStart(2, '0')}
              onOpenLightbox={openLightbox}
              onOpenCvProfile={onOpenCvProfile}
              onOpenQuote={onOpenQuote}
              onSwitchTabAndScroll={handleSwitchTabAndScroll}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Dialog (Always browses 100% of project assets) */}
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
                  {activeLightboxItem.subtitle} · {activeLightboxItem.brand} (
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
                  <button type="submit" autoFocus className="dialog-close-btn">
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
                  autoPlay={!prefersReducedMotion}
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
                      beforeLabel={activeLightboxItem.beforeLabel}
                      afterLabel={activeLightboxItem.afterLabel}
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
                  autoPlay={!prefersReducedMotion}
                  loop
                  playsInline
                  className="dialog-full-video"
                />
              ) : (
                <div className="lightbox-image-shell">
                  <img
                    src={activeLightboxItem.src}
                    alt={activeLightboxItem.title}
                    className="dialog-full-img"
                  />
                  {activeLightboxItem.btsVideo && (
                    <button
                      type="button"
                      className="lightbox-bts-cta"
                      onClick={() =>
                        setLightboxState((prev) => (prev ? { ...prev, showingBts: true } : null))
                      }
                    >
                      {t('projects.lightbox.viewBts')}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
