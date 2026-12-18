import React, { useState, useCallback } from 'react';
import { Header } from './components/Header/Header';
import { HeroVideo } from './components/Hero/HeroVideo';
import { Preloader } from './components/Preloader/Preloader';
import { KeyFigures } from './components/KeyFigures/KeyFigures';
import { ContactCta } from './components/ContactCta/ContactCta';
import { SmoothScroll } from './components/SmoothScroll/SmoothScroll';
import { Footer } from './components/Footer/Footer';
import { InvestorRelations } from './components/InvestorRelations/InvestorRelations';
import { StockTicker } from './components/StockTicker/StockTicker';
import { NetworkMap } from './components/NetworkMap/NetworkMap';
import { PressRoom } from './components/PressRoom/PressRoom';
import { CorporatePage } from './components/CorporatePage/CorporatePage';
import { DisclosurePage, isDisclosurePage } from './components/InvestorArchive/DisclosurePage';
import { InformationSocietyPage } from './components/InformationSocietyPage/InformationSocietyPage';
import { InvestorArchive } from './components/InvestorArchive/InvestorArchive';
import { LegalPage } from './components/LegalPage/LegalPage';
import { isLegalPage } from './data/legalPages';
import { PressArchivePage } from './components/PressPage/PressArchivePage';
import { PressDetailPage } from './components/PressPage/PressDetailPage';
import { ContactPage } from './components/ContactPage/ContactPage';
import { InvestmentsPage } from './components/InvestmentsPage/InvestmentsPage';
import { NotFoundPage } from './components/NotFoundPage/NotFoundPage';
import { findSolarPlantBySlug } from './data/solarPlants';
import { getPressNewsBySlug } from './data/pressNews';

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
    segments.length === 1 && !isInformationSocietyPage && isDisclosurePage(segments[0])
      ? segments[0]
      : undefined;

  const handleReveal = useCallback(() => {
    setIsRevealed(true);
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setIsPreloaderDone(true);
  }, []);

  const showFooter =
    isHomePage ||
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
      <SmoothScroll />
      <Header />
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
            <KeyFigures />
            <NetworkMap ready={isPreloaderDone} />
            <PressRoom />
            <InvestorRelations />
            <StockTicker />
            <ContactCta />
          </main>
        </>
      ) : (
        <NotFoundPage />
      )}
      {showFooter && <Footer compact={isContactPage} />}
    </div>
  );
};

export default App;
