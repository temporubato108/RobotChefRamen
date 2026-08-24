import React from 'react';

interface PixelCookingPotProps {
  hasPot: boolean;
  waterLevel: number; // 0: none, 1: low, 2: mid, 3: full
  waterInPot: boolean;
  fireLit: boolean;
  isBoiling: boolean;
  ramenInPot: boolean;
  ramenState: 'none' | 'raw' | 'cooked' | 'overcooked' | 'burned' | 'soggy_counter';
  isBurned: boolean;
  size?: number | string;
  className?: string;
}

export const PixelCookingPot: React.FC<PixelCookingPotProps> = ({
  hasPot,
  waterInPot,
  fireLit,
  isBoiling,
  ramenInPot,
  ramenState,
  isBurned,
  size = '100%',
  className = '',
}) => {
  if (!hasPot) return null;

  // Determine Body & Rim Color Palette
  const getBodyColors = () => {
    if (isBurned) {
      return {
        outline: '#09090b',
        highlight: '#27272a',
        main: '#18181b',
        shade: '#09090b',
        deepShade: '#000000',
        rimLip: '#3f3f46',
        handle: '#18181b',
        handleShade: '#09090b',
      };
    }
    return {
      outline: '#0f172a',
      highlight: '#fef9c3',
      main: '#facc15',
      shade: '#ca8a04',
      deepShade: '#a16207',
      rimLip: '#fde047',
      handle: '#5c3a21',
      handleShade: '#3b2413',
    };
  };

  const colors = getBodyColors();

  // Determine Fluid / Soup Color Palette
  const isSpicyBroth = ramenInPot && (isBoiling || ramenState === 'cooked');
  const isSoggyWater = ramenInPot && waterInPot && !isBoiling && ramenState !== 'cooked';

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: 'auto', imageRendering: 'pixelated' }}
    >
      <svg
        viewBox="0 0 64 50"
        className="w-full h-full drop-shadow-2xl overflow-visible"
        style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
      >
        {/* ======================================================== */}
        {/* 1. STEAM PUFFS (When boiling or hot)                    */}
        {/* ======================================================== */}
        {(isBoiling || (ramenState === 'cooked' && !isBurned)) && (
          <g className="animate-steam opacity-85">
            {/* Left steam puff */}
            <rect x="18" y="2" width="2" height="3" fill="#ffffff" />
            <rect x="17" y="5" width="4" height="2" fill="#e2e8f0" />
            <rect x="19" y="1" width="3" height="2" fill="#ffffff" opacity="0.6" />

            {/* Center tall steam puff */}
            <rect x="31" y="0" width="3" height="4" fill="#ffffff" />
            <rect x="30" y="4" width="5" height="3" fill="#e2e8f0" />
            <rect x="32" y="7" width="3" height="2" fill="#ffffff" opacity="0.7" />

            {/* Right steam puff */}
            <rect x="44" y="2" width="3" height="3" fill="#ffffff" />
            <rect x="43" y="5" width="4" height="2" fill="#e2e8f0" />
          </g>
        )}

        {/* Smoke clouds when burned */}
        {isBurned && (
          <g className="animate-smoke-puff opacity-90">
            <rect x="20" y="0" width="8" height="6" fill="#18181b" />
            <rect x="36" y="2" width="10" height="7" fill="#09090b" />
            <rect x="28" y="5" width="12" height="6" fill="#27272a" />
          </g>
        )}

        {/* ======================================================== */}
        {/* 2. HANDLES (Left & Right Stepped Ear Handles)            */}
        {/* ======================================================== */}
        {/* Left Handle Outline */}
        <rect x="2" y="15" width="9" height="13" fill={colors.outline} />
        {/* Left Handle Cutout */}
        <rect x="5" y="18" width="4" height="7" fill="#000000" fillOpacity="0" />
        {/* Left Handle Wood Body */}
        <rect x="3" y="16" width="3" height="11" fill={colors.handle} />
        <rect x="3" y="16" width="1" height="11" fill={colors.handleShade} />
        <rect x="6" y="16" width="4" height="2" fill={colors.handle} />
        <rect x="6" y="25" width="4" height="2" fill={colors.handle} />

        {/* Right Handle Outline */}
        <rect x="53" y="15" width="9" height="13" fill={colors.outline} />
        {/* Right Handle Wood Body */}
        <rect x="58" y="16" width="3" height="11" fill={colors.handle} />
        <rect x="60" y="16" width="1" height="11" fill={colors.handleShade} />
        <rect x="54" y="16" width="4" height="2" fill={colors.handle} />
        <rect x="54" y="25" width="4" height="2" fill={colors.handle} />

        {/* ======================================================== */}
        {/* 3. POT MAIN BODY (Golden Aluminum Stepped Cylinder)     */}
        {/* ======================================================== */}
        {/* Outer Black Outline */}
        <rect x="10" y="12" width="44" height="26" fill={colors.outline} />
        {/* Stepped Bottom Outline */}
        <rect x="11" y="38" width="42" height="2" fill={colors.outline} />
        <rect x="13" y="40" width="38" height="2" fill={colors.outline} />
        <rect x="16" y="42" width="32" height="2" fill={colors.outline} />
        <rect x="20" y="44" width="24" height="2" fill={colors.outline} />
        <rect x="25" y="46" width="14" height="1" fill={colors.outline} />

        {/* Main Golden Pot Body Fill */}
        <rect x="11" y="13" width="42" height="25" fill={colors.main} />
        <rect x="12" y="38" width="40" height="2" fill={colors.main} />
        <rect x="14" y="40" width="36" height="2" fill={colors.main} />
        <rect x="17" y="42" width="30" height="2" fill={colors.main} />
        <rect x="21" y="44" width="22" height="2" fill={colors.main} />
        <rect x="26" y="45" width="12" height="1" fill={colors.main} />

        {/* Heat Glow on Bottom when Fire is Lit */}
        {fireLit && !isBurned && (
          <g className="animate-pulse opacity-90">
            <rect x="21" y="44" width="22" height="2" fill="#ea580c" />
            <rect x="26" y="45" width="12" height="1" fill="#f97316" />
          </g>
        )}

        {/* Left Highlight Vertical Stripe */}
        <rect x="14" y="13" width="4" height="25" fill={colors.highlight} />
        <rect x="15" y="38" width="3" height="3" fill={colors.highlight} />

        {/* Right Shade Vertical Stripes */}
        <rect x="44" y="13" width="5" height="25" fill={colors.shade} />
        <rect x="49" y="13" width="4" height="25" fill={colors.deepShade} />
        <rect x="42" y="38" width="6" height="3" fill={colors.shade} />

        {/* ======================================================== */}
        {/* 4. POT RIM (Top Lip)                                     */}
        {/* ======================================================== */}
        {/* Rim Outer Outline */}
        <rect x="18" y="7" width="28" height="1" fill={colors.outline} />
        <rect x="13" y="8" width="38" height="1" fill={colors.outline} />
        <rect x="10" y="9" width="44" height="1" fill={colors.outline} />
        <rect x="9" y="10" width="46" height="4" fill={colors.outline} />
        <rect x="10" y="14" width="44" height="1" fill={colors.outline} />
        <rect x="13" y="15" width="38" height="1" fill={colors.outline} />
        <rect x="18" y="16" width="28" height="1" fill={colors.outline} />

        {/* Rim Golden Lip Fill */}
        <rect x="19" y="8" width="26" height="1" fill={colors.rimLip} />
        <rect x="14" y="9" width="36" height="1" fill={colors.rimLip} />
        <rect x="10" y="10" width="44" height="1" fill={colors.highlight} />
        <rect x="10" y="11" width="44" height="2" fill={colors.main} />
        <rect x="10" y="13" width="44" height="1" fill={colors.shade} />
        <rect x="14" y="14" width="36" height="1" fill={colors.deepShade} />
        <rect x="19" y="15" width="26" height="1" fill={colors.deepShade} />

        {/* ======================================================== */}
        {/* 5. POT INTERIOR / FLUID / NOODLES CHAMBER               */}
        {/* ======================================================== */}
        {/* Empty Pot Dark Interior Floor */}
        <rect x="18" y="10" width="28" height="1" fill="#1e293b" />
        <rect x="14" y="11" width="36" height="3" fill="#0f172a" />
        <rect x="18" y="14" width="28" height="1" fill="#1e293b" />

        {/* --- WATER IN POT (Cold Water Filling) --- */}
        {waterInPot && !isSpicyBroth && !isSoggyWater && (
          <g>
            {/* Water Base Surface */}
            <rect x="18" y="10" width="28" height="1" fill="#38bdf8" />
            <rect x="14" y="11" width="36" height="3" fill="#0ea5e9" />
            <rect x="18" y="14" width="28" height="1" fill="#0284c7" />

            {/* Water Surface Glint / Highlight */}
            <rect x="19" y="10" width="6" height="1" fill="#e0f2fe" />
            <rect x="15" y="11" width="4" height="1" fill="#ffffff" />
            <rect x="21" y="11" width="2" height="1" fill="#ffffff" />

            {/* Boiling Water Bubbles */}
            {isBoiling && (
              <g className="animate-pulse">
                <rect x="22" y="11" width="2" height="2" fill="#ffffff" />
                <rect x="28" y="12" width="3" height="2" fill="#e0f2fe" />
                <rect x="36" y="11" width="2" height="2" fill="#ffffff" />
                <rect x="42" y="12" width="3" height="2" fill="#e0f2fe" />
                <rect x="32" y="10" width="2" height="1" fill="#ffffff" />
              </g>
            )}
          </g>
        )}

        {/* --- SOGGY NOODLES IN COLD WATER --- */}
        {isSoggyWater && (
          <g>
            {/* Murky Water Base */}
            <rect x="18" y="10" width="28" height="1" fill="#7dd3fc" />
            <rect x="14" y="11" width="36" height="3" fill="#38bdf8" />
            <rect x="18" y="14" width="28" height="1" fill="#0284c7" />

            {/* Swollen Pale Noodle Block */}
            <rect x="20" y="10" width="24" height="4" fill="#fef08a" />
            <rect x="22" y="11" width="20" height="2" fill="#fde047" />
            {/* Noodle texture grid */}
            <rect x="24" y="11" width="2" height="1" fill="#ca8a04" />
            <rect x="28" y="11" width="2" height="1" fill="#ca8a04" />
            <rect x="32" y="11" width="2" height="1" fill="#ca8a04" />
            <rect x="36" y="11" width="2" height="1" fill="#ca8a04" />
            <rect x="26" y="12" width="2" height="1" fill="#ca8a04" />
            <rect x="30" y="12" width="2" height="1" fill="#ca8a04" />
            <rect x="34" y="12" width="2" height="1" fill="#ca8a04" />
            <rect x="38" y="12" width="2" height="1" fill="#ca8a04" />
          </g>
        )}

        {/* --- COOKED / BOILING SPICY RAMEN BROTH & NOODLES --- */}
        {isSpicyBroth && (
          <g>
            {/* Rich Spicy Red Broth Base */}
            <rect x="18" y="10" width="28" height="1" fill="#ea580c" />
            <rect x="14" y="11" width="36" height="3" fill="#dc2626" />
            <rect x="18" y="14" width="28" height="1" fill="#991b1b" />

            {/* Wavy Noodle Strands Immersed in Broth */}
            <rect x="17" y="11" width="30" height="2" fill="#facc15" />
            <rect x="18" y="10" width="28" height="1" fill="#fde047" />
            {/* Red broth specks over noodles */}
            <rect x="20" y="11" width="2" height="1" fill="#dc2626" />
            <rect x="26" y="10" width="2" height="1" fill="#ea580c" />
            <rect x="32" y="11" width="2" height="1" fill="#dc2626" />
            <rect x="38" y="10" width="2" height="1" fill="#ea580c" />
            <rect x="43" y="11" width="2" height="1" fill="#dc2626" />

            {/* Boiling Foam Bubbles */}
            <g className="animate-pulse">
              <rect x="16" y="11" width="3" height="2" fill="#fef08a" />
              <rect x="23" y="10" width="2" height="2" fill="#ffffff" />
              <rect x="35" y="10" width="2" height="2" fill="#ffffff" />
              <rect x="45" y="11" width="2" height="2" fill="#fef08a" />
            </g>

            {/* Garnishes for Masterpiece Cooked Ramen */}
            {ramenState === 'cooked' && (
              <g className="animate-bounce-subtle">
                {/* 1. Green Scallion Flakes (대파 송송) */}
                <rect x="24" y="10" width="3" height="2" fill="#15803d" />
                <rect x="25" y="10" width="1" height="1" fill="#4ade80" />
                <rect x="28" y="12" width="2" height="2" fill="#15803d" />
                <rect x="29" y="12" width="1" height="1" fill="#4ade80" />

                {/* 2. Soft-Boiled Egg Slice (반숙 달걀) */}
                <rect x="32" y="9" width="6" height="4" fill="#ffffff" />
                <rect x="33" y="10" width="4" height="2" fill="#f59e0b" />
                <rect x="34" y="10" width="2" height="1" fill="#fbbf24" />

                {/* 3. Crispy Seaweed (김) */}
                <rect x="40" y="8" width="4" height="4" fill="#052e16" />
                <rect x="41" y="9" width="2" height="2" fill="#14532d" />

                {/* 4. Pink Naruto / Kamaboko */}
                <rect x="20" y="12" width="3" height="2" fill="#fb7185" />
                <rect x="21" y="12" width="1" height="1" fill="#ffffff" />
              </g>
            )}
          </g>
        )}

        {/* --- BURNT NOODLES IN BURNT POT --- */}
        {isBurned && ramenInPot && (
          <g>
            {/* Charred Black Noodle Block */}
            <rect x="18" y="10" width="28" height="4" fill="#09090b" />
            <rect x="21" y="11" width="22" height="2" fill="#18181b" />
            {/* Glowing red hot ember pixels */}
            <rect x="24" y="11" width="2" height="1" fill="#ef4444" className="animate-pulse" />
            <rect x="33" y="12" width="2" height="1" fill="#f97316" className="animate-pulse" />
            <rect x="39" y="11" width="1" height="1" fill="#eab308" />
          </g>
        )}

        {/* ======================================================== */}
        {/* 6. GLOOM LINES (라면이 불어버린 상황: 우측 상단 명암 먹선 세 줄) */}
        {/* ======================================================== */}
        {ramenState === 'overcooked' && (
          <g className="animate-gloom-lines drop-shadow-md">
            {/* Line 1 (Left line of the 3, x=43, height 18px) */}
            <rect x="43" y="-3" width="2" height="10" fill="#000000" />
            <rect x="43" y="7" width="2" height="4" fill="#18181b" />
            <rect x="43" y="11" width="2" height="3" fill="#3f3f46" />
            <rect x="43" y="14" width="2" height="2" fill="#71717a" opacity="0.7" />
            <rect x="43" y="-3" width="1" height="17" fill="#09090b" opacity="0.85" />
            <rect x="44" y="-3" width="1" height="14" fill="#27272a" opacity="0.65" />

            {/* Line 2 (Middle line of the 3, x=47, longest height 24px) */}
            <rect x="47" y="-7" width="2" height="13" fill="#000000" />
            <rect x="47" y="6" width="2" height="5" fill="#18181b" />
            <rect x="47" y="11" width="2" height="4" fill="#3f3f46" />
            <rect x="47" y="15" width="2" height="3" fill="#71717a" opacity="0.7" />
            <rect x="47" y="-7" width="1" height="23" fill="#09090b" opacity="0.85" />
            <rect x="48" y="-7" width="1" height="19" fill="#27272a" opacity="0.65" />

            {/* Line 3 (Right line of the 3, x=51, height 16px) */}
            <rect x="51" y="-1" width="2" height="8" fill="#000000" />
            <rect x="51" y="7" width="2" height="4" fill="#18181b" />
            <rect x="51" y="11" width="2" height="3" fill="#3f3f46" />
            <rect x="51" y="14" width="2" height="2" fill="#71717a" opacity="0.6" />
            <rect x="51" y="-1" width="1" height="15" fill="#09090b" opacity="0.85" />
            <rect x="52" y="-1" width="1" height="12" fill="#27272a" opacity="0.65" />
          </g>
        )}
      </svg>
    </div>
  );
};
