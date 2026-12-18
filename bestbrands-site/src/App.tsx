import React, { useState, useCallback, useEffect, lazy, Suspense } from 'react';
import { Header } from './components/Header/Header';
import { HeroVideo } from './components/Hero/HeroVideo';
import { Preloader } from './components/Preloader/Preloader';
import { SmoothScroll } from './components/SmoothScroll/SmoothScroll';
import { Footer } from './components/Footer/Footer';
import { KeyFigures } from './components/KeyFigures/KeyFigures';
import { InvestorRelations } from './components/InvestorRelations/InvestorRelations';
import { StockTicker } from './components/StockTicker/StockTicker';
import { PressRoom } from './components/PressRoom/PressRoom';
import { ContactCta } from './components/ContactCta/ContactCta';
import { investorRelationsData } from './data/navigationData';
import disclosurePagesSource from './data/disclosurePages.json';
import { isLegalPage } from './data/legalPages';
import { findSolarPlantBySlug } from './data/solarPlants';
import { getPressNewsBySlug } from './data/pressNews';

const NetworkMap = lazy(() =>
  import('./components/NetworkMap/NetworkMap').then((m) => ({ default: m.NetworkMap })),
);
const CorporatePage = lazy(() =>
  import('./components/CorporatePage/CorporatePage').then((m) => ({ default: m.CorporatePage })),
);
const DisclosurePage = lazy(() =>
  import('./components/InvestorArchive/DisclosurePage').then((m) => ({ default: m.DisclosurePage })),
);
const InformationSocietyPage = lazy(() =>
  import('./components/InformationSocietyPage/InformationSocietyPage').then((m) => ({
    default: m.InformationSocietyPage,
  })),
);
const InvestorArchive = lazy(() =>
  import('./components/InvestorArchive/InvestorArchive').then((m) => ({ default: m.InvestorArchive })),
);
const LegalPage = lazy(() =>
  import('./components/LegalPage/LegalPage').then((m) => ({ default: m.LegalPage })),
);
const PressArchivePage = lazy(() =>
  import('./components/PressPage/PressArchivePage').then((m) => ({ default: m.PressArchivePage })),
);
const PressDetailPage = lazy(() =>
  import('./components/PressPage/PressDetailPage').then((m) => ({ default: m.PressDetailPage })),
);
const ContactPage = lazy(() =>
  import('./components/ContactPage/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const InvestmentsPage = lazy(() =>
  import('./components/InvestmentsPage/InvestmentsPage').then((m) => ({ default: m.InvestmentsPage })),
);
const NotFoundPage = lazy(() =>
  import('./components/NotFoundPage/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);

const disclosureLinks = investorRelationsData.columns.flatMap((group) => group.links);

const isKnownDisclosureSlug = (slug: string): boolean =>
  Object.hasOwn(disclosurePagesSource, slug) || disclosureLinks.some((link) => link.id === slug);

const safeDecode = (segment: string): string => {
  try {
    return decodeURIComponent(segment);
  } catch {
    return segment;
  }
};

export const App: React.FC = () => {
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [isPreloaderDone, setIsPreloaderDone] = useState<boolean>(false);
  const path = window.location.pathname.replace(/\/+$/, '');
  const segments = path === '' ? [] : path.slice(1).split('/');

  const isHomePage = segments.length === 0;
  const isCorporatePage = segments.length === 1 && segments[0] === 'kurumsal';
  const isInvestmentsPage =
    (segments.length === 1 && segments[0] === 'yatirimlarimiz') ||
    (segments.length === 2 &&
      segments[0] === 'yatirimlarimiz' &&
      (segments[1] === 'gunes-enerjisi-santralleri' ||
        segments[1] === 'arac-muayene-istasyonlari' ||
        Boolean(findSolarPlantBySlug(segments[1]))));
  const isPressArchivePage = segments.length === 1 && segments[0] === 'basin-odasi';
  const pressDetailSlug =
    segments.length === 2 && segments[0] === 'basin-odasi' ? safeDecode(segments[1]) : undefined;
  const isPressDetailPage = Boolean(pressDetailSlug && getPressNewsBySlug(pressDetailSlug));
  const isContactPage = segments.length === 1 && segments[0] === 'iletisim';
  const isInvestorArchivePage =
    segments.length === 1 &&
    (segments[0] === 'yatirimci-iliskileri' || segments[0] === 'mali-tablolar-faaliyet-raporlari');
  const isInformationSocietyPage =
    segments.length === 1 && segments[0] === 'bilgi-toplumu-hizmetleri';
  const legalSlug = segments.length === 1 && isLegalPage(segments[0]) ? segments[0] : undefined;
  const disclosureSlug =
    segments.length === 1 && !isInformationSocietyPage && isKnownDisclosureSlug(segments[0])
      ? segments[0]
      : undefined;

  const handleReveal = useCallback(() => {
    setIsRevealed(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloaderDone(true);
  }, []);

  useEffect(() => {
    if (!isHomePage || !isPreloaderDone || !window.location.hash) return;
    const targetId = safeDecode(window.location.hash.slice(1));
    const raf = requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
    });
    return () => cancelAnimationFrame(raf);
  }, [isHomePage, isPreloaderDone]);

  const showFooter =
    (isHomePage && isPreloaderDone) ||
    isCorporatePage ||
    isInvestmentsPage ||
    isPressArchivePage ||
    isPressDetailPage ||
    isContactPage ||
    isInvestorArchivePage ||
    isInformationSocietyPage ||
    Boolean(legalSlug) ||
    Boolean(disclosureSlug);

  return (
    <div className="site-wrapper">
      <SmoothScroll active={!isHomePage || isPreloaderDone} />
      <Header />
      <Suspense fallback={null}>
        {isCorporatePage ? (
          <CorporatePage />
        ) : isInvestmentsPage ? (
          <InvestmentsPage slug={segments[1]} />
        ) : isPressArchivePage ? (
          <PressArchivePage />
        ) : isPressDetailPage && pressDetailSlug ? (
          <PressDetailPage slug={pressDetailSlug} />
        ) : isContactPage ? (
          <ContactPage />
        ) : isInvestorArchivePage ? (
          <InvestorArchive />
        ) : legalSlug ? (
          <LegalPage slug={legalSlug as 'gizlilik-ve-guvenlik-politikasi' | 'cerez-politikasi' | 'kvkk-aydinlatma-metni'} />
        ) : isInformationSocietyPage ? (
          <InformationSocietyPage />
        ) : disclosureSlug ? (
          <DisclosurePage slug={disclosureSlug} />
        ) : isHomePage ? (
          <>
            <Preloader onReveal={handleReveal} onComplete={handlePreloaderComplete} />
            <main id="main-content">
              <HeroVideo readyToPlay={isRevealed} />
              {isPreloaderDone && (
                <>
                  <KeyFigures />
                  <Suspense fallback={null}>
                    <NetworkMap ready={true} />
                  </Suspense>
                  <PressRoom />
                  <InvestorRelations />
                  <StockTicker />
                  <ContactCta />
                </>
              )}
            </main>
          </>
        ) : (
          <NotFoundPage />
        )}
      </Suspense>
      {showFooter && <Footer compact={isContactPage} />}
    </div>
  );
};

export default App;
