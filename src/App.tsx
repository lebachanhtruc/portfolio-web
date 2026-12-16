import { useCallback, useEffect, useRef, useState } from 'react';
import './App.css';
import './quote.css';
import './styles/v3.css';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import InteractiveQuoteSection from './components/InteractiveQuoteSection';
import LanguageSwitcher from './components/LanguageSwitcher';
import { IntroSplash } from './components/v3/IntroSplash';
import { PageWipe, usePageWipeTransition } from './components/v3/PageWipe';
import { V3Header } from './components/v3/V3Header';
import { V3Hero } from './components/v3/V3Hero';
import { V3WorkIndex } from './components/v3/V3WorkIndex';
import { V3ArchivePage } from './components/v3/V3ArchivePage';
import { V3CaseStudyPage } from './components/v3/V3CaseStudyPage';
import { V3Profile } from './components/v3/V3Profile';
import { V3Footer } from './components/v3/V3Footer';
import { V3ReelDialog } from './components/v3/V3ReelDialog';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { getV3ProjectBySlug, V3_PROJECTS } from './data/v3Projects';
import {
  useMotionReadyFlag,
  useScrollReadingProgress,
  useV3Theme
} from './hooks/useMotionEngine';
import { V3_COPY } from './locales/v3Copy';
import { decodeQuoteToken, isShortQuoteId, type StoredQuotePayload } from './utils/quoteToken';
import { scrollToElementById } from './utils/scroll';

export interface RemoteQuoteState {
  status: 'idle' | 'loading' | 'ready' | 'not_found' | 'error';
  shortId: string | null;
  data?: StoredQuotePayload;
}

type V3View = 'home' | 'archive' | 'case' | 'cv' | 'services_quote';

interface ParsedRoute {
  view: V3View;
  slug: string | null;
  isServicesQuoteMode: boolean;
  isDedicatedClientQuote: boolean;
  isAdminEntry: boolean;
  isRemoteShortId: boolean;
  quoteToken: string | null;
  modeParam: string | null;
  expandQuoteDefault: boolean;
}

const INTRO_SPLASH_FRAMES: string[] = [
  '/Media/v3/preview-01-atelier.webp',
  '/Media/v3/preview-02-lxr.webp',
  '/Media/v3/preview-03-dmg.webp',
  '/Media/v3/preview-04-dzung.webp'
];

function normalizePathname(raw: string): string {
  const trimmed = raw.replace(/\/+$/, '');
  return trimmed === '' ? '/' : trimmed;
}

