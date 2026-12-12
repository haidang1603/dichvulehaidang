import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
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
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleSelectOrder = useCallback((order: SelectedOrder) => {
    setSelectedOrder(order);
    const contactEl = document.getElementById('lien-he');
    if (contactEl && lenisRef.current) {
      lenisRef.current.scrollTo(contactEl, { offset: -64 });
    } else {
      contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-white text-[#111111]">
          <Navbar />
          <main>
            <HeroVortex />
            <PortfolioDeck />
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
