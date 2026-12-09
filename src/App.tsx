/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { QuoteBuilderSection } from './components/QuoteBuilderSection';
import { ServicesSection } from './components/ServicesSection';
import { VehicleTierId } from './data/services';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<VehicleTierId>('passeio');
  const [chosenServiceIds, setChosenServiceIds] = useState<string[]>(['limpeza-simples']);

  const toggleService = (serviceId: string) => {
    setChosenServiceIds((prev) =>
      prev.includes(serviceId)
        ? prev.filter((id) => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F7] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <QuoteBuilderSection
          selectedTier={selectedTier}
          onSelectTier={setSelectedTier}
          chosenServiceIds={chosenServiceIds}
          onToggleService={toggleService}
          onClearServices={() => setChosenServiceIds([])}
        />
        <ServicesSection
          selectedTier={selectedTier}
          onSelectTier={setSelectedTier}
          chosenServiceIds={chosenServiceIds}
          onToggleService={toggleService}
        />
        <GallerySection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
