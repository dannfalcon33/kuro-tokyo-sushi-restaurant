import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface DiningRoomProps {
  onOpenReserve: () => void;
}

const DINING_ROOM_BG = '/images/dining-room/dining-room-counter.webp';

/**
 * SECTION 4: THE DINING ROOM (100vh)
 * Architectural breather showcasing the moody charred-wood wall and glowing
 * Kiso hinoki cypress counter (`dining-room-counter.webp`), layered with warm
 * amber downlighting, Space Mono location/hours, and the Reserve CTA.
 */
export const DiningRoom: React.FC<DiningRoomProps> = ({ onOpenReserve }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const topBlockRef = useRef<HTMLDivElement>(null);
  const bottomBlockRef = useRef<HTMLDivElement>(null);
  const beamRef = useRef<HTMLDivElement>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (bgImageRef.current) {
        gsap.fromTo(
          bgImageRef.current,
          { scale: 1.07 },
          {
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.7,
            },
          }
        );
      }

      gsap.fromTo(
        beamRef.current,
        { opacity: 0.35, scaleY: 0.92 },
        {
          opacity: 1,
          scaleY: 1,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            end: 'center center',
            scrub: 0.8,
          },
        }
      );

      const revealTargets = [topBlockRef.current, bottomBlockRef.current].filter(Boolean);
      if (revealTargets.length > 0) {
        gsap.fromTo(
          revealTargets,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.16,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 64%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="dining-room"
      ref={sectionRef}
      className="relative z-20 flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#060607] px-6 py-16 sm:py-20"
    >
      {/* Full-bleed Architectural Hinoki Counter Backdrop */}
      {!imgFailed ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            ref={bgImageRef}
            src={DINING_ROOM_BG}
            alt="KURO TOKYO twelve-seat Kiso hinoki sushi counter"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-center opacity-90"
            style={{ willChange: 'transform' }}
          />
          {/* Cinematic top/bottom vignette for effortless legibility */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(5,5,7,0.72) 0%, rgba(5,5,7,0.12) 28%, rgba(5,5,7,0.08) 54%, rgba(5,5,7,0.78) 84%, rgba(5,5,7,0.94) 100%)',
            }}
          />
        </div>
      ) : (
        <>
          {/* Fallback pure-CSS charcoal timber slats */}
          <div
            className="pointer-events-none absolute inset-0 opacity-45"
            style={{
              backgroundImage:
                'repeating-linear-gradient(90deg, rgba(255,255,255,0.035) 0px, rgba(255,255,255,0.035) 1px, transparent 1px, transparent 34px), repeating-linear-gradient(90deg, rgba(0,0,0,0.65) 0px, rgba(0,0,0,0.65) 14px, transparent 14px, transparent 34px)',
            }}
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 70% 60% at 50% 44%, rgba(36,24,14,0.45) 0%, rgba(10,10,12,0.88) 64%, #050507 100%)',
            }}
          />
        </>
      )}

      {/* Warm overhead architectural amber spotlight cone */}
      <div
        ref={beamRef}
        className="pointer-events-none absolute inset-x-0 top-0 h-[78vh] origin-top"
        style={{
          background:
            'radial-gradient(ellipse 34% 66% at 50% 0%, rgba(245,176,84,0.18) 0%, rgba(196,120,38,0.06) 46%, transparent 78%)',
        }}
      />

      {/* Organic film grain */}
      <div className="film-grain pointer-events-none absolute inset-0 opacity-65" />

      {/* Top Editorial Header (sits cleanly above the architectural wall title) */}
      <div
        ref={topBlockRef}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center pt-4"
      >
        <span className="font-jp text-sm tracking-[0.55em] text-[#E8C28B]/80 mb-3">
          離れ・檜カウンター
        </span>
        <p className="font-mono-tech text-[11px] tracking-[0.42em] text-white/60 uppercase">
          TWELVE SEATS · ONE NIGHTLY RITUAL
        </p>
        {/* Semantic heading (visible only when fallback CSS background is active) */}
        <h2
          className={
            imgFailed
              ? 'mt-8 font-serif-editorial font-medium uppercase tracking-[0.12em] text-[#FBF8F3] leading-[0.98]'
              : 'sr-only'
          }
          style={imgFailed ? { fontSize: 'clamp(2.8rem, 7.2vw, 6.4rem)' } : undefined}
        >
          THE DINING ROOM
        </h2>
      </div>

      {/* Open Center Breathing Window — reveals the illuminated wall title unobstructed */}
      <div className="pointer-events-none min-h-[24vh] sm:min-h-[30vh]" aria-hidden="true" />

      {/* Bottom Glassmorphic Concierge Bar above the Hinoki Counter */}
      <div
        ref={bottomBlockRef}
        className="relative z-10 mx-auto w-full max-w-3xl rounded-3xl border border-white/12 bg-[#070709]/68 px-6 py-7 sm:px-10 sm:py-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.75)] backdrop-blur-xl"
      >
        <p className="mx-auto max-w-xl font-serif-editorial italic text-lg sm:text-xl text-white/80 leading-relaxed mb-6">
          “Carved from a single 300-year-old Kiso hinoki cypress slab, illuminated only by warm amber downlights and the quiet rhythm of the knife.”
        </p>

        {/* Location & Seating Hours in Space Mono */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-10 border-y border-white/12 py-4 mb-7">
          <div className="text-center sm:text-left">
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#E8C28B]/75 uppercase mb-1.5">
              LOCATION
            </p>
            <p className="font-mono-tech text-xs text-white/85 leading-relaxed">
              4-12-8 NISHIAZABU, MINATO-KU
              <br />
              TOKYO 106-0031 · JAPAN
            </p>
          </div>
          <div className="text-center sm:text-right">
            <p className="font-mono-tech text-[10px] tracking-[0.3em] text-[#E8C28B]/75 uppercase mb-1.5">
              SEATINGS
            </p>
            <p className="font-mono-tech text-xs text-white/85 leading-relaxed">
              TUESDAY — SUNDAY
              <br />
              18:00 FIRST · 20:45 SECOND
            </p>
          </div>
        </div>

        {/* Working Reserve CTA */}
        <button
          type="button"
          onClick={onOpenReserve}
          className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-[#E8C28B]/50 bg-[#E8C28B]/14 px-10 py-3.5 font-mono-tech text-xs tracking-[0.3em] text-[#FBF8F3] uppercase backdrop-blur-md transition-all duration-500 hover:border-[#F5D6A7] hover:bg-[#F5D6A7] hover:text-[#080706] shadow-[0_0_50px_rgba(232,194,139,0.18)] cursor-pointer"
        >
          <span>RESERVE A TABLE</span>
          <span className="transition-transform duration-300 group-hover:translate-x-1.5">
            →
          </span>
        </button>
      </div>
    </section>
  );
};
