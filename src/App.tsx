import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { SushiPlate } from './data/plates';
import { OrbitalHero } from './components/OrbitalHero';
import { TransitionCurtain } from './components/TransitionCurtain';
import { StackingMenu } from './components/StackingMenu';
import { DiningRoom } from './components/DiningRoom';
import { ClosingShowcase } from './components/ClosingShowcase';
import { ReservationModal } from './components/ReservationModal';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlate, setSelectedPlate] = useState<SushiPlate | null>(null);

  // Initialize Lenis smooth scrolling synced with GSAP ScrollTrigger (with clean native fallback)
  useEffect(() => {
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    try {
      lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };

      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    } catch {
      // Clean fallback to native smooth scrolling if Lenis is unavailable
      lenisRef.current = null;
    }

    return () => {
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis scroll while modal is open
  useEffect(() => {
    if (modalOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [modalOpen]);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.3 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleNavigateTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleOpenReserve = useCallback((plate?: SushiPlate) => {
    setSelectedPlate(plate ?? null);
    setModalOpen(true);
  }, []);

  const handleCloseReserve = useCallback(() => {
    setModalOpen(false);
  }, []);

  return (
    <main className="relative w-full bg-[#050507] text-[#F5F2EB]">
      {/* SECTION 1: 2.5D ORBITAL HERO */}
      <OrbitalHero
        onNavigate={handleNavigate}
        onOpenReserve={handleOpenReserve}
        modalOpen={modalOpen}
      />

      {/* SECTION 2: EDITORIAL TRANSITION CURTAIN */}
      <TransitionCurtain />

      {/* SECTION 3: STACKING CARDS MENU */}
      <StackingMenu onOpenReserve={handleOpenReserve} />

      {/* SECTION 4: THE DINING ROOM */}
      <DiningRoom onOpenReserve={() => handleOpenReserve()} />

      {/* SECTION 5: CLOSING CIRCULAR SHOWCASE */}
      <ClosingShowcase
        onNavigateTop={handleNavigateTop}
        onOpenReserve={handleOpenReserve}
      />

      {/* GLASSMORPHIC RESERVATION MODAL */}
      <ReservationModal
        isOpen={modalOpen}
        initialPlate={selectedPlate}
        onClose={handleCloseReserve}
      />
    </main>
  );
}

export default App;
