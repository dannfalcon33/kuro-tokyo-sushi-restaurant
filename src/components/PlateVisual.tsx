import React, { useEffect, useId, useState } from 'react';
import { SushiPlate } from '../data/plates';

interface PlateVisualProps {
  plate: SushiPlate;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  priority?: boolean;
}

const SIZE_CLASSES: Record<NonNullable<PlateVisualProps['size']>, string> = {
  sm: 'w-48 sm:w-56 md:w-64 lg:w-72',
  md: 'w-68 md:w-84',
  lg: 'w-[340px] sm:w-[430px] lg:w-[530px] xl:w-[600px]',
  xl: 'w-[380px] sm:w-[490px] lg:w-[600px] xl:w-[680px]',
};

/**
 * High-craft 2.5D top-angled (35 deg) transparent cutout ceramic platter.
 * Swaps automatically to a transparent PNG/WebP <img> when `plate.imageSrc` is provided.
 */
export const PlateVisual: React.FC<PlateVisualProps> = ({
  plate,
  className = '',
  size = 'lg',
  priority = false,
}) => {
  const rawId = useId();
  const uid = rawId.replace(/:/g, '');
  const p = plate.palette;
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [plate.imageSrc]);

  if (plate.imageSrc && !imgFailed) {
    return (
      <div
        className={`relative select-none pointer-events-none ${SIZE_CLASSES[size]} ${className}`}
      >
        <img
          src={plate.imageSrc}
          alt={plate.dishName}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
          onError={() => setImgFailed(true)}
          className="w-full h-auto object-contain select-none pointer-events-none"
          style={{ filter: 'drop-shadow(0 30px 35px rgba(0,0,0,0.55))' }}
        />
      </div>
    );
  }

  // Reusable Nigiri piece renderer
  const renderNigiri = (
    x: number,
    y: number,
    rot: number,
    scale: number,
    topGradId: string,
    stripeColor: string,
    options?: {
      noriBelt?: boolean;
      roeCluster?: boolean;
      roeColor?: string;
      searMarks?: boolean;
      goldLeaf?: boolean;
      shariColor?: string;
      scallion?: boolean;
      caviarTop?: boolean;
    }
  ) => {
    const shariFill = options?.shariColor ?? '#F4EFE6';
    return (
      <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
        {/* Soft piece contact shadow */}
        <ellipse cx="4" cy="18" rx="52" ry="18" fill="rgba(0,0,0,0.48)" filter={`url(#softBlur-${uid})`} />
        {/* Sculpted Shari (rice cushion) */}
        <path
          d="M -38 8 C -38 -4, 38 -4, 38 8 C 38 20, 22 25, 0 25 C -22 25, -38 20, -38 8 Z"
          fill={shariFill}
        />
        {/* Rice grain micro-texture */}
        <ellipse cx="-16" cy="15" rx="4" ry="2" fill="rgba(0,0,0,0.08)" />
        <ellipse cx="14" cy="17" rx="4.5" ry="2" fill="rgba(0,0,0,0.08)" />
        <ellipse cx="0" cy="19" rx="5" ry="2" fill="rgba(0,0,0,0.06)" />

        {/* Draped Neta (fish slice) */}
        <path
          d="M -52 5 C -50 -14, -22 -24, 2 -23 C 28 -22, 50 -11, 53 4 C 54 14, 35 16, 2 14 C -28 12, -53 15, -52 5 Z"
          fill={`url(#${topGradId})`}
        />
        {/* Bottom bevel of fish slice */}
        <path
          d="M -51 6 C -30 14, 25 14, 52 5 C 50 12, 26 17, 0 16 C -26 15, -48 13, -51 6 Z"
          fill="rgba(0,0,0,0.22)"
        />

        {/* Marbling / fat striping */}
        <path
          d="M -34 -7 C -24 -12, -16 -5, -10 8"
          stroke={stripeColor}
          strokeWidth="2.2"
          strokeLinecap="round"
          fill="none"
          opacity="0.52"
        />
        <path
          d="M -14 -16 C -4 -17, 4 -6, 10 10"
          stroke={stripeColor}
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
          opacity="0.58"
        />
        <path
          d="M 8 -18 C 18 -14, 25 -4, 31 8"
          stroke={stripeColor}
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
          opacity="0.48"
        />
        <path
          d="M 28 -13 C 36 -8, 41 0, 44 6"
          stroke={stripeColor}
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
          opacity="0.38"
        />

        {/* Binchotan charcoal sear marks */}
        {options?.searMarks && (
          <g opacity="0.65">
            <path d="M -28 -14 L -18 5" stroke="#1E1410" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M -6 -19 L 4 8" stroke="#1E1410" strokeWidth="3.6" strokeLinecap="round" />
            <path d="M 16 -17 L 26 7" stroke="#1E1410" strokeWidth="3" strokeLinecap="round" />
          </g>
        )}

        {/* Glossy soy-glaze specular highlight */}
        <path
          d="M -32 -12 C -14 -20, 12 -19, 32 -10 C 14 -13, -12 -13, -32 -12 Z"
          fill="rgba(255,255,255,0.42)"
        />
        <ellipse cx="-10" cy="-12" rx="14" ry="3.2" fill="rgba(255,255,255,0.28)" transform="rotate(-5)" />

        {/* Crisp Nori belt */}
        {options?.noriBelt && (
          <path
            d="M -11 -22 C -4 -23, 5 -23, 12 -22 L 10 23 C 4 24, -4 24, -10 23 Z"
            fill="#111915"
            stroke="#24352B"
            strokeWidth="0.8"
          />
        )}

        {/* Ikura / Roe pearls */}
        {options?.roeCluster && (
          <g>
            {[
              [-8, -12, 4.4],
              [0, -14, 4.6],
              [8, -11, 4.2],
              [-3, -7, 4.3],
              [5, -6, 4.1],
              [-11, -7, 3.8],
            ].map(([rx, ry, r], i) => (
              <g key={i}>
                <circle cx={rx} cy={ry} r={r} fill={options.roeColor ?? p.roeColor} />
                <circle cx={rx - 1.3} cy={ry - 1.4} r={r * 0.34} fill="rgba(255,255,255,0.75)" />
              </g>
            ))}
          </g>
        )}

        {/* Black caviar pearl mound */}
        {options?.caviarTop && (
          <g>
            {[
              [-7, -11, 2.7],
              [-2, -13, 2.9],
              [4, -12, 2.7],
              [8, -9, 2.5],
              [-4, -8, 2.6],
              [2, -8, 2.8],
              [0, -10, 2.7],
            ].map(([cx, cy, r], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r={r} fill="#14171F" />
                <circle cx={cx - 0.8} cy={cy - 0.9} r={r * 0.35} fill="rgba(255,255,255,0.65)" />
              </g>
            ))}
          </g>
        )}

        {/* 24k Gold Leaf flake */}
        {options?.goldLeaf && (
          <path
            d="M -6 -14 L 4 -17 L 9 -11 L 1 -6 L -8 -9 Z"
            fill={`url(#goldGrad-${uid})`}
            opacity="0.95"
          />
        )}

        {/* Micro scallion rings */}
        {options?.scallion && (
          <g>
            <ellipse cx="-5" cy="-10" rx="4.2" ry="2.6" fill="none" stroke="#86EFAC" strokeWidth="1.8" />
            <ellipse cx="4" cy="-12" rx="3.8" ry="2.3" fill="none" stroke="#4ADE80" strokeWidth="1.6" />
          </g>
        )}
      </g>
    );
  };

  // Reusable Maki Roll piece renderer
  const renderMaki = (
    x: number,
    y: number,
    scale: number,
    outerColor: string,
    riceColor: string,
    corePrimary: string,
    coreSecondary: string,
    sesame?: boolean
  ) => (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <ellipse cx="3" cy="20" rx="29" ry="15" fill="rgba(0,0,0,0.46)" filter={`url(#softBlur-${uid})`} />
      {/* Cylinder side wall */}
      <path
        d="M -27 -2 L -27 12 C -27 22, 27 22, 27 12 L 27 -2 Z"
        fill={outerColor}
      />
      {/* Top face */}
      <ellipse cx="0" cy="-2" rx="27" ry="16" fill={outerColor} />
      {/* Rice ring */}
      <ellipse cx="0" cy="-2" rx="23" ry="13.5" fill={riceColor} />
      {/* Inner nori wrap */}
      <ellipse cx="0" cy="-2" rx="13.5" ry="8" fill="#131D16" />
      {/* Center fillings */}
      <ellipse cx="-3.5" cy="-2.5" rx="6.5" ry="4.2" fill={corePrimary} />
      <ellipse cx="4.5" cy="-1.2" rx="5.5" ry="3.6" fill={coreSecondary} />
      {/* Glossy highlight on filling */}
      <ellipse cx="-4.5" cy="-3.8" rx="3" ry="1.2" fill="rgba(255,255,255,0.45)" />
      {/* Sesame specks */}
      {sesame && (
        <g fill="#E7D8B9" opacity="0.85">
          <ellipse cx="-15" cy="5" rx="1.6" ry="0.9" transform="rotate(20 -15 5)" />
          <ellipse cx="14" cy="4" rx="1.6" ry="0.9" transform="rotate(-15 14 4)" />
          <ellipse cx="2" cy="10" rx="1.7" ry="0.9" />
          <ellipse cx="-18" cy="-4" rx="1.5" ry="0.8" transform="rotate(-25 -18 -4)" />
          <ellipse cx="17" cy="-5" rx="1.5" ry="0.8" transform="rotate(30 17 -5)" />
        </g>
      )}
    </g>
  );

  // Reusable Gunkan (Battleship roll with Uni or Roe)
  const renderGunkan = (
    x: number,
    y: number,
    rot: number,
    scale: number,
    toppingType: 'uni' | 'roe' | 'tartare',
    goldLeaf?: boolean
  ) => (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      <ellipse cx="4" cy="25" rx="34" ry="16" fill="rgba(0,0,0,0.52)" filter={`url(#softBlur-${uid})`} />
      {/* Nori tall skirt */}
      <path
        d="M -32 -8 L -30 14 C -28 26, 28 26, 30 14 L 32 -8 Z"
        fill="#0F1713"
        stroke="#223229"
        strokeWidth="0.9"
      />
      {/* Subtle nori sheen */}
      <path d="M -20 -4 L -18 18" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
      {/* Top cavity rim */}
      <ellipse cx="0" cy="-8" rx="32" ry="17" fill="#17231C" />
      <ellipse cx="0" cy="-8" rx="28" ry="14" fill="#F2ECE1" />

      {toppingType === 'uni' && (
        <g>
          {/* Lush saffron uni tongues */}
          <path
            d="M -23 -8 C -20 -20, -4 -22, 4 -15 C 14 -21, 26 -16, 24 -6 C 22 4, 6 7, -4 3 C -16 6, -26 0, -23 -8 Z"
            fill={`url(#uniGrad-${uid})`}
          />
          <path
            d="M -15 -11 C -8 -18, 8 -18, 15 -10 C 8 -5, -8 -5, -15 -11 Z"
            fill="#FBBF24"
            opacity="0.7"
          />
          {/* Uni granular texture dots */}
          {[-14, -7, 0, 7, 14, -10, -2, 6, 11].map((dx, i) => (
            <circle
              key={i}
              cx={dx}
              cy={i < 5 ? -10 : -5}
              r="1.4"
              fill="#B45309"
              opacity="0.4"
            />
          ))}
          <ellipse cx="-6" cy="-14" rx="8" ry="2.2" fill="rgba(255,255,255,0.45)" />
        </g>
      )}

      {toppingType === 'roe' && (
        <g>
          {[
            [-16, -9], [-9, -13], [-1, -14], [8, -13], [16, -9],
            [-12, -4], [-4, -7], [4, -7], [12, -4],
            [-6, -1], [2, -1], [9, -2], [-1, -10],
          ].map(([rx, ry], i) => (
            <g key={i}>
              <circle cx={rx} cy={ry} r="4.8" fill={p.roeColor} />
              <circle cx={rx - 1.5} cy={ry - 1.6} r="1.5" fill="rgba(255,255,255,0.78)" />
            </g>
          ))}
        </g>
      )}

      {toppingType === 'tartare' && (
        <g>
          <ellipse cx="0" cy="-9" rx="24" ry="12" fill="#C82841" />
          <ellipse cx="-6" cy="-12" rx="11" ry="5.5" fill="#E85A70" opacity="0.8" />
          <ellipse cx="8" cy="-8" rx="9" ry="4.5" fill="#A1162B" opacity="0.75" />
          {/* Scallion rings on top */}
          <ellipse cx="-4" cy="-11" rx="4" ry="2.2" fill="none" stroke="#86EFAC" strokeWidth="1.8" />
          <ellipse cx="5" cy="-9" rx="3.5" ry="2" fill="none" stroke="#4ADE80" strokeWidth="1.6" />
        </g>
      )}

      {goldLeaf && (
        <path
          d="M -5 -16 L 6 -19 L 11 -11 L 2 -7 L -8 -10 Z"
          fill={`url(#goldGrad-${uid})`}
        />
      )}
    </g>
  );

  // Reusable Tiger Prawn (Kuruma Ebi) Nigiri for Tokyo dish
  const renderEbi = (x: number, y: number, rot: number, scale: number) => (
    <g transform={`translate(${x}, ${y}) rotate(${rot}) scale(${scale})`}>
      <ellipse cx="4" cy="17" rx="50" ry="16" fill="rgba(0,0,0,0.46)" filter={`url(#softBlur-${uid})`} />
      {/* Tail fan */}
      <path d="M 38 0 L 62 -11 L 58 2 L 64 11 L 38 6 Z" fill="#DC2626" />
      <path d="M 40 2 L 58 -6" stroke="#FCA5A5" strokeWidth="1.4" opacity="0.7" />
      <path d="M 40 3 L 58 7" stroke="#FCA5A5" strokeWidth="1.4" opacity="0.7" />
      {/* Prawn body */}
      <path
        d="M -46 6 C -44 -14, -18 -21, 6 -18 C 28 -15, 44 -6, 46 4 C 44 13, 20 15, -4 14 C -28 13, -47 13, -46 6 Z"
        fill="#FFF5EE"
      />
      {/* Vibrant coral prawn stripes */}
      <path d="M -34 -9 C -26 -14, -18 -6, -15 11" stroke="#EA580C" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M -12 -16 C -4 -17, 4 -7, 7 12" stroke="#EF4444" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M 10 -15 C 18 -13, 24 -4, 27 10" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M 28 -10 C 34 -7, 38 0, 40 7" stroke="#DC2626" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {/* Specular shine */}
      <path d="M -28 -10 C -8 -16, 14 -14, 30 -6" stroke="rgba(255,255,255,0.55)" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    </g>
  );

  // Dish-specific sushi choreography
  const renderDishComposition = () => {
    switch (plate.styleVariant) {
      case 'salmon':
        return (
          <g>
            {/* Three fanned King Salmon nigiri */}
            {renderNigiri(210, 178, -22, 1.05, `fishPrimary-${uid}`, p.fishStripe, {
              searMarks: true,
              roeCluster: true,
              roeColor: '#FF4E1A',
            })}
            {renderNigiri(292, 198, -16, 1.12, `fishSecondary-${uid}`, p.fishStripe, {
              roeCluster: true,
              roeColor: '#FF4E1A',
              scallion: true,
            })}
            {renderNigiri(354, 244, -8, 1.04, `fishPrimary-${uid}`, p.fishStripe, {
              searMarks: true,
              goldLeaf: true,
            })}
            {/* Two Salmon-Avocado Uramaki rolls */}
            {renderMaki(175, 256, 1.02, '#F4EFE6', '#F4EFE6', '#F27438', '#65A30D', true)}
            {renderMaki(242, 278, 1.04, '#F4EFE6', '#F4EFE6', '#FF8E53', '#65A30D', true)}
            {/* Ikura Gunkan highlight */}
            {renderGunkan(358, 168, 12, 0.92, 'roe')}
          </g>
        );

      case 'crimson':
        return (
          <g>
            {/* Akami (deep ruby) */}
            {renderNigiri(205, 178, -24, 1.06, `fishPrimary-${uid}`, '#F43F5E', {
              scallion: true,
            })}
            {/* Chutoro (medium marbled) */}
            {renderNigiri(286, 206, -15, 1.14, `fishSecondary-${uid}`, p.fishStripe, {
              caviarTop: true,
            })}
            {/* Otoro (fatty snow-marbled belly) */}
            {renderNigiri(348, 254, -8, 1.08, `otoroGrad-${uid}`, '#FFF1F2', {
              searMarks: true,
              goldLeaf: true,
            })}
            {/* Negitoro Gunkan */}
            {renderGunkan(194, 260, -10, 1.0, 'tartare')}
            {/* Tekka Maki pair */}
            {renderMaki(358, 174, 0.98, '#121B16', '#F5EFE6', '#B81D38', '#E11D48', false)}
            {renderMaki(264, 286, 0.96, '#121B16', '#F5EFE6', '#B81D38', '#FB7185', false)}
          </g>
        );

      case 'emerald':
        return (
          <g>
            {/* Wild Madai (pearlescent white sea bream) nigiri */}
            {renderNigiri(210, 176, -20, 1.06, `madaiGrad-${uid}`, '#FFFFFF', {
              scallion: true,
            })}
            {/* Avocado-draped signature nigiri */}
            {renderNigiri(294, 202, -14, 1.12, `fishPrimary-${uid}`, p.fishStripe, {
              noriBelt: true,
              caviarTop: true,
            })}
            {renderNigiri(350, 250, -6, 1.05, `madaiGrad-${uid}`, '#ECFCCB', {
              goldLeaf: true,
            })}
            {/* Three Emerald Uramaki rolls */}
            {renderMaki(172, 252, 1.0, '#4D7C0F', '#F4EFE6', '#A3E635', '#FDE68A', true)}
            {renderMaki(238, 280, 1.04, '#4D7C0F', '#F4EFE6', '#65A30D', '#FDBA74', true)}
            {renderMaki(360, 172, 0.96, '#14532D', '#F4EFE6', '#86EFAC', '#F4EFE6', true)}
          </g>
        );

      case 'golden':
        return (
          <g>
            {/* Two Crowned Bafun Uni Gunkan with 24k gold leaf */}
            {renderGunkan(222, 190, -14, 1.12, 'uni', true)}
            {renderGunkan(316, 184, 10, 1.1, 'uni', true)}
            {/* Golden Tamago castella nigiri with nori belt */}
            {renderNigiri(282, 258, -10, 1.1, `fishSecondary-${uid}`, '#FEF9C3', {
              noriBelt: true,
              goldLeaf: true,
            })}
            {/* Hokkaido Scallop nigiri with caviar */}
            {renderNigiri(192, 266, 16, 1.0, `madaiGrad-${uid}`, '#FFFBEB', {
              caviarTop: true,
            })}
            {/* Golden Uni & Ikura nigiri */}
            {renderNigiri(364, 242, -22, 0.98, `fishPrimary-${uid}`, '#FEF08A', {
              roeCluster: true,
              roeColor: '#F59E0B',
            })}
          </g>
        );

      case 'midnight':
        return (
          <g>
            {/* Charred Nodoguro nigiri over dark charcoal/kuro shari */}
            {renderNigiri(212, 178, -22, 1.08, `fishPrimary-${uid}`, '#475569', {
              searMarks: true,
              caviarTop: true,
              shariColor: '#292D36',
            })}
            {renderNigiri(294, 206, -14, 1.14, `fishSecondary-${uid}`, '#334155', {
              searMarks: true,
              goldLeaf: true,
              shariColor: '#292D36',
            })}
            {renderNigiri(354, 252, -8, 1.05, `fishPrimary-${uid}`, '#64748B', {
              caviarTop: true,
              shariColor: '#292D36',
            })}
            {/* Squid-ink Kuro-Shari Maki with white sesame */}
            {renderMaki(178, 256, 1.04, '#111318', '#232730', '#E2E8F0', '#94A3B8', true)}
            {renderMaki(248, 282, 1.04, '#111318', '#232730', '#CBD5E1', '#F8FAFC', true)}
            {renderGunkan(358, 170, 12, 0.95, 'roe')}
          </g>
        );

      case 'tokyo':
      default:
        return (
          <g>
            {/* Kuruma Ebi Tiger Prawn centerpiece */}
            {renderEbi(284, 198, -14, 1.14)}
            {/* Ruby Otoro */}
            {renderNigiri(198, 182, -24, 1.02, `fishPrimary-${uid}`, '#FFE4E6', {
              caviarTop: true,
            })}
            {/* Bafun Uni Gunkan */}
            {renderGunkan(362, 172, 14, 1.0, 'uni', true)}
            {/* Golden Tamago with nori belt */}
            {renderNigiri(350, 252, -10, 1.02, `fishSecondary-${uid}`, '#FEF3C7', {
              noriBelt: true,
            })}
            {/* Silver Kohada / Madai */}
            {renderNigiri(246, 274, -6, 1.02, `madaiGrad-${uid}`, '#94A3B8', {
              scallion: true,
            })}
            {/* Crisp Tekka Maki */}
            {renderMaki(168, 252, 0.96, '#0F172A', '#F8FAFC', '#E11D48', '#F59E0B', true)}
          </g>
        );
    }
  };

  return (
    <div
      className={`relative select-none pointer-events-none ${SIZE_CLASSES[size]} ${className}`}
      style={{ filter: 'drop-shadow(0 30px 35px rgba(0,0,0,0.55))' }}
    >
      <svg
        viewBox="0 0 560 430"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`${plate.dishName} ceramic platter`}
      >
        <defs>
          {/* Soft Gaussian blur for contact shadows */}
          <filter id={`softBlur-${uid}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4.5" />
          </filter>

          {/* Ceramic rim vertical skirt */}
          <linearGradient id={`rimSkirt-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={p.ceramicInner} />
            <stop offset="28%" stopColor={p.ceramicRim} />
            <stop offset="55%" stopColor={p.ceramicBase} />
            <stop offset="82%" stopColor={p.ceramicRim} />
            <stop offset="100%" stopColor="#09090B" />
          </linearGradient>

          {/* Ceramic platter glazed top surface */}
          <radialGradient id={`ceramicTop-${uid}`} cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor={p.ceramicHighlight} stopOpacity="0.85" />
            <stop offset="32%" stopColor={p.ceramicRim} />
            <stop offset="72%" stopColor={p.ceramicBase} />
            <stop offset="100%" stopColor={p.ceramicInner} />
          </radialGradient>

          {/* Inner recessed ceramic well */}
          <radialGradient id={`ceramicWell-${uid}`} cx="58%" cy="62%" r="65%">
            <stop offset="0%" stopColor={p.ceramicBase} />
            <stop offset="68%" stopColor={p.ceramicInner} />
            <stop offset="100%" stopColor="#08080A" />
          </radialGradient>

          {/* Rim specular sheen */}
          <linearGradient id={`rimSheen-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
            <stop offset="35%" stopColor="#FFFFFF" stopOpacity="0.06" />
            <stop offset="70%" stopColor="#FFFFFF" stopOpacity="0" />
            <stop offset="100%" stopColor={p.garnishAccent} stopOpacity="0.18" />
          </linearGradient>

          {/* Bamboo / Shiso leaf gradient */}
          <linearGradient id={`leafGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.leafColor} />
            <stop offset="55%" stopColor={p.leafDark} />
            <stop offset="100%" stopColor="#0D2212" />
          </linearGradient>

          {/* Fish primary gradient */}
          <linearGradient id={`fishPrimary-${uid}`} x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stopColor={p.fishSecondary} />
            <stop offset="52%" stopColor={p.fishPrimary} />
            <stop offset="100%" stopColor={p.fishPrimary} stopOpacity="0.85" />
          </linearGradient>

          {/* Fish secondary gradient */}
          <linearGradient id={`fishSecondary-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={p.fishStripe} />
            <stop offset="35%" stopColor={p.fishSecondary} />
            <stop offset="100%" stopColor={p.fishPrimary} />
          </linearGradient>

          {/* Silky pink Otoro gradient */}
          <linearGradient id={`otoroGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE4E9" />
            <stop offset="45%" stopColor="#F48CA0" />
            <stop offset="100%" stopColor="#C83E5B" />
          </linearGradient>

          {/* Translucent Madai / Scallop gradient */}
          <linearGradient id={`madaiGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#F3EFEA" />
            <stop offset="100%" stopColor="#D6CFC7" />
          </linearGradient>

          {/* Saffron Uni gradient */}
          <linearGradient id={`uniGrad-${uid}`} x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="45%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>

          {/* 24k Gold Leaf gradient */}
          <linearGradient id={`goldGrad-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="50%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#CA8A04" />
          </linearGradient>
        </defs>

        {/* 1. Soft under-foot ambient contact shadow */}
        <ellipse
          cx="280"
          cy="266"
          rx="224"
          ry="132"
          fill="rgba(0,0,0,0.42)"
          filter={`url(#softBlur-${uid})`}
        />

        {/* 2. 3D Ceramic Plate Skirt (gives physical stoneware thickness) */}
        <ellipse cx="280" cy="236" rx="242" ry="148" fill={`url(#rimSkirt-${uid})`} />

        {/* 3. Ceramic Plate Top Rim */}
        <ellipse cx="280" cy="220" rx="244" ry="148" fill={`url(#ceramicTop-${uid})`} />

        {/* Outer bevel catchlight ring */}
        <ellipse
          cx="280"
          cy="220"
          rx="243"
          ry="147"
          stroke={`url(#rimSheen-${uid})`}
          strokeWidth="2.4"
        />

        {/* Subtle artisan potter's wheel concentric glaze rings */}
        <ellipse
          cx="280"
          cy="221"
          rx="222"
          ry="134"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="1"
        />
        <ellipse
          cx="280"
          cy="222"
          rx="204"
          ry="122"
          stroke="rgba(0,0,0,0.28)"
          strokeWidth="1.5"
        />

        {/* 4. Inner Recessed Ceramic Well */}
        <ellipse cx="280" cy="223" rx="194" ry="115" fill={`url(#ceramicWell-${uid})`} />
        <ellipse
          cx="280"
          cy="223"
          rx="194"
          ry="115"
          stroke="rgba(255,255,255,0.06)"
          strokeWidth="1"
        />

        {/* Subtle ceramic glaze mineral speckles */}
        <g fill={p.garnishAccent} opacity="0.16">
          <circle cx="114" cy="194" r="1.4" />
          <circle cx="132" cy="272" r="1.1" />
          <circle cx="445" cy="186" r="1.5" />
          <circle cx="422" cy="296" r="1.2" />
          <circle cx="290" cy="96" r="1.3" />
          <circle cx="332" cy="348" r="1.2" />
          <circle cx="182" cy="116" r="1" />
          <circle cx="468" cy="236" r="1.3" />
        </g>

        {/* 5. Diagonal Bamboo / Shiso Leaf Bed */}
        <g transform="translate(274, 224) rotate(-18)">
          <path
            d="M -168 4 C -118 -46, 86 -54, 168 -4 C 110 48, -94 56, -168 4 Z"
            fill="rgba(0,0,0,0.34)"
            transform="translate(4, 9)"
            filter={`url(#softBlur-${uid})`}
          />
          <path
            d="M -168 4 C -118 -46, 86 -54, 168 -4 C 110 48, -94 56, -168 4 Z"
            fill={`url(#leafGrad-${uid})`}
          />
          {/* Leaf spine & delicate veins */}
          <path
            d="M -162 4 C -54 -4, 54 -6, 160 -4"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1.4"
            fill="none"
          />
          {[-105, -60, -15, 30, 75, 115].map((vx, idx) => (
            <g key={idx} stroke="rgba(255,255,255,0.09)" strokeWidth="0.9">
              <path d={`M ${vx} 0 L ${vx + 18} -24`} />
              <path d={`M ${vx} 0 L ${vx + 16} 26`} />
            </g>
          ))}
        </g>

        {/* 6. Dish-Specific Artisanal Sushi Pieces */}
        {renderDishComposition()}

        {/* 7. Edge Garnishes: Pickled Ginger (Gari) Curls & Fresh Wasabi Mound */}
        {/* Pickled ginger petals at bottom-right well */}
        <g transform="translate(418, 266) rotate(-12)">
          <ellipse cx="2" cy="10" rx="22" ry="10" fill="rgba(0,0,0,0.35)" filter={`url(#softBlur-${uid})`} />
          <path
            d="M -18 4 C -14 -8, 2 -12, 16 -4 C 10 8, -8 12, -18 4 Z"
            fill="#FBCFE8"
            opacity="0.88"
          />
          <path
            d="M -10 -2 C -4 -12, 12 -10, 20 0 C 12 10, -4 10, -10 -2 Z"
            fill="#F9A8D4"
            opacity="0.85"
          />
          <path
            d="M -6 0 C 0 -6, 8 -5, 14 0"
            stroke="rgba(255,255,255,0.5)"
            strokeWidth="1"
            fill="none"
          />
        </g>

        {/* Grated fresh Izu wasabi mound */}
        <g transform="translate(432, 234)">
          <ellipse cx="1" cy="7" rx="13" ry="6.5" fill="rgba(0,0,0,0.38)" filter={`url(#softBlur-${uid})`} />
          <path
            d="M -12 4 C -10 -7, -2 -12, 1 -13 C 4 -12, 11 -6, 12 4 C 8 9, -8 9, -12 4 Z"
            fill="#65A30D"
          />
          <path
            d="M -6 2 C -4 -5, 0 -9, 1 -10 C 3 -8, 6 -4, 7 2 Z"
            fill="#84CC16"
            opacity="0.7"
          />
        </g>

        {/* 8. Subtle Top Rim Specular Highlight Arc */}
        <path
          d="M 86 154 C 148 94, 344 68, 456 126"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
};
