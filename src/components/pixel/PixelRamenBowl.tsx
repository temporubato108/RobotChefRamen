import React from 'react';

interface PixelRamenBowlProps {
  size?: number;
  isBoiling?: boolean;
  className?: string;
}

export const PixelRamenBowl: React.FC<PixelRamenBowlProps> = ({
  size = 240,
  isBoiling = true,
  className = '',
}) => {
  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size * 0.85 }}
    >
      {/* 48 x 40 True Integer Pixel Grid Ramen Bowl SVG */}
      <svg
        viewBox="0 0 48 40"
        className="w-full h-full drop-shadow-2xl"
        style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
      >
        {/* ========================================================= */}
        {/* 1. STEAM PIXEL PARTICLES (y=0 to y=8) */}
        {/* ========================================================= */}
        {isBoiling && (
          <g fill="#ffffff" opacity="0.85">
            {/* Steam Column Left */}
            <rect x="14" y="4" width="2" height="2" className="animate-ping" style={{ animationDelay: '0s' }} />
            <rect x="15" y="2" width="2" height="2" className="animate-ping" style={{ animationDelay: '0.2s' }} />
            <rect x="13" y="0" width="2" height="2" className="animate-ping" style={{ animationDelay: '0.4s' }} />

            {/* Steam Column Center */}
            <rect x="23" y="3" width="3" height="2" className="animate-ping" style={{ animationDelay: '0.1s' }} />
            <rect x="24" y="1" width="2" height="2" className="animate-ping" style={{ animationDelay: '0.3s' }} />

            {/* Steam Column Right */}
            <rect x="32" y="4" width="2" height="2" className="animate-ping" style={{ animationDelay: '0.2s' }} />
            <rect x="33" y="2" width="2" height="2" className="animate-ping" style={{ animationDelay: '0.4s' }} />
            <rect x="31" y="0" width="2" height="2" className="animate-ping" style={{ animationDelay: '0.6s' }} />
          </g>
        )}

        {/* ========================================================= */}
        {/* 2. CHOPSTICKS (y=8 to y=14) */}
        {/* ========================================================= */}
        {/* Chopstick 1 */}
        <rect x="8" y="9" width="32" height="1" fill="#b45309" />
        <rect x="7" y="9" width="1" height="1" fill="#111827" />
        <rect x="40" y="9" width="1" height="1" fill="#111827" />
        {/* Chopstick 2 */}
        <rect x="10" y="11" width="30" height="1" fill="#d97706" />
        <rect x="9" y="11" width="1" height="1" fill="#111827" />
        <rect x="40" y="11" width="1" height="1" fill="#111827" />

        {/* ========================================================= */}
        {/* 3. BOWL RIM & OUTER SILHOUETTE (y=12 to y=36) */}
        {/* ========================================================= */}
        {/* Bowl Outer Stepped Black Outline */}
        <rect x="4" y="13" width="40" height="1" fill="#111827" />
        <rect x="3" y="14" width="42" height="7" fill="#111827" />
        <rect x="4" y="21" width="40" height="4" fill="#111827" />
        <rect x="6" y="25" width="36" height="4" fill="#111827" />
        <rect x="9" y="29" width="30" height="3" fill="#111827" />
        <rect x="13" y="32" width="22" height="2" fill="#111827" />
        <rect x="16" y="34" width="16" height="3" fill="#111827" />

        {/* Bowl Red Exterior Body Fill */}
        <rect x="4" y="15" width="40" height="6" fill="#dc2626" />
        <rect x="5" y="21" width="38" height="4" fill="#dc2626" />
        <rect x="7" y="25" width="34" height="4" fill="#dc2626" />
        <rect x="10" y="29" width="28" height="3" fill="#b91c1c" />
        <rect x="14" y="32" width="20" height="2" fill="#991b1b" />
        <rect x="17" y="34" width="14" height="2" fill="#7f1d1d" />

        {/* Bowl Gold Pixel Key Pattern Band */}
        <rect x="6" y="18" width="36" height="1" fill="#fde047" />
        <rect x="8" y="17" width="2" height="3" fill="#fde047" />
        <rect x="14" y="17" width="2" height="3" fill="#fde047" />
        <rect x="20" y="17" width="2" height="3" fill="#fde047" />
        <rect x="26" y="17" width="2" height="3" fill="#fde047" />
        <rect x="32" y="17" width="2" height="3" fill="#fde047" />
        <rect x="38" y="17" width="2" height="3" fill="#fde047" />

        {/* ========================================================= */}
        {/* 4. RICH RED-ORANGE RAMEN BROTH & TOPPINGS (y=13 to y=20) */}
        {/* ========================================================= */}
        {/* Soup Base */}
        <rect x="6" y="14" width="36" height="4" fill="#ea580c" />
        <rect x="7" y="15" width="34" height="3" fill="#f97316" />

        {/* Seaweed Sheet (Nori) on left rim */}
        <rect x="7" y="10" width="6" height="6" fill="#111827" />
        <rect x="8" y="11" width="4" height="4" fill="#14532d" />
        <rect x="9" y="12" width="2" height="2" fill="#166534" />

        {/* Curly Noodle Pixels */}
        <g fill="#fde047">
          {/* Noodle Strand 1 */}
          <rect x="15" y="14" width="2" height="1" />
          <rect x="17" y="15" width="2" height="1" />
          <rect x="19" y="14" width="2" height="1" />
          <rect x="21" y="15" width="2" height="1" />
          <rect x="23" y="14" width="2" height="1" />
          <rect x="25" y="15" width="2" height="1" />
          {/* Noodle Strand 2 */}
          <rect x="14" y="16" width="3" height="1" />
          <rect x="18" y="16" width="3" height="1" fill="#facc15" />
          <rect x="22" y="16" width="3" height="1" />
          <rect x="26" y="16" width="3" height="1" fill="#facc15" />
        </g>

        {/* Soft-Boiled Egg Half (Ajitsuke Tamago) on Right */}
        <g transform="translate(28, 12)">
          {/* Egg White Outline & Body */}
          <rect x="1" y="0" width="8" height="6" fill="#111827" />
          <rect x="0" y="1" width="10" height="4" fill="#111827" />
          <rect x="1" y="1" width="8" height="4" fill="#ffffff" />
          <rect x="2" y="1" width="6" height="4" fill="#fef3c7" />
          {/* Golden Yolk */}
          <rect x="3" y="2" width="4" height="2" fill="#f59e0b" />
          <rect x="4" y="2" width="2" height="2" fill="#fbbf24" />
          <rect x="3" y="2" width="1" height="1" fill="#ffffff" />
        </g>

        {/* Narutomaki (Pink Swirl Fish Cake) */}
        <g transform="translate(14, 13)">
          <rect x="1" y="0" width="4" height="4" fill="#111827" />
          <rect x="0" y="1" width="6" height="2" fill="#111827" />
          <rect x="1" y="1" width="4" height="2" fill="#ffffff" />
          {/* Pink Swirl */}
          <rect x="2" y="1" width="2" height="1" fill="#f43f5e" />
          <rect x="3" y="2" width="1" height="1" fill="#f43f5e" />
        </g>

        {/* Green Scallion (Green Onion) Pixels */}
        <g fill="#22c55e">
          <rect x="21" y="13" width="2" height="1" />
          <rect x="24" y="14" width="1" height="2" />
          <rect x="18" y="15" width="2" height="1" />
          <rect x="26" y="15" width="1" height="1" />
          <rect x="39" y="14" width="2" height="1" />
        </g>

        {/* Boiling Bubbles */}
        {isBoiling && (
          <g fill="#fed7aa">
            <rect x="17" y="17" width="1" height="1" />
            <rect x="23" y="17" width="1" height="1" />
            <rect x="35" y="16" width="1" height="1" />
          </g>
        )}
      </svg>
    </div>
  );
};
