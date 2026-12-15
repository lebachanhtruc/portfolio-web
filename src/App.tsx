import { useEffect, useState } from 'react';
import './App.css';
import './quote.css';
import CustomCursor from './components/CustomCursor';
import HeroSection, { SiteHeader, type WorkTabId } from './components/HeroSection';
import AboutSection from './components/AboutSection';
import ProjectGrids from './components/ProjectGrids';
import ServicesSection from './components/ServicesSection';
import InteractiveQuoteSection from './components/InteractiveQuoteSection';
import Footer from './components/Footer';
import LanguageSwitcher from './components/LanguageSwitcher';
import { LanguageProvider } from './contexts/LanguageContext';
import { decodeQuoteToken, isShortQuoteId, type StoredQuotePayload } from './utils/quoteToken';
import { scrollToElementById } from './utils/scroll';

export interface RemoteQuoteState {
  status: 'idle' | 'loading' | 'ready' | 'not_found' | 'error';
  shortId: string | null;
  data?: StoredQuotePayload;
}

function resolveTabFromHash(hash: string): WorkTabId | null {
  if (!hash || hash.length < 2) return null;
  const raw = decodeURIComponent(hash.slice(1));
  if (raw === 'section-Luxury' || raw === 'section-Photography') return 'Luxury';
  if (raw === 'section-Web') return 'Web';
  if (raw === 'section-Culinary' || raw === 'section-Videography' || raw === 'section-AI x Photography') {
    return 'Culinary';
  }
  if (raw === 'section-Print') return 'Print';
  return null;
}

