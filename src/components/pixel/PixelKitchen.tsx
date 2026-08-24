import React from 'react';
import { CardType, KitchenState } from '../../types/cooking';
import { PixelCookingPot } from './PixelCookingPot';
import { PixelRamenItem } from './PixelRamenItem';

interface PixelKitchenProps {
  state: KitchenState;
  currentCard?: CardType;
  stepNumber?: number;
  isCloseUp?: boolean;
  className?: string;
}

interface AshParticle {
  left: string;
  bottom: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
  drift1: string;
  drift2: string;
  drift3: string;
  drift4: string;
  isEmber?: boolean;
  opacity?: number;
}

const ASH_PARTICLES: AshParticle[] = [
  // Left stream
  { left: '26%', bottom: '8px', size: 3.5, color: '#1e293b', duration: '2.4s', delay: '-0.3s', drift1: '-8px', drift2: '12px', drift3: '-14px', drift4: '8px' },
  { left: '33%', bottom: '16px', size: 4.5, color: '#475569', duration: '2.8s', delay: '-1.1s', drift1: '10px', drift2: '-12px', drift3: '16px', drift4: '-10px' },
  { left: '29%', bottom: '4px', size: 2.5, color: '#f97316', duration: '2.1s', delay: '-0.7s', drift1: '-12px', drift2: '8px', drift3: '-16px', drift4: '12px', isEmber: true },
  { left: '37%', bottom: '24px', size: 3, color: '#64748b', duration: '3.1s', delay: '-1.8s', drift1: '14px', drift2: '-10px', drift3: '18px', drift4: '-6px' },

  // Center stream
  { left: '46%', bottom: '12px', size: 5, color: '#0f172a', duration: '2.6s', delay: '-0.5s', drift1: '-10px', drift2: '16px', drift3: '-12px', drift4: '14px' },
  { left: '50%', bottom: '6px', size: 3, color: '#ea580c', duration: '2.2s', delay: '-1.4s', drift1: '12px', drift2: '-14px', drift3: '10px', drift4: '-16px', isEmber: true },
  { left: '53%', bottom: '20px', size: 4, color: '#334155', duration: '2.9s', delay: '-2.2s', drift1: '-14px', drift2: '12px', drift3: '-18px', drift4: '10px' },
  { left: '48%', bottom: '28px', size: 2.5, color: '#94a3b8', duration: '3.3s', delay: '-0.9s', drift1: '8px', drift2: '-16px', drift3: '14px', drift4: '-12px' },

  // Right stream
  { left: '64%', bottom: '10px', size: 4, color: '#1e293b', duration: '2.5s', delay: '-0.2s', drift1: '14px', drift2: '-10px', drift3: '16px', drift4: '-12px' },
  { left: '71%', bottom: '18px', size: 3.5, color: '#475569', duration: '2.7s', delay: '-1.6s', drift1: '-12px', drift2: '14px', drift3: '-10px', drift4: '14px' },
  { left: '61%', bottom: '4px', size: 2.5, color: '#facc15', duration: '2.0s', delay: '-1.9s', drift1: '10px', drift2: '-12px', drift3: '14px', drift4: '-8px', isEmber: true },
  { left: '67%', bottom: '26px', size: 3, color: '#64748b', duration: '3.0s', delay: '-2.5s', drift1: '-16px', drift2: '10px', drift3: '-14px', drift4: '12px' },
  { left: '42%', bottom: '14px', size: 3.5, color: '#334155', duration: '2.6s', delay: '-1.3s', drift1: '-8px', drift2: '14px', drift3: '-12px', drift4: '10px' },
  { left: '58%', bottom: '18px', size: 2.5, color: '#f97316', duration: '2.3s', delay: '-2.7s', drift1: '12px', drift2: '-10px', drift3: '16px', drift4: '-14px', isEmber: true },
];