function parseLocationRoute(
  pathname: string,
  search: string,
  hash: string,
  remoteStatus: RemoteQuoteState['status']
): ParsedRoute {
  const params = new URLSearchParams(search);
  const quoteToken = params.get('q')?.trim() ?? null;
  const isLegacyToken = Boolean(quoteToken && decodeQuoteToken(quoteToken));
  const isRemoteShortId = Boolean(quoteToken && !isLegacyToken && isShortQuoteId(quoteToken));
  const isAdminEntry = params.get('admin') === '1';

  const isDedicatedClientQuote = Boolean(
    isLegacyToken ||
      (isRemoteShortId && remoteStatus !== 'not_found' && remoteStatus !== 'error')
  );

  const modeParam = params.get('mode')?.trim().toLowerCase() ?? null;
  const hasQuoteEstimateParams = ['smenu', 'amenu', 'decal', 'tv', 'clip', 'uclip', 'web'].some(
    (key) => params.has(key)
  );
  const decodedHash = decodeURIComponent(hash || '');

  // Commit 833c35e Pricing Lock: strictly hidden on default /, unlocked ONLY via explicit query/hash/token
  const isServicesQuoteMode = Boolean(
    isDedicatedClientQuote ||
      isAdminEntry ||
      hasQuoteEstimateParams ||
      modeParam === 'services' ||
      modeParam === 'quote' ||
      decodedHash === '#section-Pricing & Services' ||
      decodedHash === '#section-Services' ||
      hash === '#quote-website-card'
  );

  const expandQuoteDefault = Boolean(
    isDedicatedClientQuote ||
      isAdminEntry ||
      hasQuoteEstimateParams ||
      modeParam === 'quote' ||
      decodedHash === '#section-Pricing & Services' ||
      hash === '#quote-website-card'
  );

  if (isServicesQuoteMode) {
    return {
      view: 'services_quote',
      slug: null,
      isServicesQuoteMode,
      isDedicatedClientQuote,
      isAdminEntry,
      isRemoteShortId,
      quoteToken,
      modeParam,
      expandQuoteDefault
    };
  }

  if (modeParam === 'cv' || modeParam === 'builder') {
    return {
      view: 'cv',
      slug: null,
      isServicesQuoteMode: false,
      isDedicatedClientQuote: false,
      isAdminEntry: false,
      isRemoteShortId,
      quoteToken,
      modeParam,
      expandQuoteDefault: false
    };
  }

  const normalizedPath = normalizePathname(pathname);
  if (normalizedPath === '/archive') {
    return {
      view: 'archive',
      slug: null,
      isServicesQuoteMode: false,
      isDedicatedClientQuote: false,
      isAdminEntry: false,
      isRemoteShortId,
      quoteToken,
      modeParam,
      expandQuoteDefault: false
    };
  }

  if (normalizedPath.startsWith('/work/')) {
    const rawSlug = decodeURIComponent(normalizedPath.slice('/work/'.length));
    const matched = getV3ProjectBySlug(rawSlug);
    return {
      view: matched ? 'case' : 'archive',
      slug: matched ? matched.slug : null,
      isServicesQuoteMode: false,
      isDedicatedClientQuote: false,
      isAdminEntry: false,
      isRemoteShortId,
      quoteToken,
      modeParam,
      expandQuoteDefault: false
    };
  }

  return {
    view: 'home',
    slug: null,
    isServicesQuoteMode: false,
    isDedicatedClientQuote: false,
    isAdminEntry: false,
    isRemoteShortId,
    quoteToken,
    modeParam,
    expandQuoteDefault: false
  };
}

function readLocationSnapshot() {
  if (typeof window === 'undefined') {
    return { pathname: '/', search: '', hash: '' };
  }
  return {
    pathname: window.location.pathname,
    search: window.location.search,
    hash: window.location.hash
  };
}

function V3ReadingProgress() {
  const progressBarRef = useRef<HTMLDivElement>(null);
  useScrollReadingProgress(progressBarRef);
  return <div ref={progressBarRef} className="v3-progress-bar" aria-hidden="true" />;
}

