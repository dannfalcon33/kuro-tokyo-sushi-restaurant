import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { GARNISH_ASSETS, FloatingGarnishAsset } from '../data/garnishes';

interface FloatingGarnishesProps {
  accentColor: string;
}

/**
 * Layer 5: Floating garnishes around the active hero plate.
 * Reacts smoothly to mouse movement via GSAP `quickTo` parallax.
 * Supports swapping in transparent PNG/WebP cutouts via `src/data/garnishes.ts`
 * while falling back cleanly to bespoke vector garnishes.
 */
export const FloatingGarnishes: React.FC<FloatingGarnishesProps> = ({ accentColor }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [failedMap, setFailedMap] = useState<Partial<Record<FloatingGarnishAsset['id'], boolean>>>(
    {}
  );

  useEffect(() => {
    const ctx = gsap.context(() => {
      const depths = [36, 58, 28, 66, 44]; // Foreground items have higher speed
      const quickSetters = itemRefs.current.map((el, i) => {
        if (!el) return null;
        // Gentle continuous ambient float
        gsap.to(el.firstElementChild, {
          y: i % 2 === 0 ? -12 : 12,
          rotation: i % 2 === 0 ? 6 : -6,
          duration: 3.4 + i * 0.65,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        return {
          xTo: gsap.quickTo(el, 'x', { duration: 0.75, ease: 'power3.out' }),
          yTo: gsap.quickTo(el, 'y', { duration: 0.75, ease: 'power3.out' }),
          depth: depths[i] ?? 32,
        };
      });

      const handlePointerMove = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        quickSetters.forEach((setter) => {
          if (!setter) return;
          setter.xTo(nx * setter.depth);
          setter.yTo(ny * setter.depth * 0.75);
        });
      };

      window.addEventListener('mousemove', handlePointerMove, { passive: true });
      return () => {
        window.removeEventListener('mousemove', handlePointerMove);
      };
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const renderAssetOrFallback = (
    id: FloatingGarnishAsset['id'],
    imgClassName: string,
    fallbackSvg: React.ReactNode
  ) => {
    const asset = GARNISH_ASSETS[id];
    if (asset.imageSrc && !failedMap[id]) {
      return (
        <img
          src={asset.imageSrc}
          alt={asset.label}
          draggable={false}
          onError={() => setFailedMap((prev) => ({ ...prev, [id]: true }))}
          className={`object-contain select-none pointer-events-none ${imgClassName}`}
        />
      );
    }
    return fallbackSvg;
  };

  return (
    <div
      ref={containerRef}
      className="pointer-events-none absolute inset-0 overflow-hidden z-[110]"
      aria-hidden="true"
    >
      {/* 1. Midground translucent pickled ginger petal (top-left) */}
      <div
        ref={(el) => {
          itemRefs.current[0] = el;
        }}
        className="absolute left-[14%] top-[24%] opacity-80"
      >
        <div style={{ filter: 'drop-shadow(0 14px 18px rgba(0,0,0,0.45))' }}>
          {renderAssetOrFallback(
            'ginger',
            'w-20 sm:w-24 lg:w-28 h-auto',
            <svg width="62" height="44" viewBox="0 0 62 44" fill="none">
              <path
                d="M 6 28 C 12 8, 38 2, 56 16 C 48 34, 22 42, 6 28 Z"
                fill="#FBCFE8"
                fillOpacity="0.82"
              />
              <path
                d="M 14 24 C 24 14, 38 12, 49 18"
                stroke="#FFF1F2"
                strokeWidth="1.2"
                strokeOpacity="0.65"
              />
            </svg>
          )}
        </div>
      </div>

      {/* 2. Foreground Shiso Leaf (bottom-left, blur(2px) depth-of-field) */}
      <div
        ref={(el) => {
          itemRefs.current[1] = el;
        }}
        className="absolute left-[19%] bottom-[22%] opacity-75"
      >
        <div style={{ filter: 'blur(2px) drop-shadow(0 20px 24px rgba(0,0,0,0.5))' }}>
          {renderAssetOrFallback(
            'shiso',
            'w-24 sm:w-28 lg:w-32 h-auto',
            <svg width="78" height="62" viewBox="0 0 78 62" fill="none">
              <path
                d="M 8 50 C 12 20, 42 4, 70 10 C 66 36, 40 58, 8 50 Z"
                fill="#1E5631"
              />
              <path
                d="M 12 47 C 32 34, 52 22, 66 13"
                stroke="#86EFAC"
                strokeWidth="1.3"
                strokeOpacity="0.55"
              />
            </svg>
          )}
        </div>
      </div>

      {/* 3. Midground toasted sesame cluster (top-right) */}
      <div
        ref={(el) => {
          itemRefs.current[2] = el;
        }}
        className="absolute right-[18%] top-[27%] opacity-85"
      >
        <div style={{ filter: 'drop-shadow(0 10px 12px rgba(0,0,0,0.45))' }}>
          {renderAssetOrFallback(
            'sesame',
            'w-20 sm:w-24 lg:w-28 h-auto',
            <svg width="58" height="48" viewBox="0 0 58 48" fill="none">
              <ellipse cx="14" cy="18" rx="6" ry="3" transform="rotate(-28 14 18)" fill="#F3E5AB" />
              <ellipse
                cx="34"
                cy="12"
                rx="5.5"
                ry="2.8"
                transform="rotate(18 34 12)"
                fill="#1C1917"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="0.6"
              />
              <ellipse cx="26" cy="30" rx="6.2" ry="3" transform="rotate(42 26 30)" fill="#E7D3A3" />
              <ellipse cx="44" cy="28" rx="4.8" ry="2.4" transform="rotate(-14 44 28)" fill="#F5E6C4" />
            </svg>
          )}
        </div>
      </div>

      {/* 4. Foreground Ikura Roe Pearl Trio (bottom-right, blur(2px) depth-of-field) */}
      <div
        ref={(el) => {
          itemRefs.current[3] = el;
        }}
        className="absolute right-[17%] bottom-[24%] opacity-80"
      >
        <div style={{ filter: 'blur(2px) drop-shadow(0 18px 22px rgba(0,0,0,0.55))' }}>
          {renderAssetOrFallback(
            'roe',
            'w-20 sm:w-24 lg:w-28 h-auto',
            <svg width="64" height="58" viewBox="0 0 64 58" fill="none">
              <circle cx="24" cy="24" r="13" fill="#EA580C" />
              <circle cx="19" cy="19" r="4" fill="rgba(255,255,255,0.72)" />
              <circle cx="43" cy="34" r="10" fill="#F97316" />
              <circle cx="39.5" cy="30.5" r="3" fill="rgba(255,255,255,0.68)" />
              <circle cx="22" cy="44" r="7.5" fill={accentColor} fillOpacity="0.88" />
              <circle cx="19.5" cy="41.5" r="2.2" fill="rgba(255,255,255,0.75)" />
            </svg>
          )}
        </div>
      </div>

      {/* 5. Sculpted fresh wasabi swirl accent (mid-left edge) */}
      <div
        ref={(el) => {
          itemRefs.current[4] = el;
        }}
        className="absolute left-[8%] top-[54%] hidden lg:block opacity-70"
      >
        <div style={{ filter: 'blur(1px) drop-shadow(0 14px 16px rgba(0,0,0,0.5))' }}>
          {renderAssetOrFallback(
            'wasabi',
            'w-16 sm:w-20 h-auto',
            <svg width="46" height="46" viewBox="0 0 46 46" fill="none">
              <path
                d="M 10 34 C 12 16, 22 8, 25 6 C 29 12, 37 22, 36 34 C 29 40, 16 40, 10 34 Z"
                fill="#65A30D"
              />
              <path
                d="M 18 30 C 20 20, 23 14, 25 12 C 27 16, 30 22, 29 30 Z"
                fill="#A3E635"
                fillOpacity="0.55"
              />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
};
