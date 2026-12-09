/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { QuoteAndLocationSection } from './components/QuoteAndLocationSection';
import { ServicesSection } from './components/ServicesSection';
import { VehicleTierId } from './data/services';

export default function App() {
  const [selectedTier, setSelectedTier] = useState<VehicleTierId>('passeio');

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F5F5F7] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection
          selectedTier={selectedTier}
          onSelectTier={setSelectedTier}
        />
        <GallerySection />
        <QuoteAndLocationSection
          selectedTier={selectedTier}
          onSelectTier={setSelectedTier}
        />
      </main>
      <Footer />
    </div>
  );
}