function AppShell() {
  useMotionReadyFlag();
  const { language } = useLanguage();
  const copy = V3_COPY[language];
  const { theme, toggleTheme } = useV3Theme();
  const { wipePhase, runWithWipe } = usePageWipeTransition();

  const [locationSnap, setLocationSnap] = useState(readLocationSnapshot);
  const [backOrigin, setBackOrigin] = useState<'work' | 'archive'>('work');
  const [activeHomeSection, setActiveHomeSection] = useState<'work' | 'profile'>('work');
  const [isReelOpen, setIsReelOpen] = useState(false);

  const initialParams = new URLSearchParams(locationSnap.search);
  const initialQuoteToken = initialParams.get('q')?.trim() ?? null;
  const initialIsLegacyToken = Boolean(initialQuoteToken && decodeQuoteToken(initialQuoteToken));
  const initialIsRemoteShortId = Boolean(
    initialQuoteToken && !initialIsLegacyToken && isShortQuoteId(initialQuoteToken)
  );

  const [remoteQuoteState, setRemoteQuoteState] = useState<RemoteQuoteState>(() =>
    initialIsRemoteShortId && initialQuoteToken
      ? { status: 'loading', shortId: initialQuoteToken.toLowerCase() }
      : { status: 'idle', shortId: null }
  );

  const route = parseLocationRoute(
    locationSnap.pathname,
    locationSnap.search,
    locationSnap.hash,
    remoteQuoteState.status
  );

  const [isQuoteExpanded, setIsQuoteExpanded] = useState<boolean>(route.expandQuoteDefault);

  // Sync browser Back / Forward navigation cleanly
  useEffect(() => {
    const handlePopState = () => {
      setLocationSnap(readLocationSnapshot());
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  // Fetch remote short quote when ?q=<shortId> is present
  useEffect(() => {
    if (!route.isRemoteShortId || !route.quoteToken) return;
    const shortId = route.quoteToken.toLowerCase();
    const controller = new AbortController();

    setRemoteQuoteState({ status: 'loading', shortId });

    fetch(`/api/quotes?id=${encodeURIComponent(shortId)}`, {
      signal: controller.signal,
      cache: 'no-store'
    })
      .then(async (res) => {
        if (res.status === 404 || res.status === 400) {
          setRemoteQuoteState({ status: 'not_found', shortId });
          return;
        }
        if (!res.ok) {
          setRemoteQuoteState({ status: 'error', shortId });
          return;
        }
        const json = (await res.json()) as { id?: string; quote?: StoredQuotePayload };
        if (json?.quote?.profile) {
          setRemoteQuoteState({
            status: 'ready',
            shortId: json.id || shortId,
            data: json.quote
          });
        } else {
          setRemoteQuoteState({ status: 'not_found', shortId });
        }
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setRemoteQuoteState({ status: 'error', shortId });
      });

    return () => controller.abort();
  }, [route.isRemoteShortId, route.quoteToken]);

  // Keep quote expansion synced when navigating directly to quote routes
  useEffect(() => {
    if (route.expandQuoteDefault) {
      setIsQuoteExpanded(true);
    }
  }, [route.expandQuoteDefault]);

  // Scroll to target anchor on unlocked legacy services / quote URLs
  useEffect(() => {
    if (route.view !== 'services_quote') return;

    if (route.isAdminEntry && !route.isDedicatedClientQuote) {
      const timer = window.setTimeout(() => {
        void scrollToElementById('section-Pricing & Services', 72, true);
      }, 80);
      return () => window.clearTimeout(timer);
    }

    if (
      (route.modeParam === 'quote' || route.modeParam === 'services') &&
      !route.isDedicatedClientQuote
    ) {
      const targetId =
        route.modeParam === 'quote' ? 'section-Pricing & Services' : 'section-Services';
      const timer = window.setTimeout(() => {
        void scrollToElementById(targetId, 72, true);
      }, 80);
      return () => window.clearTimeout(timer);
    }

    if (locationSnap.hash && locationSnap.hash.length >= 2) {
      const targetId = decodeURIComponent(locationSnap.hash.slice(1));
      const timer = window.setTimeout(() => {
        void scrollToElementById(targetId, 72, true);
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [
    locationSnap.hash,
    route.isAdminEntry,
    route.isDedicatedClientQuote,
    route.modeParam,
    route.view
  ]);

  // Track Profile visibility on Homepage for accurate header active indicator
  useEffect(() => {
    if (route.view !== 'home') return;
    const profileEl = document.getElementById('profile');
    if (!profileEl || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setActiveHomeSection(entry.isIntersecting ? 'profile' : 'work');
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: 0.05 }
    );
    observer.observe(profileEl);
    return () => observer.disconnect();
  }, [route.view]);

  // Scroll to #work or #profile on initial direct load with hash
  useEffect(() => {
    if (route.view !== 'home') return;
    if (locationSnap.hash === '#work') {
      const timer = window.setTimeout(() => {
        void scrollToElementById('work', 64, true);
      }, 60);
      return () => window.clearTimeout(timer);
    }
    if (locationSnap.hash === '#profile') {
      const timer = window.setTimeout(() => {
        void scrollToElementById('profile', 64, true);
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [locationSnap.hash, route.view]);

  // Dynamic route-aware document.title, <meta name="description"> & <link rel="canonical">
  const activeProject =
    route.view === 'case'
      ? (getV3ProjectBySlug(route.slug) ?? V3_PROJECTS[0])
      : undefined;

  useEffect(() => {
    if (typeof document === 'undefined') return;

    let nextTitle = copy.meta.homeTitle;
    let nextDesc = copy.meta.homeDesc;
    let canonicalPath = '/';

    if (route.view === 'case' && activeProject) {
      nextTitle = `${activeProject.title[language]} | ${copy.meta.caseTitleSuffix}`;
      nextDesc = activeProject.metaDescription[language];
      canonicalPath = `/work/${activeProject.slug}`;
    } else if (route.view === 'archive') {
      nextTitle = copy.meta.archiveTitle;
      nextDesc = copy.meta.archiveDesc;
      canonicalPath = '/archive';
    } else if (route.view === 'cv') {
      nextTitle = copy.meta.cvTitle;
      nextDesc = copy.meta.cvDesc;
      canonicalPath = '/';
    } else if (route.view === 'services_quote') {
      nextTitle = copy.meta.quoteTitle;
      nextDesc = copy.meta.quoteDesc;
      canonicalPath = '/';
    }

    document.title = nextTitle;

    const descEl = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', nextDesc);
    }

    const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalEl) {
      canonicalEl.setAttribute('href', `https://www.lebachanhtruc.ca${canonicalPath}`);
    }
  }, [activeProject, copy.meta, language, route.view]);

  const pushRouteUrl = useCallback((relativeUrl: string) => {
    if (typeof window === 'undefined') return;
    const currentParams = new URLSearchParams(window.location.search);
    const activeLangParam = currentParams.get('lang');
    let nextUrl = relativeUrl;

    if (activeLangParam && !nextUrl.includes('lang=')) {
      const parsed = new URL(nextUrl, window.location.origin);
      parsed.searchParams.set('lang', activeLangParam);
      nextUrl = `${parsed.pathname}${parsed.search}${parsed.hash}`;
    }

    const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
    if (current !== nextUrl) {
      window.history.pushState({}, '', nextUrl);
    }
    setLocationSnap(readLocationSnapshot());
  }, []);

  const navigateHome = useCallback(() => {
    setActiveHomeSection('work');
    if (route.view === 'home') {
      if (window.location.hash) {
        pushRouteUrl('/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    runWithWipe(() => {
      pushRouteUrl('/');
    });
  }, [pushRouteUrl, route.view, runWithWipe]);

  const navigateWork = useCallback(() => {
    setActiveHomeSection('work');
    if (route.view === 'home') {
      void scrollToElementById('work', 64);
      return;
    }
    runWithWipe(
      () => {
        pushRouteUrl('/#work');
      },
      { scrollTop: false }
    );
    window.setTimeout(() => {
      void scrollToElementById('work', 64, true);
    }, 260);
  }, [pushRouteUrl, route.view, runWithWipe]);

  const navigateProfile = useCallback(() => {
    setActiveHomeSection('profile');
    if (route.view === 'home') {
      void scrollToElementById('profile', 64);
      return;
    }
    runWithWipe(
      () => {
        pushRouteUrl('/#profile');
      },
      { scrollTop: false }
    );
    window.setTimeout(() => {
      void scrollToElementById('profile', 64, true);
    }, 260);
  }, [pushRouteUrl, route.view, runWithWipe]);

  const openArchive = useCallback(() => {
    runWithWipe(() => {
      pushRouteUrl('/archive');
    });
  }, [pushRouteUrl, runWithWipe]);

  const openCaseStudy = useCallback(
    (slug: string, origin: 'work' | 'archive') => {
      setBackOrigin(origin);
      runWithWipe(() => {
        pushRouteUrl(`/work/${encodeURIComponent(slug)}`);
      });
    },
    [pushRouteUrl, runWithWipe]
  );

  const openCv = useCallback(() => {
    pushRouteUrl('/?mode=cv');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pushRouteUrl]);

  const handleCvProfileModeChange = useCallback(
    (nextMode: 'agency' | 'cv') => {
      if (nextMode === 'cv') {
        openCv();
      } else {
        pushRouteUrl('/');
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [openCv, pushRouteUrl]
  );

  const openInteractiveQuote = useCallback(
    (targetId = 'section-Pricing & Services', offset = 72) => {
      setIsQuoteExpanded(true);
      window.setTimeout(() => {
        void scrollToElementById(targetId, offset);
      }, 90);
    },
    []
  );

  const headerActiveSection: 'work' | 'profile' | 'archive' | 'cv' | 'quote' =
    route.view === 'home'
      ? activeHomeSection
      : route.view === 'archive' || route.view === 'case'
        ? 'archive'
        : route.view === 'cv'
          ? 'cv'
          : 'quote';

  /* ========================================================================
     UTILITY ROUTES (?mode=cv & Unlocked Pricing/Services/Quote)
     Isolated outside .v3-root so App.css, quote.css & @media print PDF
     render with 100% untouched legacy visual & print fidelity.
     ======================================================================== */
  if (route.view === 'cv' || route.view === 'services_quote') {
    return (
      <div className="app-container">
        <a href="#main-content" className="v3-skip-link">
          {copy.meta.skipToMain}
        </a>

        <V3Header
          activeSection={headerActiveSection}
          solid
          onNavigateHome={navigateHome}
          onNavigateWork={navigateWork}
          onNavigateProfile={navigateProfile}
        />

        <main id="main-content" tabIndex={-1} className="v3-legacy-offset">
          {route.view === 'cv' ? (
            <AboutSection
              profileMode="cv"
              onProfileModeChange={handleCvProfileModeChange}
              isShowreelOpen={false}
            />
          ) : (
            <>
              <h1 className="visually-hidden">{copy.meta.quoteTitle}</h1>

              {route.isDedicatedClientQuote && (
                <div className="surface-grid-dark quote-vault-wrapper">
                  <InteractiveQuoteSection
                    isDedicatedClientMode
                    isExpanded
                    remoteQuoteState={remoteQuoteState}
                    onScrollToPortfolio={navigateWork}
                  />
                </div>
              )}

              <ServicesSection onOpenQuote={openInteractiveQuote} />

              {!route.isDedicatedClientQuote && (
                <div className="surface-grid-dark quote-vault-wrapper">
                  <InteractiveQuoteSection
                    remoteQuoteState={remoteQuoteState}
                    isExpanded={isQuoteExpanded}
                    onToggleExpand={setIsQuoteExpanded}
                  />
                </div>
              )}
            </>
          )}
        </main>

        <div className="v3-legacy-footer-wrap">
          <V3Footer theme={theme} onToggleTheme={toggleTheme} onOpenCv={openCv} />
        </div>

        {route.view === 'services_quote' && (
          <LanguageSwitcher
            showQuoteButton
            onOpenQuote={() => openInteractiveQuote('section-Pricing & Services', 72)}
            backToTopTargetId="main-content"
          />
        )}

        <V3ReelDialog isOpen={isReelOpen} onClose={() => setIsReelOpen(false)} />
        <PageWipe phase={wipePhase} />
      </div>
    );
  }

  /* ========================================================================
     V3 MONOCHROME KINETIC INDEX ROUTES (/, /archive, /work/:slug)
     Strictly editorial. Zero Pricing / Quote DOM. Zero CustomCursor.
     ======================================================================== */
  return (
    <div className="v3-root">
      <a href="#main-content" className="v3-skip-link">
        {copy.meta.skipToMain}
      </a>

      <V3ReadingProgress key={`${route.view}-${route.slug ?? ''}`} />

      <IntroSplash frames={INTRO_SPLASH_FRAMES} />

      <V3Header
        activeSection={headerActiveSection}
        onNavigateHome={navigateHome}
        onNavigateWork={navigateWork}
        onNavigateProfile={navigateProfile}
      />

      <main id="main-content" tabIndex={-1} className="v3-main">
        {route.view === 'home' && (
          <>
            <V3Hero onOpenReel={() => setIsReelOpen(true)} />
            <V3WorkIndex
              onSelectProject={(slug) => openCaseStudy(slug, 'work')}
              onOpenArchive={openArchive}
            />
            <V3Profile onOpenCv={openCv} />
          </>
        )}

        {route.view === 'archive' && (
          <V3ArchivePage
            onSelectProject={(slug) => openCaseStudy(slug, 'archive')}
            onBackToWork={navigateHome}
          />
        )}

        {route.view === 'case' && activeProject && (
          <V3CaseStudyPage
            project={activeProject}
            backOrigin={backOrigin}
            onBack={backOrigin === 'archive' ? openArchive : navigateHome}
            onSelectProject={(slug) => openCaseStudy(slug, backOrigin)}
          />
        )}
      </main>

      <V3Footer theme={theme} onToggleTheme={toggleTheme} onOpenCv={openCv} />

      <V3ReelDialog isOpen={isReelOpen} onClose={() => setIsReelOpen(false)} />
      <PageWipe phase={wipePhase} />
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}

export default App;
