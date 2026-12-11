import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ChatWorkflowDemo } from './components/ChatWorkflowDemo.tsx';
import { ContactAndFooter } from './components/ContactAndFooter.tsx';
import { ErrorBoundary } from './components/ErrorBoundary.tsx';
import { HeroVortex } from './components/HeroVortex.tsx';
import { LiveStudioCustomizer } from './components/LiveStudioCustomizer.tsx';
import { MultiFormatShowcase } from './components/MultiFormatShowcase.tsx';
import { Navbar } from './components/Navbar.tsx';
import { PortfolioDeck } from './components/PortfolioDeck.tsx';
import { PricingSection } from './components/PricingSection.tsx';
import { ProcessScrollSection } from './components/ProcessScrollSection.tsx';
import { VisualFXPlayground } from './components/VisualFXPlayground.tsx';
import type { SelectedOrder } from './data/siteConfig.ts';

export function App() {
  const [selectedOrder, setSelectedOrder] = useState<SelectedOrder | null>(null);

  const handleSelectOrder = useCallback((order: SelectedOrder) => {
    setSelectedOrder(order);
    const contactEl = document.getElementById('lien-he');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white text-[#111111]">
          <Navbar />
          <main>
            <HeroVortex />
            <PortfolioDeck onSelectOrder={handleSelectOrder} />
            <ProcessScrollSection />
            <LiveStudioCustomizer onSelectOrder={handleSelectOrder} />
            <VisualFXPlayground />
            <ChatWorkflowDemo onSelectOrder={handleSelectOrder} />
            <MultiFormatShowcase />
            <PricingSection onSelectOrder={handleSelectOrder} />
          </main>
          <ContactAndFooter selectedOrder={selectedOrder} />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}

export default App;
