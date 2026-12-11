import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * SECTION 2: EDITORIAL TRANSITION CURTAIN (60vh)
 * Deep obsidian breather (#070709) with vertical Japanese calligraphy (寿司),
 * tracked label THE COLLECTION, and horizontal hairline animated via ScrollTrigger.
 */
export const TransitionCurtain: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const kanjiRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          end: 'bottom 55%',
          toggleActions: 'play none none reverse',
        },
      });

      tl.fromTo(
        kanjiRef.current,
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.0, ease: 'power3.out' }
      )
        .fromTo(
          labelRef.current,
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out' },
          '-=0.55'
        )
        .fromTo(
          hairlineRef.current,
          { scaleX: 0, opacity: 0.2 },
          { scaleX: 1, opacity: 1, duration: 1.1, ease: 'power4.inOut' },
          '-=0.45'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative flex h-[60vh] min-h-[420px] w-full flex-col items-center justify-center bg-[#070709] px-6 overflow-hidden"
    >
      {/* Subtle overhead atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 52% at 50% 50%, rgba(255,244,230,0.035) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Vertical Japanese Calligraphy */}
        <div
          ref={kanjiRef}
          className="writing-vertical font-jp text-5xl sm:text-6xl font-light tracking-[0.42em] text-[#F5F2EB]/90 mb-8 select-none"
          aria-label="Sushi calligraphy"
        >
          寿司
        </div>

        {/* Tracked micro-label */}
        <p
          ref={labelRef}
          className="font-mono-tech text-[11px] sm:text-xs tracking-[0.48em] text-white/55 uppercase mb-7"
        >
          THE COLLECTION
        </p>

        {/* Single Horizontal Hairline Reveal */}
        <div className="w-[240px] sm:w-[420px] lg:w-[560px] overflow-hidden">
          <div
            ref={hairlineRef}
            className="h-[1px] w-full origin-center bg-gradient-to-r from-transparent via-white/40 to-transparent"
          />
        </div>
      </div>
    </section>
  );
};
