/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PageSeoBanner } from './components/PageSeoBanner';
import { TargetAudienceSection } from './components/TargetAudienceSection';
import { MockupShowcaseSection } from './components/MockupShowcaseSection';
import { AccueilStorySection } from './components/AccueilStorySection';
import { CatalogSection } from './components/CatalogSection';
import { EyewearQuizSection } from './components/EyewearQuizSection';
import { BrandsSection } from './components/BrandsSection';
import { ServicesSection } from './components/ServicesSection';
import { InsuranceSection } from './components/InsuranceSection';
import { AgenciesSection } from './components/AgenciesSection';
import { AppointmentSection } from './components/AppointmentSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { SubtleChristmasOverlay } from './components/SubtleChristmasOverlay';
import { WavingSanta } from './components/WavingSanta';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { useRouter } from './context/RouterContext';
import { SEO_PAGES } from './data/seoPages';
import type { FrameCategory } from './data/siteData';

export default function App() {
  const { route, navigate } = useRouter();
  const [selectedModel, setSelectedModel] = useState('');
  const [catalogCategory, setCatalogCategory] = useState<FrameCategory>('Toutes');
  const [catalogSearch, setCatalogSearch] = useState('');
  const [catalogExpandTrigger, setCatalogExpandTrigger] = useState(0);
  const [santaTrigger, setSantaTrigger] = useState(0);

  useEffect(() => {
    const handleNavClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"], a[href^="/"]');
      if (anchor) {
        setSantaTrigger((prev) => prev + 1);
      }
    };
    document.addEventListener('click', handleNavClick);
    return () => document.removeEventListener('click', handleNavClick);
  }, []);

  const handleSelectBrandFilter = (query: string, category: FrameCategory = 'Toutes') => {
    setCatalogCategory(category);
    setCatalogSearch(query);
    setCatalogExpandTrigger((prev) => prev + 1);
    if (route !== '/' && route !== '/catalogue') {
      navigate('/catalogue', 'catalogue');
    }
  };

  const handleSelectAudienceCategory = (cat: FrameCategory) => {
    setCatalogSearch('');
    setCatalogCategory(cat);
    setCatalogExpandTrigger((prev) => prev + 1);
    if (route !== '/' && route !== '/catalogue') {
      navigate('/catalogue', 'catalogue');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0D0D10] relative">
      <ScrollProgressBar />
      <SubtleChristmasOverlay />
      <Header />
      <main className="flex-1">
        <div key={route} className="page-transition">
        {route === '/' && (
          <>
            <HeroSection />
            <TargetAudienceSection onSelectCategory={handleSelectAudienceCategory} />
            <CatalogSection
              key="catalog-home"
              externalCategory={catalogCategory}
              externalSearch={catalogSearch}
              expandTrigger={catalogExpandTrigger}
              onCategoryChange={setCatalogCategory}
              onSelectForBooking={setSelectedModel}
            />
            <MockupShowcaseSection />
            <EyewearQuizSection onBookWithModel={setSelectedModel} />
            <BrandsSection onSelectBrandFilter={handleSelectBrandFilter} />
            <AccueilStorySection />
            <ServicesSection />
            <InsuranceSection />
            <AgenciesSection />
            <AppointmentSection selectedModel={selectedModel} />
          </>
        )}

        {route === '/collections' && (
          <>
            <PageSeoBanner page={SEO_PAGES['/collections']} />
            <TargetAudienceSection onSelectCategory={handleSelectAudienceCategory} />
            <BrandsSection onSelectBrandFilter={handleSelectBrandFilter} />
            <EyewearQuizSection onBookWithModel={setSelectedModel} />
            <AppointmentSection selectedModel={selectedModel} />
          </>
        )}

        {route === '/catalogue' && (
          <>
            <PageSeoBanner page={SEO_PAGES['/catalogue']} />
            <CatalogSection
              key="catalog-page"
              defaultExpanded
              externalCategory={catalogCategory}
              externalSearch={catalogSearch}
              expandTrigger={catalogExpandTrigger}
              onCategoryChange={setCatalogCategory}
              onSelectForBooking={setSelectedModel}
            />
            <BrandsSection onSelectBrandFilter={handleSelectBrandFilter} />
            <AppointmentSection selectedModel={selectedModel} />
          </>
        )}

        {route === '/services' && (
          <>
            <PageSeoBanner page={SEO_PAGES['/services']} />
            <ServicesSection />
            <MockupShowcaseSection />
            <AccueilStorySection />
            <AppointmentSection selectedModel={selectedModel} />
          </>
        )}

        {route === '/assurances' && (
          <>
            <PageSeoBanner page={SEO_PAGES['/assurances']} />
            <InsuranceSection />
            <AppointmentSection selectedModel={selectedModel} />
          </>
        )}

        {route === '/agences' && (
          <>
            <PageSeoBanner page={SEO_PAGES['/agences']} />
            <AgenciesSection />
            <AppointmentSection selectedModel={selectedModel} />
          </>
        )}
        </div>
      </main>
      <Footer />
      <WavingSanta triggerKey={santaTrigger} />
      <FloatingWhatsApp />
    </div>
  );
}