function App() {
  const searchParams =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const quoteToken = searchParams?.get('q')?.trim() ?? null;
  const isLegacyToken = Boolean(quoteToken && decodeQuoteToken(quoteToken));
  const isRemoteShortId = Boolean(quoteToken && !isLegacyToken && isShortQuoteId(quoteToken));
  const isAdminEntry = searchParams?.get('admin') === '1';

  const [remoteQuoteState, setRemoteQuoteState] = useState<RemoteQuoteState>(() =>
    isRemoteShortId && quoteToken
      ? { status: 'loading', shortId: quoteToken.toLowerCase() }
      : { status: 'idle', shortId: null }
  );

  useEffect(() => {
    if (!isRemoteShortId || !quoteToken) return;
    const shortId = quoteToken.toLowerCase();
    const controller = new AbortController();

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
  }, [isRemoteShortId, quoteToken]);

  const isDedicatedClientQuote = Boolean(
    isLegacyToken ||
      (isRemoteShortId &&
        remoteQuoteState.status !== 'not_found' &&
        remoteQuoteState.status !== 'error')
  );

  const modeParam = searchParams?.get('mode')?.trim().toLowerCase();
  const initialHash = typeof window !== 'undefined' ? window.location.hash : '';
  const initialMode: 'agency' | 'cv' =
    !isDedicatedClientQuote &&
    !isAdminEntry &&
    !initialHash.startsWith('#section-') &&
    (modeParam === 'cv' || modeParam === 'builder')
      ? 'cv'
      : 'agency';

  const hasQuoteEstimateParams = Boolean(
    searchParams &&
      ['smenu', 'amenu', 'decal', 'tv', 'clip', 'uclip', 'web'].some((k) => searchParams.has(k))
  );

  const decodedInitialHash = decodeURIComponent(initialHash || '');
  // Commit 833c35e Pricing Lock: Hidden on default /, unlocked ONLY via explicit query/hash/token
  const isServicesQuoteMode = Boolean(
    isDedicatedClientQuote ||
      isAdminEntry ||
      hasQuoteEstimateParams ||
      modeParam === 'services' ||
      modeParam === 'quote' ||
      decodedInitialHash === '#section-Pricing & Services' ||
      decodedInitialHash === '#section-Services' ||
      initialHash === '#quote-website-card'
  );

  const [profileMode, setProfileMode] = useState<'agency' | 'cv'>(initialMode);
  const [activeWorkTab, setActiveWorkTab] = useState<WorkTabId>(
    () => resolveTabFromHash(initialHash) || 'Featured'
  );
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);
  const [isQuoteExpanded, setIsQuoteExpanded] = useState<boolean>(() =>
    Boolean(
      isDedicatedClientQuote ||
        isAdminEntry ||
        hasQuoteEstimateParams ||
        modeParam === 'quote' ||
        decodedInitialHash === '#section-Pricing & Services' ||
        initialHash === '#quote-website-card'
    )
  );

  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.length >= 2) {
      const hashTab = resolveTabFromHash(hash);
      if (hashTab) {
        setActiveWorkTab(hashTab);
        const timer = window.setTimeout(() => {
          void scrollToElementById('portfolio-work', 64, true);
        }, 70);
        return () => window.clearTimeout(timer);
      }

      const rawTargetId = decodeURIComponent(hash.slice(1));
      const timer = window.setTimeout(() => {
        void scrollToElementById(
          rawTargetId,
          rawTargetId === 'section-Pricing & Services' ? 64 : 80,
          true
        );
      }, 70);
      return () => window.clearTimeout(timer);
    }

    if (isAdminEntry && !isDedicatedClientQuote) {
      const timer = window.setTimeout(() => {
        void scrollToElementById('section-Pricing & Services', 64, true);
      }, 70);
      return () => window.clearTimeout(timer);
    }

    if ((modeParam === 'quote' || modeParam === 'services') && !isDedicatedClientQuote) {
      const targetId = modeParam === 'quote' ? 'section-Pricing & Services' : 'section-Services';
      const timer = window.setTimeout(() => {
        void scrollToElementById(targetId, 64, true);
      }, 80);
      return () => window.clearTimeout(timer);
    }
  }, [isAdminEntry, isDedicatedClientQuote, modeParam]);

  const scrollToPortfolio = () => {
    if (profileMode !== 'agency') {
      setProfileMode('agency');
      window.setTimeout(() => {
        void scrollToElementById('portfolio-work', 64);
      }, 80);
      return;
    }
    void scrollToElementById('portfolio-work', 64);
  };

  const navigateHome = () => {
    if (profileMode !== 'agency') {
      setProfileMode('agency');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToStory = () => {
    if (profileMode !== 'agency') {
      setProfileMode('agency');
      window.setTimeout(() => {
        void scrollToElementById('about-studio', 64);
      }, 80);
      return;
    }
    void scrollToElementById('about-studio', 64);
  };

  const openCvProfile = () => {
    setProfileMode('cv');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openInteractiveQuote = (targetId = 'section-Pricing & Services', offset = 64) => {
    if (profileMode !== 'agency') {
      setProfileMode('agency');
    }
    setIsQuoteExpanded(true);
    window.setTimeout(() => {
      void scrollToElementById(targetId, offset);
    }, 90);
  };

  const jumpToProject = (projectId: string, tab: WorkTabId) => {
    if (profileMode !== 'agency') {
      setProfileMode('agency');
    }
    setActiveWorkTab(tab);
    window.setTimeout(() => {
      void scrollToElementById(`project-${projectId}`, 124);
    }, 70);
  };

  return (
    <LanguageProvider>
      <div className="app-container">
        <CustomCursor />

        <SiteHeader
          profileMode={profileMode}
          onSelectHome={navigateHome}
          onNavigateWork={scrollToPortfolio}
          onNavigateStory={navigateToStory}
          onOpenCvProfile={openCvProfile}
          onOpenShowreel={() => setIsShowreelOpen(true)}
          onOpenServices={
            isServicesQuoteMode ? () => openInteractiveQuote('section-Services', 64) : undefined
          }
          onOpenQuote={
            isServicesQuoteMode
              ? () => openInteractiveQuote('section-Pricing & Services', 64)
              : undefined
          }
        />

        <main>
          {isDedicatedClientQuote && (
            <div className="surface-grid-dark quote-vault-wrapper">
              <InteractiveQuoteSection
                isDedicatedClientMode={true}
                isExpanded={true}
                remoteQuoteState={remoteQuoteState}
                onScrollToPortfolio={scrollToPortfolio}
              />
            </div>
          )}

          {profileMode === 'agency' && (
            <>
              <HeroSection
                onJumpToProject={jumpToProject}
                onOpenShowreel={() => setIsShowreelOpen(true)}
                onOpenServices={
                  isServicesQuoteMode
                    ? () => openInteractiveQuote('section-Services', 64)
                    : undefined
                }
              />

              <ProjectGrids
                activeTab={activeWorkTab}
                onTabChange={setActiveWorkTab}
                onOpenCvProfile={openCvProfile}
                onOpenQuote={isServicesQuoteMode ? openInteractiveQuote : undefined}
              />
            </>
          )}

          <AboutSection
            profileMode={profileMode}
            onProfileModeChange={setProfileMode}
            onOpenQuote={isServicesQuoteMode ? openInteractiveQuote : undefined}
            isShowreelOpen={isShowreelOpen}
            onCloseShowreel={() => setIsShowreelOpen(false)}
          />

          {profileMode === 'agency' && isServicesQuoteMode && (
            <ServicesSection onOpenQuote={openInteractiveQuote} />
          )}

          {isServicesQuoteMode && !isDedicatedClientQuote && profileMode === 'agency' && (
            <div className="surface-grid-dark quote-vault-wrapper">
              <InteractiveQuoteSection
                remoteQuoteState={remoteQuoteState}
                isExpanded={isQuoteExpanded}
                onToggleExpand={setIsQuoteExpanded}
              />
            </div>
          )}

          <Footer
            onOpenCvProfile={openCvProfile}
            onOpenQuote={
              isServicesQuoteMode
                ? () => openInteractiveQuote('section-Pricing & Services', 64)
                : undefined
            }
            onOpenShowreel={() => setIsShowreelOpen(true)}
          />
        </main>

        <LanguageSwitcher
          showQuoteButton={isServicesQuoteMode && (profileMode === 'agency' || isDedicatedClientQuote)}
          onOpenQuote={
            isServicesQuoteMode
              ? () => openInteractiveQuote('section-Pricing & Services', 64)
              : undefined
          }
          backToTopTargetId="top"
        />
      </div>
    </LanguageProvider>
  );
}

export default App;