export const PixelKitchen: React.FC<PixelKitchenProps> = ({
  state,
  currentCard,
  isCloseUp = false,
  className = '',
}) => {
  const {
    hasPotOnStove,
    isStoveWet,
    waterInPot,
    waterOnCounter,
    fireLit,
    isBoiling,
    ramenLocation,
    ramenState,
    isBurned,
    sprinklerTriggered,
    hasSmoke,
  } = state;

  const isFireAccident = isBurned || sprinklerTriggered;

  // Background selection rule:
  // 1. Close-up in cooking execution -> background_closeup.png
  // 2. Step 1 Fire catastrophe failure (!hasPotOnStove && isBurned) -> background_closeup.png
  // 3. '국물 흘러넘침' failure (ramenState === 'soggy_counter') -> background_closeup.png
  // 4. Fire alarm / other failure results -> background.png
  const isStep1FireFailure = isBurned && !hasPotOnStove;
  const isSpilledRamenFailure = ramenState === 'soggy_counter';
  const useCloseupBg = isCloseUp || isStep1FireFailure || isSpilledRamenFailure;
  const bgImagePath = useCloseupBg ? '/background_closeup.png' : '/background.png';

  const isRedSoup =
    ramenState === 'soggy_counter' ||
    (ramenLocation === 'stove' && (isStoveWet || waterOnCounter)) ||
    (ramenLocation === 'counter' && (isStoveWet || waterOnCounter));

  return (
    <div
      className={`relative w-full overflow-hidden border-4 border-slate-900 rounded-3xl select-none shadow-2xl bg-slate-900 transition-all duration-300 ${
        isFireAccident ? 'animate-screen-shake' : ''
      } ${
        isCloseUp ? 'aspect-[16/10] min-h-[340px] sm:min-h-[420px]' : 'aspect-[16/9] max-h-[360px]'
      } ${className}`}
    >
      {/* 1. Authentic Retro Pixel Art Kitchen Background Image */}
      <img
        src={bgImagePath}
        alt="Pixel Kitchen Background"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        style={{
          imageRendering: 'pixelated',
        }}
        draggable={false}
      />

      {/* Red Ambient Alarm Tint during Fire Sprinkler Catastrophe */}
      {sprinklerTriggered && (
        <div className="absolute inset-0 bg-red-600/20 pointer-events-none z-10 animate-pulse" />
      )}

      {/* 2. Ceiling Radial Sprinkler with Gravitational Curved Water Arcs */}
      {sprinklerTriggered && (
        <div className="absolute inset-0 pointer-events-none z-40 overflow-hidden">
          {/* Ceiling Sprinkler Center Mount & Flashing Alarm Beacon */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 flex flex-col items-center z-50">
            <div className="w-12 h-6 bg-slate-900 border-b-2 border-x-2 border-slate-950 rounded-b-xl flex items-center justify-center shadow-2xl">
              <div className="w-4 h-4 bg-red-600 border border-red-300 animate-ping rounded-full" />
            </div>
            <div className="w-6 h-2 bg-slate-700 border-b border-slate-950 rounded-b-sm" />
          </div>

          {/* Radial Gravitational Water Spray Arcs (SVG) */}
          <svg
            viewBox="0 0 400 300"
            className="w-full h-full absolute inset-0 animate-sprinkler-spray"
            style={{ shapeRendering: 'geometricPrecision' }}
          >
            {/* Left Far Arcs (Curving under gravity to bottom-left walls & floor) */}
            <path
              d="M 200,8 Q 80,20 0,180"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="10 8"
              opacity="0.85"
            />
            <path
              d="M 200,8 Q 90,40 20,300"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
              strokeDasharray="8 6"
              opacity="0.8"
            />
            <path
              d="M 200,8 Q 120,60 60,300"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="12 8"
              opacity="0.9"
            />
            <path
              d="M 200,8 Q 150,80 110,300"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2"
              strokeDasharray="10 6"
              opacity="0.85"
            />

            {/* Center Cascading Streams */}
            <path
              d="M 200,8 Q 185,120 160,300"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              opacity="0.9"
            />
            <path
              d="M 200,8 L 200,300"
              fill="none"
              stroke="#e0f2fe"
              strokeWidth="3"
              strokeDasharray="10 8"
              opacity="0.95"
            />
            <path
              d="M 200,8 Q 215,120 240,300"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="8 6"
              opacity="0.9"
            />

            {/* Right Far Arcs (Curving under gravity to bottom-right walls & floor) */}
            <path
              d="M 200,8 Q 250,80 290,300"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="2"
              strokeDasharray="10 6"
              opacity="0.85"
            />
            <path
              d="M 200,8 Q 280,60 340,300"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="12 8"
              opacity="0.9"
            />
            <path
              d="M 200,8 Q 310,40 380,300"
              fill="none"
              stroke="#0284c7"
              strokeWidth="2"
              strokeDasharray="8 6"
              opacity="0.8"
            />
            <path
              d="M 200,8 Q 320,20 400,180"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              strokeDasharray="10 8"
              opacity="0.85"
            />

            {/* Sprinkler Mist Cloud at Nozzle */}
            <circle cx="200" cy="12" r="16" fill="#bae6fd" opacity="0.6" />
            <circle cx="200" cy="12" r="8" fill="#ffffff" opacity="0.8" />
          </svg>
        </div>
      )}

      {/* 3. Smoke / Steam Plumes */}
      {(hasSmoke || isBurned) && (
        <div className="absolute top-4 left-[46%] -translate-x-1/2 w-72 h-44 pointer-events-none z-30 flex justify-center">
          <div className="w-14 h-14 bg-slate-900 rounded-full opacity-90 animate-smoke-puff" style={{ animationDelay: '0s' }} />
          <div className="w-20 h-20 bg-slate-950 rounded-full opacity-85 animate-smoke-puff -ml-6" style={{ animationDelay: '0.3s' }} />
          <div className="w-16 h-16 bg-slate-800 rounded-full opacity-75 animate-smoke-puff -ml-4" style={{ animationDelay: '0.6s' }} />
        </div>
      )}

      {/* 3-2. 🌪️ Flying Ash / Soot Flakes Swirling Upward from Burned Pot or Burned Ramen */}
      {(isBurned || ramenState === 'burned') && (
        <div
          className={`absolute pointer-events-none z-32 left-1/2 -translate-x-1/2 w-72 sm:w-88 h-72 flex justify-center overflow-visible ${
            useCloseupBg
              ? 'bottom-[calc(20%+5px)] sm:bottom-[calc(23%+5px)]'
              : 'bottom-[20%] sm:bottom-[23%]'
          }`}
        >
          {ASH_PARTICLES.map((p, idx) => (
            <div
              key={idx}
              className="absolute animate-ash-float pointer-events-none"
              style={
                {
                  left: p.left,
                  bottom: p.bottom,
                  '--duration': p.duration,
                  '--drift-1': p.drift1,
                  '--drift-2': p.drift2,
                  '--drift-3': p.drift3,
                  '--drift-4': p.drift4,
                  animationDelay: p.delay,
                } as React.CSSProperties
              }
            >
              {p.isEmber ? (
                // Tiny glowing ember flake with gentle soft aura
                <div
                  className="rounded-[0.5px]"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    boxShadow: `0 0 4px ${p.color}, 0 0 2px #facc15`,
                  }}
                />
              ) : (
                // Charcoal soot / gray ash flake (pixelated)
                <div
                  className="rounded-[0.5px]"
                  style={{
                    width: p.size,
                    height: p.size,
                    backgroundColor: p.color,
                    opacity: p.opacity || 0.85,
                  }}
                />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Floating "✨ 보글보글— ✨" Banner for Boiling Soup */}
      {isBoiling && ramenState === 'cooked' && !isBurned && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-35 pointer-events-none animate-bounce flex flex-col items-center">
          <span className="px-4 py-1.5 bg-amber-400 border-3 border-slate-950 rounded-full text-xs sm:text-base font-black text-slate-950 shadow-xl tracking-wider">
            ✨ 보글보글— ✨
          </span>
        </div>
      )}

      {/* 4. 💧 WATER STREAM POURING FROM VERY TOP OF SCREEN (Ceiling Spout to Pot Rim / Stove) */}
      {currentCard === 'water' && (
        <div
          className={`absolute top-0 pointer-events-none z-35 flex flex-col items-center left-1/2 -translate-x-1/2 animate-water-container ${
            hasPotOnStove
              ? useCloseupBg
                ? 'bottom-[calc(52%+5px)] sm:bottom-[calc(56%+5px)]'
                : 'bottom-[52%] sm:bottom-[56%]'
              : useCloseupBg
              ? 'bottom-[calc(20%+5px)] sm:bottom-[calc(23%+5px)]'
              : 'bottom-[20%] sm:bottom-[23%]'
          }`}
        >
          {/* Top Spout Tip at ceiling/top edge */}
          <div className="w-8 h-2.5 bg-cyan-700 border-b-2 border-slate-950 rounded-b-sm flex items-center justify-center shadow">
            <div className="w-4 h-1 bg-cyan-300 rounded-full" />
          </div>

          {/* Flowing Water Column Falling from Top to Pot */}
          <div className="relative w-12 sm:w-16 flex-1 flex flex-col items-center overflow-hidden">
            {/* Central Flowing Water Stream */}
            <div className="w-3.5 sm:w-4.5 h-full bg-gradient-to-b from-cyan-200 via-cyan-400 to-blue-500 border-x-2 border-cyan-600 rounded-b-md shadow-lg animate-water-stream" />

            {/* Shimmering Glints */}
            <div className="absolute top-4 w-1.5 h-14 bg-white/80 rounded-full animate-pulse" />
            <div className="absolute top-24 w-1.5 h-16 bg-cyan-100/90 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />

            {/* Falling Water Droplets Left & Right */}
            <div className="absolute left-1 top-4 w-2 h-2 bg-cyan-300 rounded-full animate-water-drips" />
            <div className="absolute right-1 top-14 w-2 h-2 bg-cyan-200 rounded-full animate-water-drips" style={{ animationDelay: '0.25s' }} />
            <div className="absolute left-2 top-28 w-1.5 h-1.5 bg-blue-300 rounded-full animate-water-drips" style={{ animationDelay: '0.5s' }} />
            <div className="absolute right-2 top-40 w-2 h-2 bg-cyan-300 rounded-full animate-water-drips" style={{ animationDelay: '0.35s' }} />
          </div>

          {/* Splash Ripple Expanding at Landing Point in Pot */}
          <div className="w-10 sm:w-12 h-3 bg-cyan-200/90 border-2 border-cyan-400 rounded-full animate-splash-ripple -mt-2 shadow-md" />
        </div>
      )}

      {/* 5. Left Counter Area: Raw items / Puddles */}
      <div
        className={`absolute z-20 flex flex-col items-center pointer-events-none ${
          useCloseupBg
            ? 'left-[10%] sm:left-[14%] bottom-[14%] sm:bottom-[17%]'
            : 'left-[8%] sm:left-[12%] bottom-[10%]'
        }`}
      >
        {/* Dry Ramen Block on Table (When placed before pot) */}
        {ramenLocation === 'counter' && (
          <div className="relative flex items-center gap-1 animate-bounce-subtle">
            <PixelRamenItem
              state="raw"
              showSoupPack={true}
              size={isCloseUp ? 210 : 180}
            />
          </div>
        )}

        {/* Stepped Pixel Water Puddle on Counter */}
        {waterOnCounter && (
          <svg
            viewBox="0 0 80 20"
            className="w-28 sm:w-36 h-6 sm:h-8 drop-shadow-md animate-puddle-spread"
            style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
          >
            <rect x="8" y="2" width="64" height="16" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
            <rect x="4" y="5" width="72" height="10" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
            <rect x="0" y="8" width="80" height="4" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
            <rect x="10" y="4" width="60" height="12" fill={isRedSoup ? '#b91c1c' : '#0284c7'} />
            <rect x="6" y="6" width="68" height="8" fill={isRedSoup ? '#dc2626' : '#38bdf8'} />
            <rect x="14" y="6" width="30" height="3" fill={isRedSoup ? '#fb923c' : '#7dd3fc'} />
            <rect x="18" y="7" width="8" height="1" fill="#ffffff" />
            <rect x="52" y="8" width="12" height="2" fill="#ffffff" />
          </svg>
        )}
      </div>

      {/* 6-1. 🌊 Stepped Pixel Flooded Water Layer on Table & Stove (Independently Positioned) */}
      {isStoveWet && (
        <div
          className={`absolute pointer-events-none z-20 flex flex-col items-center left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(22%+5px)] sm:bottom-[calc(25%+5px)]'
              : 'bottom-[18%] sm:bottom-[21%]'
          }`}
        >
          <div className="relative flex flex-col items-center animate-puddle-spread">
            <svg
              viewBox="0 0 140 28"
              className="w-48 sm:w-64 h-8 sm:h-11 drop-shadow-lg"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Stepped Border */}
              <rect x="16" y="2" width="108" height="24" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
              <rect x="8" y="6" width="124" height="16" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
              <rect x="2" y="10" width="136" height="10" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
              <rect x="0" y="12" width="140" height="6" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />

              {/* Mid Tone Soup/Water Body */}
              <rect x="18" y="4" width="104" height="20" fill={isRedSoup ? '#b91c1c' : '#0284c7'} />
              <rect x="10" y="8" width="120" height="12" fill={isRedSoup ? '#b91c1c' : '#0284c7'} />
              <rect x="4" y="12" width="132" height="6" fill={isRedSoup ? '#b91c1c' : '#0284c7'} />

              {/* Vibrant Surface */}
              <rect x="20" y="6" width="100" height="16" fill={isRedSoup ? '#dc2626' : '#38bdf8'} />
              <rect x="12" y="10" width="116" height="8" fill={isRedSoup ? '#ef4444' : '#38bdf8'} />
              <rect x="6" y="13" width="128" height="3" fill={isRedSoup ? '#f97316' : '#38bdf8'} />

              {/* Shimmering Light Highlights */}
              <rect x="24" y="7" width="40" height="4" fill={isRedSoup ? '#fb923c' : '#7dd3fc'} />
              <rect x="74" y="8" width="32" height="3" fill={isRedSoup ? '#fb923c' : '#7dd3fc'} />
              <rect x="16" y="11" width="28" height="2" fill={isRedSoup ? '#fdba74' : '#7dd3fc'} />
              <rect x="80" y="12" width="36" height="2" fill={isRedSoup ? '#fdba74' : '#7dd3fc'} />

              {/* White & Golden Pixel Glints */}
              <rect x="30" y="8" width="8" height="2" fill="#ffffff" />
              <rect x="88" y="9" width="12" height="2" fill="#ffffff" />
              <rect x="44" y="9" width="4" height="1" fill="#ffffff" />
              <rect x="106" y="10" width="6" height="2" fill="#ffffff" />
              <rect x="20" y="12" width="10" height="1" fill={isRedSoup ? '#fef08a' : '#e0f2fe'} />
              <rect x="64" y="14" width="16" height="1" fill={isRedSoup ? '#fef08a' : '#e0f2fe'} />
            </svg>
          </div>
        </div>
      )}

      {/* 6-2. ⚡ Ignition Spark Animation (When fire is lit or attempting to light, Independently Positioned) */}
      {currentCard === 'fire' && !fireLit && (
        <div
          className={`absolute pointer-events-none z-26 flex items-center justify-center gap-2 left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(26%+5px)] sm:bottom-[calc(28%+5px)]'
              : 'bottom-[22%] sm:bottom-[25%]'
          }`}
        >
          <div className="w-3 h-3 bg-yellow-300 rounded-full animate-spark" />
          <div className="w-4 h-4 bg-amber-400 rounded-full animate-spark" style={{ animationDelay: '0.15s' }} />
          <span className="text-[10px] font-black text-amber-300 bg-slate-950 px-1.5 py-0.5 rounded border border-amber-400 shadow">
            틱! 틱!
          </span>
        </div>
      )}

      {/* 6-3. 🔥 Gas Flame Animation (Independently Positioned) */}
      {fireLit && (
        <div
          className={`absolute pointer-events-none z-25 flex items-center justify-center left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(24%+5px)] sm:bottom-[calc(26%+5px)]'
              : 'bottom-[20%] sm:bottom-[23%]'
          } ${
            isBurned || !hasPotOnStove
              ? 'gap-2 scale-125 animate-flame-giant'
              : 'gap-1.5'
          }`}
        >
          <div
            className={`${
              isBurned || !hasPotOnStove
                ? 'w-7 sm:w-10 h-14 sm:h-20 bg-amber-300 border-3 border-red-600 rounded-full animate-flame-giant'
                : 'w-5 sm:w-6 h-8 sm:h-11 bg-amber-300 border-2 border-red-600 rounded-full animate-flame'
            }`}
            style={{ animationDelay: '0s' }}
          />
          <div
            className={`${
              isBurned || !hasPotOnStove
                ? 'w-9 sm:w-12 h-18 sm:h-26 bg-orange-500 border-3 border-red-700 rounded-full animate-flame-giant'
                : 'w-6 sm:w-7 h-10 sm:h-13 bg-orange-500 border-2 border-red-700 rounded-full animate-flame'
            }`}
            style={{ animationDelay: '0.15s' }}
          />
          <div
            className={`${
              isBurned || !hasPotOnStove
                ? 'w-7 sm:w-10 h-14 sm:h-20 bg-yellow-300 border-3 border-red-600 rounded-full animate-flame-giant'
                : 'w-5 sm:w-6 h-8 sm:h-11 bg-yellow-300 border-2 border-red-600 rounded-full animate-flame'
            }`}
            style={{ animationDelay: '0.3s' }}
          />
        </div>
      )}

      {/* 6-4. 💧 Cascading Water Streams & Dripping Droplets Under Sink / Kitchen Counter Edge */}
      {(isStoveWet || waterOnCounter) && (
        <div
          className={`absolute pointer-events-none z-22 left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[2%] sm:bottom-[3%]'
              : 'bottom-[1%] sm:bottom-[2%]'
          }`}
        >
          <svg
            viewBox="0 0 160 40"
            className="w-56 sm:w-80 h-12 sm:h-18"
            style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
          >
            {/* Counter Edge Overflow Stepped Water Lips */}
            {/* Drip Lip 1 (Left) */}
            <rect x="28" y="0" width="14" height="3" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
            <rect x="30" y="2" width="10" height="3" fill={isRedSoup ? '#dc2626' : '#38bdf8'} />
            <rect x="32" y="4" width="6" height="3" fill={isRedSoup ? '#f97316' : '#7dd3fc'} />
            <rect x="34" y="6" width="2" height="2" fill="#ffffff" />

            {/* Drip Lip 2 (Center) */}
            <rect x="68" y="0" width="18" height="4" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
            <rect x="70" y="2" width="14" height="4" fill={isRedSoup ? '#b91c1c' : '#0284c7'} />
            <rect x="72" y="4" width="10" height="4" fill={isRedSoup ? '#dc2626' : '#38bdf8'} />
            <rect x="75" y="6" width="4" height="3" fill="#ffffff" />

            {/* Drip Lip 3 (Right) */}
            <rect x="112" y="0" width="14" height="3" fill={isRedSoup ? '#7f1d1d' : '#0369a1'} />
            <rect x="114" y="2" width="10" height="3" fill={isRedSoup ? '#dc2626' : '#38bdf8'} />
            <rect x="116" y="4" width="6" height="3" fill={isRedSoup ? '#f97316' : '#7dd3fc'} />
            <rect x="118" y="6" width="2" height="2" fill="#ffffff" />

            {/* Vertical Water Trails Trickling Down Cabinet Doors */}
            <rect x="75" y="9" width="4" height="18" fill={isRedSoup ? '#b91c1c' : '#0284c7'} opacity="0.85" />
            <rect x="76" y="9" width="2" height="16" fill={isRedSoup ? '#f97316' : '#7dd3fc'} opacity="0.9" />

            <rect x="33" y="8" width="3" height="12" fill={isRedSoup ? '#b91c1c' : '#0284c7'} opacity="0.8" />
            <rect x="34" y="8" width="1" height="10" fill={isRedSoup ? '#fdba74' : '#bae6fd'} opacity="0.85" />

            <rect x="117" y="8" width="3" height="14" fill={isRedSoup ? '#b91c1c' : '#0284c7'} opacity="0.8" />
            <rect x="118" y="8" width="1" height="12" fill={isRedSoup ? '#fdba74' : '#bae6fd'} opacity="0.85" />
          </svg>

          {/* Falling Pixel Water Droplets */}
          {/* Drop 1 (Left trickle) */}
          <div className="absolute left-[20%] top-[8px] flex flex-col items-center animate-counter-drip-1">
            <div className={`w-1.5 h-2 ${isRedSoup ? 'bg-red-500 border-x border-red-900' : 'bg-cyan-300 border-x border-cyan-700'} rounded-xs shadow`} />
            <div className="w-0.5 h-1 bg-white -mt-1.5 rounded-xs" />
          </div>

          {/* Drop 2 (Center trickle) */}
          <div className="absolute left-[47%] top-[12px] flex flex-col items-center animate-counter-drip-2">
            <div className={`w-2 h-2.5 ${isRedSoup ? 'bg-orange-500 border-x border-red-800' : 'bg-cyan-200 border-x border-cyan-600'} rounded-xs shadow`} />
            <div className="w-1 h-1 bg-white -mt-2 rounded-xs" />
          </div>

          {/* Drop 3 (Right trickle) */}
          <div className="absolute left-[73%] top-[10px] flex flex-col items-center animate-counter-drip-3">
            <div className={`w-1.5 h-2 ${isRedSoup ? 'bg-red-500 border-x border-red-900' : 'bg-cyan-300 border-x border-cyan-700'} rounded-xs shadow`} />
            <div className="w-0.5 h-1 bg-white -mt-1.5 rounded-xs" />
          </div>

          {/* Drop 4 (Secondary center trickle) */}
          <div className="absolute left-[52%] top-[6px] flex flex-col items-center animate-counter-drip-4">
            <div className={`w-1 h-1.5 ${isRedSoup ? 'bg-amber-400' : 'bg-sky-200'} rounded-xs shadow`} />
          </div>

          {/* Micro Splash Puddles at Base */}
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-48 sm:w-64 flex justify-around pointer-events-none opacity-80">
            <div className={`w-5 h-1.5 ${isRedSoup ? 'bg-red-500/80' : 'bg-cyan-400/80'} rounded-full animate-pulse`} />
            <div className={`w-8 h-2 ${isRedSoup ? 'bg-orange-500/85' : 'bg-cyan-300/85'} rounded-full animate-pulse`} style={{ animationDelay: '0.3s' }} />
            <div className={`w-6 h-1.5 ${isRedSoup ? 'bg-red-500/80' : 'bg-cyan-400/80'} rounded-full animate-pulse`} style={{ animationDelay: '0.6s' }} />
          </div>
        </div>
      )}

      {/* 7. 🥘 THE POT (Pure Code SVG Stepped Pixel Art) */}
      {hasPotOnStove && (
        <div
          className={`absolute pointer-events-none z-25 flex flex-col items-center ${
            currentCard === 'pot' ? 'animate-pot-land' : ''
          } left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(20%+5px)] sm:bottom-[calc(23%+5px)]'
              : 'bottom-[20%] sm:bottom-[23%]'
          }`}
        >
          <div
            className={`${
              isCloseUp ? 'w-56 sm:w-72' : 'w-44 sm:w-52'
            } ${isBoiling && !isBurned ? 'animate-bounce-subtle' : ''}`}
          >
            <PixelCookingPot
              hasPot={hasPotOnStove}
              waterLevel={waterInPot ? 3 : 0}
              waterInPot={waterInPot}
              fireLit={fireLit}
              isBoiling={isBoiling}
              ramenInPot={ramenLocation === 'pot'}
              ramenState={ramenState}
              isBurned={isBurned}
              size="100%"
            />
          </div>
        </div>
      )}

      {/* 7-2. 📦 Square Raw Ramen Block Squished Underneath Pot (X-axis strictly fixed to center) */}
      {hasPotOnStove && ramenLocation === 'stove' && (
        <div
          className={`absolute pointer-events-none flex flex-col items-center z-20 left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(15%+5px)] sm:bottom-[calc(18%+5px)]'
              : 'bottom-[15%] sm:bottom-[18%]'
          }`}
        >
          <PixelRamenItem
            state={isBurned ? 'burned' : 'raw'}
            showSoupPack={false}
            size={isCloseUp ? 150 : 128}
            className="drop-shadow-md"
          />
        </div>
      )}

      {/* 8. Spinning Noodle Drop Animation when Ramen card is executed with Pot (Landing at Pot Entrance Rim) */}
      {currentCard === 'ramen' && hasPotOnStove && (
        <div
          className={`absolute pointer-events-none z-30 flex items-center justify-center animate-noodle-drop-spin left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(48%+5px)] sm:bottom-[calc(52%+5px)]'
              : 'bottom-[48%] sm:bottom-[52%]'
          }`}
        >
          <PixelRamenItem
            state="raw"
            showSoupPack={false}
            size={isCloseUp ? 135 : 117}
          />
        </div>
      )}

      {/* 8-2. 🌶️ Shaking Soup Seasoning Packet & Cascading Powder Shower */}
      {currentCard === 'ramen' && state.soupPacketVisible !== false && (
        <div
          className={`absolute pointer-events-none z-35 flex flex-col items-center animate-fade-in-opacity -translate-x-1/2 ${
            hasPotOnStove
              ? useCloseupBg
                ? 'left-[calc(50%-15px)] bottom-[calc(58%+5px)] sm:bottom-[calc(62%+5px)]'
                : 'left-[calc(50%-15px)] bottom-[58%] sm:bottom-[62%]'
              : useCloseupBg
              ? 'left-[calc(50%-15px)] bottom-[calc(40%+5px)] sm:bottom-[calc(44%+5px)]'
              : 'left-[calc(50%-15px)] bottom-[36%] sm:bottom-[40%]'
          }`}
        >
          {/* Half-size Shaking Soup Packet (50% scale) */}
          <div className="relative animate-packet-shake">
            <svg
              viewBox="0 0 24 30"
              className="w-5 sm:w-6 h-6 sm:h-7.5 drop-shadow-md"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Outer Outline */}
              <rect x="1" y="1" width="22" height="28" fill="#111827" />

              {/* Silver Top & Bottom Foil Seals */}
              <rect x="2" y="2" width="20" height="3" fill="#e2e8f0" />
              <rect x="3" y="3" width="18" height="1" fill="#ffffff" />
              <rect x="2" y="25" width="20" height="3" fill="#e2e8f0" />
              <rect x="3" y="26" width="18" height="1" fill="#94a3b8" />

              {/* Red Foil Main Packet Body */}
              <rect x="2" y="5" width="20" height="20" fill="#dc2626" />
              <rect x="3" y="6" width="18" height="18" fill="#ef4444" />
              <rect x="4" y="7" width="16" height="16" fill="#b91c1c" />

              {/* Golden Soup Emblem / Flame Icon */}
              <rect x="6" y="10" width="12" height="8" fill="#fef08a" />
              <rect x="8" y="12" width="8" height="4" fill="#ea580c" />
              <rect x="10" y="13" width="4" height="2" fill="#ffffff" />

              {/* Opened Corner Nozzle at Bottom */}
              <rect x="16" y="25" width="6" height="3" fill="#991b1b" />
            </svg>

            {/* Seasoning Powder Stream Shower Cascading Directly Downward */}
            <div className="absolute top-[88%] left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none">
              <div className="relative w-8 h-8 flex justify-center">
                <div
                  className="absolute left-0.5 w-1 h-1 bg-red-600 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '-3px', animationDelay: '0s' } as React.CSSProperties}
                />
                <div
                  className="absolute left-2 w-1.5 h-1.5 bg-orange-500 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '-1px', animationDelay: '0.12s' } as React.CSSProperties}
                />
                <div
                  className="absolute left-3.5 w-1 h-1 bg-red-500 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '1px', animationDelay: '0.24s' } as React.CSSProperties}
                />
                <div
                  className="absolute left-5 w-1.5 h-1.5 bg-amber-400 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '3px', animationDelay: '0.08s' } as React.CSSProperties}
                />
                <div
                  className="absolute left-3 w-1 h-1 bg-yellow-300 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '0px', animationDelay: '0.18s' } as React.CSSProperties}
                />
                <div
                  className="absolute left-1.5 w-1 h-1 bg-red-700 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '-2px', animationDelay: '0.3s' } as React.CSSProperties}
                />
                <div
                  className="absolute left-4.5 w-1 h-1 bg-orange-600 rounded-xs animate-powder-spray"
                  style={{ '--drift-x': '2px', animationDelay: '0.22s' } as React.CSSProperties}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 9. Ramen placed directly on bare stove (No Pot, Centered on screen) */}
      {!hasPotOnStove && (ramenLocation === 'stove' || ramenLocation === 'counter') && (
        <div
          className={`absolute pointer-events-none flex flex-col items-center z-25 left-1/2 -translate-x-1/2 ${
            useCloseupBg
              ? 'bottom-[calc(20%+5px)] sm:bottom-[calc(23%+5px)]'
              : 'bottom-[20%] sm:bottom-[23%]'
          }`}
        >
          {ramenState === 'burned' ? (
            <div className="flex flex-col items-center">
              <PixelRamenItem
                state="burned"
                showSoupPack={false}
                size={isCloseUp ? 158 : 135}
                className="animate-bounce-subtle drop-shadow-lg"
              />
            </div>
          ) : (
            <div className={`flex flex-col items-center ${currentCard === 'ramen' ? 'animate-noodle-drop' : ''}`}>
              <PixelRamenItem
                state="raw"
                showSoupPack={false}
                size={isCloseUp ? 150 : 128}
                className="drop-shadow-lg"
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
