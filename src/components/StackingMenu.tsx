import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PLATES, SushiPlate } from '../data/plates';
import { PlateVisual } from './PlateVisual';

gsap.registerPlugin(ScrollTrigger);

interface StackingMenuProps {
  onOpenReserve: (plate: SushiPlate) => void;
}

/**
 * SECTION 3: STACKING CARDS MENU
 * 6 full-viewport sticky cards stacked sequentially with alternating split layouts.
 * As Card N+1 scrolls up to cover Card N, Card N smoothly scales down (1 -> 0.93)
 * and dims (brightness(0.7)) for a tactile physical deck sensation.
 */
export const StackingMenu: React.FC<StackingMenuProps> = ({ onOpenReserve }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardWrapperRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardInnerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const plateHolderRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      PLATES.forEach((_, idx) => {
        const inner = cardInnerRefs.current[idx];
        const nextTrigger = cardWrapperRefs.current[idx + 1];
        const plateHolder = plateHolderRefs.current[idx];

        // Subtle entrance float on each card's plate
        if (plateHolder && cardWrapperRefs.current[idx]) {
          gsap.fromTo(
            plateHolder,
            { y: 36, scale: 0.94, opacity: 0.85 },
            {
              y: 0,
              scale: 1,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: cardWrapperRefs.current[idx],
                start: 'top 80%',
                end: 'top 20%',
                scrub: 0.6,
              },
            }
          );
        }

        // Physical Deck Effect: scale down & dim Card N as Card N+1 covers it
        if (inner && nextTrigger) {
          gsap.fromTo(
            inner,
            {
              scale: 1,
              filter: 'brightness(1)',
              borderRadius: '0px',
            },
            {
              scale: 0.93,
              filter: 'brightness(0.7)',
              borderRadius: '26px',
              ease: 'none',
              scrollTrigger: {
                trigger: nextTrigger,
                start: 'top bottom',
                end: 'top top',
                scrub: true,
              },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      aria-label="Signature Omakase Collection"
      className="relative w-full bg-[#070709]"
    >
      {PLATES.map((plate, idx) => {
        const isEven = idx % 2 === 0; // Even: plate left / details right; Odd: plate right / details left

        return (
          <div
            key={plate.id}
            ref={(el) => {
              cardWrapperRefs.current[idx] = el;
            }}
            className="sticky top-0 h-screen min-h-[680px] w-full flex items-center justify-center"
            style={{ zIndex: 10 + idx }}
          >
            <div
              ref={(el) => {
                cardInnerRefs.current[idx] = el;
              }}
              className="relative h-full w-full overflow-hidden border-t border-white/[0.08] shadow-[0_-25px_70px_rgba(0,0,0,0.65)] origin-top"
              style={{
                background: `radial-gradient(ellipse 82% 80% at ${isEven ? '32%' : '68%'} 50%, ${plate.bgGradient.from} 0%, ${plate.bgGradient.to} 74%, #060608 100%)`,
                willChange: 'transform, filter',
              }}
            >
              {/* Subtle organic film grain */}
              <div className="film-grain pointer-events-none absolute inset-0 opacity-65" />

              {/* Huge translucent watermark typography behind content */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none"
              >
                <span
                  className="font-display font-extrabold uppercase tracking-[-0.04em] text-white/[0.055] whitespace-nowrap leading-none"
                  style={{ fontSize: 'clamp(5.5rem, 19vw, 22rem)' }}
                >
                  {plate.title}
                </span>
              </div>

              {/* Subtle top-corner editorial metadata bar */}
              <div className="absolute top-7 left-6 right-6 sm:top-10 sm:left-12 sm:right-12 z-20 flex items-center justify-between font-mono-tech text-[11px] tracking-[0.28em] text-white/50 uppercase">
                <span>
                  COURSE {plate.id} / 0{PLATES.length}
                </span>
                <span className="hidden sm:inline-block">{plate.origin}</span>
                <span className="font-jp tracking-[0.22em] text-white/65">
                  {plate.japaneseTitle}
                </span>
              </div>

              {/* Alternating Split Layout */}
              <div className="relative z-10 mx-auto grid h-full max-w-[1440px] grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-10 px-6 sm:px-12 lg:px-16 py-20">
                {/* Plate Column */}
                <div
                  className={`flex items-center justify-center lg:col-span-6 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div
                    ref={(el) => {
                      plateHolderRefs.current[idx] = el;
                    }}
                    className="relative flex items-center justify-center"
                  >
                    {/* Ambient halo ring behind plate */}
                    <div
                      className="pointer-events-none absolute h-[74%] w-[78%] rounded-full blur-3xl opacity-30"
                      style={{ backgroundColor: plate.accentColor }}
                    />
                    <PlateVisual plate={plate} size="xl" />
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`flex flex-col justify-center lg:col-span-6 max-w-xl ${
                    isEven
                      ? 'lg:order-2 lg:pl-8'
                      : 'lg:order-1 lg:pr-8 lg:ml-auto'
                  }`}
                >
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className="inline-block h-2 w-2 rounded-full"
                      style={{ backgroundColor: plate.accentColor }}
                    />
                    <span className="font-mono-tech text-xs tracking-[0.34em] text-white/65 uppercase">
                      {plate.title} EDITION
                    </span>
                  </div>

                  <h2 className="font-serif-editorial text-4xl sm:text-5xl xl:text-[56px] font-medium leading-[1.06] text-[#FBF8F3] mb-4">
                    {plate.dishName}
                  </h2>

                  <p className="text-sm sm:text-[15px] leading-relaxed text-white/75 font-light mb-6">
                    {plate.description}
                  </p>

                  {/* Chef's note quote */}
                  <div className="mb-8 border-l border-white/25 pl-4">
                    <p className="font-mono-tech text-[10px] tracking-[0.28em] text-white/45 uppercase mb-1.5">
                      ITAMAE NOTE
                    </p>
                    <p className="font-serif-editorial italic text-lg text-white/85 leading-snug">
                      “{plate.chefNote}”
                    </p>
                  </div>

                  {/* Specs Row */}
                  <div className="grid grid-cols-3 gap-4 border-y border-white/15 py-5 mb-8">
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.24em] text-white/45 uppercase mb-1">
                        PORTION
                      </p>
                      <p className="font-mono-tech text-xs sm:text-sm text-white">
                        {plate.pieces}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.24em] text-white/45 uppercase mb-1">
                        ORIGIN
                      </p>
                      <p className="font-mono-tech text-xs sm:text-sm text-white truncate">
                        {plate.origin}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono-tech text-[10px] tracking-[0.24em] text-white/45 uppercase mb-1">
                        OMAKASE
                      </p>
                      <p
                        className="font-mono-tech text-sm sm:text-base font-bold"
                        style={{ color: plate.accentColor }}
                      >
                        {plate.price}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-6">
                    <button
                      type="button"
                      onClick={() => onOpenReserve(plate)}
                      className="group inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/[0.06] px-7 py-3.5 font-mono-tech text-[11px] tracking-[0.24em] text-white uppercase backdrop-blur-md transition-all duration-300 hover:border-white hover:bg-white hover:text-[#070709] cursor-pointer"
                    >
                      <span>Reserve This Flight</span>
                      <span className="transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </button>

                    <span className="font-jp text-2xl text-white/25 select-none">
                      {plate.kanjiMark}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};
