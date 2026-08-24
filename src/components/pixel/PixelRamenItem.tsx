import React from 'react';

interface PixelRamenItemProps {
  state?: 'raw' | 'burned' | 'cooking';
  showSoupPack?: boolean;
  size?: number | string;
  className?: string;
}

export const PixelRamenItem: React.FC<PixelRamenItemProps> = ({
  state = 'raw',
  showSoupPack = true,
  size = 140,
  className = '',
}) => {
  const isBurned = state === 'burned';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: 'auto', imageRendering: 'pixelated' }}
    >
      <svg
        viewBox="0 0 40 32"
        className="w-full h-full drop-shadow-md overflow-visible"
        style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
      >
        {/* ======================================================== */}
        {/* 1. NOODLE BRICK (Square Stepped Noodle Block)            */}
        {/* ======================================================== */}
        {/* Outline */}
        <rect x="2" y="5" width="22" height="22" fill={isBurned ? '#09090b' : '#111827'} />

        {/* Noodle Block Body */}
        <rect
          x="3"
          y="6"
          width="20"
          height="20"
          fill={isBurned ? '#18181b' : '#facc15'}
        />

        {/* Highlight / Shading */}
        {!isBurned ? (
          <>
            {/* Top/Left Highlight */}
            <rect x="3" y="6" width="20" height="2" fill="#fef08a" />
            <rect x="3" y="8" width="2" height="18" fill="#fef08a" />

            {/* Wavy Noodle Strands Texture */}
            <rect x="6" y="9" width="3" height="2" fill="#ca8a04" />
            <rect x="11" y="9" width="3" height="2" fill="#ca8a04" />
            <rect x="16" y="9" width="3" height="2" fill="#ca8a04" />

            <rect x="8" y="13" width="3" height="2" fill="#ca8a04" />
            <rect x="13" y="13" width="3" height="2" fill="#ca8a04" />
            <rect x="18" y="13" width="3" height="2" fill="#ca8a04" />

            <rect x="6" y="17" width="3" height="2" fill="#ca8a04" />
            <rect x="11" y="17" width="3" height="2" fill="#ca8a04" />
            <rect x="16" y="17" width="3" height="2" fill="#ca8a04" />

            <rect x="8" y="21" width="3" height="2" fill="#ca8a04" />
            <rect x="13" y="21" width="3" height="2" fill="#ca8a04" />
            <rect x="18" y="21" width="3" height="2" fill="#ca8a04" />

            {/* Bottom/Right Shade */}
            <rect x="3" y="24" width="20" height="2" fill="#a16207" />
            <rect x="21" y="6" width="2" height="20" fill="#a16207" />
          </>
        ) : (
          <>
            {/* Burnt Texture with glowing embers */}
            <rect x="5" y="8" width="4" height="3" fill="#27272a" />
            <rect x="12" y="11" width="5" height="4" fill="#09090b" />
            <rect x="7" y="16" width="6" height="3" fill="#27272a" />
            <rect x="15" y="18" width="4" height="3" fill="#09090b" />

            {/* Red/Orange Ember Sparkles */}
            <rect x="8" y="10" width="2" height="1" fill="#ef4444" className="animate-pulse" />
            <rect x="14" y="15" width="2" height="1" fill="#f97316" className="animate-pulse" />
            <rect x="10" y="20" width="1" height="1" fill="#eab308" />
          </>
        )}

        {/* ======================================================== */}
        {/* 2. SOUP PACKET (Red & Silver Seasoning Sachet)           */}
        {/* ======================================================== */}
        {showSoupPack && !isBurned && (
          <g>
            {/* Outline */}
            <rect x="24" y="10" width="14" height="18" fill="#111827" />

            {/* Red Sachet Base */}
            <rect x="25" y="11" width="12" height="16" fill="#dc2626" />

            {/* Silver / White Top & Bottom Foil Crimps */}
            <rect x="25" y="11" width="12" height="3" fill="#e2e8f0" />
            <rect x="25" y="24" width="12" height="3" fill="#cbd5e1" />

            {/* Silver Vertical Center Band */}
            <rect x="32" y="14" width="3" height="10" fill="#e2e8f0" />

            {/* Sachet Center Flame / Spice Icon */}
            <rect x="27" y="16" width="3" height="4" fill="#facc15" />
            <rect x="28" y="17" width="2" height="2" fill="#ffffff" />
          </g>
        )}
      </svg>
    </div>
  );
};
