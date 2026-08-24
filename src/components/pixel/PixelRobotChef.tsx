import React from 'react';
import { ChefMood } from '../../types/cooking';

interface PixelRobotChefProps {
  mood: ChefMood;
  size?: number;
  className?: string;
  animate?: boolean;
  holdingItem?: 'none' | 'ramen' | 'pot';
  showQuestionBubble?: boolean;
  isWinking?: boolean;
  isNodding?: boolean;
  isDoubleBlinking?: boolean;
}

export const PixelRobotChef: React.FC<PixelRobotChefProps> = ({
  mood,
  size = 180,
  className = '',
  animate = true,
  holdingItem = 'none',
  showQuestionBubble = false,
  isWinking = false,
  isNodding = false,
  isDoubleBlinking = false,
}) => {
  const isBurned = mood === 'burned';
  const isHappy = mood === 'happy';
  const isPanic = mood === 'panic';
  const isSurprised = mood === 'surprised';
  const isSad = mood === 'sad';

  return (
    <div
      className={`relative inline-flex flex-col items-center justify-center select-none ${className} ${
        isNodding ? 'animate-nod' : animate && !isBurned ? 'animate-bounce-subtle' : ''
      }`}
      style={{ width: size, height: size * 1.22 }}
    >
      {/* Question Bubble `...?` positioned to the RIGHT of the head (Request 6) */}
      {showQuestionBubble && (
        <div className="absolute top-2 -right-8 sm:-right-10 z-30 flex items-center animate-bounce">
          <svg
            viewBox="0 0 20 14"
            className="w-14 sm:w-16 h-10 sm:h-11 drop-shadow-md"
            style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
          >
            {/* White Bubble Fill */}
            <rect x="2" y="1" width="16" height="10" fill="#ffffff" />
            <rect x="1" y="2" width="18" height="8" fill="#ffffff" />
            {/* Pointer to the left (towards robot head) */}
            <rect x="0" y="5" width="2" height="3" fill="#ffffff" />

            {/* Stepped Black Pixel Outline */}
            <rect x="3" y="0" width="14" height="1" fill="#111827" />
            <rect x="3" y="11" width="14" height="1" fill="#111827" />
            <rect x="1" y="1" width="2" height="1" fill="#111827" />
            <rect x="17" y="1" width="2" height="1" fill="#111827" />
            <rect x="1" y="10" width="2" height="1" fill="#111827" />
            <rect x="17" y="10" width="2" height="1" fill="#111827" />
            <rect x="19" y="2" width="1" height="8" fill="#111827" />
            {/* Left border with pointer */}
            <rect x="0" y="2" width="1" height="3" fill="#111827" />
            <rect x="0" y="8" width="1" height="2" fill="#111827" />

            {/* Red Pixel '...?' Text */}
            <rect x="4" y="8" width="1" height="1" fill="#ef4444" />
            <rect x="6" y="8" width="1" height="1" fill="#ef4444" />
            <rect x="8" y="8" width="1" height="1" fill="#ef4444" />
            <rect x="11" y="4" width="4" height="1" fill="#ef4444" />
            <rect x="14" y="5" width="2" height="2" fill="#ef4444" />
            <rect x="12" y="7" width="2" height="1" fill="#ef4444" />
            <rect x="12" y="9" width="2" height="1" fill="#ef4444" />
          </svg>
        </div>
      )}

      {/* Scorched Sparks when Robot Chef is Burned (2 Locations: Top-Right and Bottom-Left) */}
      {isBurned && (
        <>
          {/* Spark 1: Top-Right (Above Head / Charred Hat) */}
          <div className="absolute top-[4%] -right-[6%] z-30 pointer-events-none">
            <svg
              viewBox="0 0 16 16"
              className="w-5 sm:w-6 h-5 sm:h-6 animate-spark-1 drop-shadow"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Outer Cross Pixels */}
              <rect x="7" y="1" width="2" height="4" fill="#facc15" />
              <rect x="7" y="11" width="2" height="4" fill="#facc15" />
              <rect x="1" y="7" width="4" height="2" fill="#facc15" />
              <rect x="11" y="7" width="4" height="2" fill="#facc15" />
              {/* Diagonal Accent Pixels */}
              <rect x="4" y="4" width="2" height="2" fill="#fb923c" />
              <rect x="10" y="4" width="2" height="2" fill="#fb923c" />
              <rect x="4" y="10" width="2" height="2" fill="#fb923c" />
              <rect x="10" y="10" width="2" height="2" fill="#fb923c" />
              {/* Bright Core */}
              <rect x="6" y="6" width="4" height="4" fill="#fef08a" />
              <rect x="7" y="7" width="2" height="2" fill="#ffffff" />
            </svg>
          </div>

          {/* Spark 2: Bottom-Left (Near Waist / Lower Body) */}
          <div className="absolute bottom-[16%] -left-[8%] z-30 pointer-events-none">
            <svg
              viewBox="0 0 16 16"
              className="w-4 sm:w-5 h-4 sm:h-5 animate-spark-2 drop-shadow"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Outer Cross Pixels */}
              <rect x="7" y="2" width="2" height="3" fill="#fbbf24" />
              <rect x="7" y="11" width="2" height="3" fill="#fbbf24" />
              <rect x="2" y="7" width="3" height="2" fill="#fbbf24" />
              <rect x="11" y="7" width="3" height="2" fill="#fbbf24" />
              {/* Diagonal Accent */}
              <rect x="5" y="5" width="2" height="2" fill="#f97316" />
              <rect x="9" y="9" width="2" height="2" fill="#f97316" />
              {/* Bright Core */}
              <rect x="6" y="6" width="4" height="4" fill="#ffffff" />
            </svg>
          </div>
        </>
      )}

      {/* 36 x 44 True Pixel Grid SVG */}
      <svg
        viewBox="0 0 36 44"
        className="w-full h-full drop-shadow-xl"
        style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
      >
        {/* ========================================================= */}
        {/* 1. CHEF HAT (No Antenna, Puffy Tall Hat, y=1 to y=14) */}
        {/* ========================================================= */}
        {isBurned ? (
          // Scorched / Charred Pixel Hat
          <g>
            {/* Outline */}
            <rect x="9" y="4" width="18" height="10" fill="#111827" />
            <rect x="8" y="6" width="20" height="8" fill="#111827" />
            {/* Charred Gray Hat Fill */}
            <rect x="10" y="5" width="16" height="8" fill="#475569" />
            <rect x="9" y="6" width="18" height="7" fill="#334155" />
            {/* Charred hole & smoke pixels */}
            <rect x="17" y="5" width="5" height="4" fill="#111827" />
            <rect x="23" y="2" width="2" height="2" fill="#64748b" opacity="0.8" />
            <rect x="25" y="0" width="2" height="2" fill="#94a3b8" opacity="0.6" />
            {/* Burnt Band */}
            <rect x="9" y="13" width="18" height="1" fill="#7f1d1d" />
          </g>
        ) : (
          // Crisp 16-Bit White Puffy Chef Hat (Full & Tall up to y=1)
          <g>
            {/* Outer Stepped Black Pixel Outline */}
            {/* Center Puff Top */}
            <rect x="14" y="1" width="8" height="1" fill="#111827" />
            <rect x="13" y="2" width="1" height="2" fill="#111827" />
            <rect x="22" y="2" width="1" height="2" fill="#111827" />

            {/* Left Puff Top */}
            <rect x="8" y="3" width="5" height="1" fill="#111827" />
            <rect x="7" y="4" width="1" height="7" fill="#111827" />

            {/* Right Puff Top */}
            <rect x="23" y="3" width="5" height="1" fill="#111827" />
            <rect x="28" y="4" width="1" height="7" fill="#111827" />

            {/* Base Band Outline */}
            <rect x="8" y="11" width="1" height="4" fill="#111827" />
            <rect x="27" y="11" width="1" height="4" fill="#111827" />
            <rect x="9" y="14" width="18" height="1" fill="#111827" />

            {/* Hat Pure White Body Fill */}
            <rect x="14" y="2" width="8" height="10" fill="#ffffff" />
            <rect x="8" y="4" width="20" height="8" fill="#ffffff" />
            <rect x="9" y="11" width="18" height="3" fill="#ffffff" />

            {/* Hat Shading (Light Slate Pixel Shadows) */}
            <rect x="27" y="5" width="1" height="6" fill="#cbd5e1" />
            <rect x="21" y="3" width="1" height="4" fill="#cbd5e1" />
            <rect x="13" y="4" width="1" height="3" fill="#cbd5e1" />
            <rect x="9" y="12" width="18" height="1" fill="#f1f5f9" />

            {/* Red Accent Hat Ribbon (1px high) */}
            <rect x="9" y="13" width="18" height="1" fill="#dc2626" />
          </g>
        )}

        {/* ========================================================= */}
        {/* 2. ROBOT HEAD & EAR BOLTS (y=14 to y=29) */}
        {/* ========================================================= */}
        {/* Left Ear Bolt */}
        <rect x="3" y="19" width="3" height="5" fill="#111827" />
        <rect x="4" y="20" width="2" height="3" fill={isBurned ? '#334155' : '#64748b'} />
        <rect x="4" y="20" width="1" height="2" fill="#94a3b8" />

        {/* Right Ear Bolt */}
        <rect x="30" y="19" width="3" height="5" fill="#111827" />
        <rect x="30" y="20" width="2" height="3" fill={isBurned ? '#334155' : '#64748b'} />
        <rect x="30" y="20" width="1" height="2" fill="#94a3b8" />

        {/* Robot Head Outer Black Beveled Outline */}
        <rect x="7" y="14" width="22" height="15" fill="#111827" />
        <rect x="6" y="15" width="24" height="13" fill="#111827" />

        {/* Robot Head Metal Shell Fill */}
        <rect
          x="7"
          y="15"
          width="22"
          height="13"
          fill={isBurned ? '#334155' : '#64748b'}
        />
        {/* Metal Highlight (Top & Left edge) */}
        {!isBurned && (
          <g fill="#94a3b8">
            <rect x="7" y="15" width="21" height="1" />
            <rect x="7" y="16" width="1" height="11" />
          </g>
        )}
        {/* Metal Shadow (Bottom & Right edge) */}
        <g fill={isBurned ? '#1e293b' : '#475569'}>
          <rect x="8" y="27" width="21" height="1" />
          <rect x="28" y="16" width="1" height="12" />
        </g>

        {/* ========================================================= */}
        {/* 3. FACE DISPLAY SCREEN & EXPRESSIONS (y=17 to y=26) */}
        {/* ========================================================= */}
        {/* Inner LCD Bezel Outline */}
        <rect x="9" y="16" width="18" height="11" fill="#111827" />
        {/* Dark LCD Glass */}
        <rect
          x="10"
          y="17"
          width="16"
          height="9"
          fill={isBurned ? '#1e293b' : '#090d16'}
        />

        {/* Soot / Burn Stains if Burned */}
        {isBurned && (
          <g fill="#090d16">
            <rect x="11" y="18" width="5" height="3" />
            <rect x="20" y="20" width="5" height="4" />
          </g>
        )}

        {/* Face Expressions (Pixel by Pixel) */}
        {isBurned ? (
          // Burned 'X X' Eyes in Yellow & Dazed Mouth
          <g fill="#f59e0b">
            {/* Left X */}
            <rect x="12" y="19" width="1" height="1" />
            <rect x="14" y="19" width="1" height="1" />
            <rect x="13" y="20" width="1" height="1" />
            <rect x="12" y="21" width="1" height="1" />
            <rect x="14" y="21" width="1" height="1" />
            {/* Right X */}
            <rect x="21" y="19" width="1" height="1" />
            <rect x="23" y="19" width="1" height="1" />
            <rect x="22" y="20" width="1" height="1" />
            <rect x="21" y="21" width="1" height="1" />
            <rect x="23" y="21" width="1" height="1" />
            {/* Dazed Mouth */}
            <rect x="16" y="23" width="4" height="1" fill="#f87171" />
          </g>
        ) : isWinking ? (
          // Winking Expression: '>' eye + '^' eye + Pink Cheeks + Smile
          <g>
            {/* Left Winking Eye '>' */}
            <rect x="12" y="19" width="1" height="1" fill="#38bdf8" />
            <rect x="13" y="20" width="2" height="1" fill="#38bdf8" />
            <rect x="12" y="21" width="1" height="1" fill="#38bdf8" />

            {/* Right Happy Eye '^' */}
            <rect x="22" y="19" width="1" height="1" fill="#38bdf8" />
            <rect x="21" y="20" width="1" height="1" fill="#38bdf8" />
            <rect x="23" y="20" width="1" height="1" fill="#38bdf8" />

            {/* Pink Pixel Cheeks */}
            <rect x="11" y="22" width="2" height="1" fill="#fb7185" />
            <rect x="23" y="22" width="2" height="1" fill="#fb7185" />

            {/* Smile Mouth */}
            <rect x="16" y="22" width="1" height="1" fill="#38bdf8" />
            <rect x="17" y="23" width="2" height="1" fill="#38bdf8" />
            <rect x="19" y="22" width="1" height="1" fill="#38bdf8" />
          </g>
        ) : isHappy ? (
          // Happy Expression: '^' & '^' eyes + Pink Cheeks + Big Open Mouth
          <g>
            {/* Left Eye '^' */}
            <rect x="13" y="19" width="1" height="1" fill="#38bdf8" />
            <rect x="12" y="20" width="1" height="1" fill="#38bdf8" />
            <rect x="14" y="20" width="1" height="1" fill="#38bdf8" />

            {/* Right Eye '^' */}
            <rect x="22" y="19" width="1" height="1" fill="#38bdf8" />
            <rect x="21" y="20" width="1" height="1" fill="#38bdf8" />
            <rect x="23" y="20" width="1" height="1" fill="#38bdf8" />

            {/* Cheeks */}
            <rect x="11" y="22" width="2" height="1" fill="#fb7185" />
            <rect x="23" y="22" width="2" height="1" fill="#fb7185" />

            {/* Big Smile */}
            <rect x="16" y="22" width="4" height="1" fill="#38bdf8" />
            <rect x="17" y="23" width="2" height="2" fill="#38bdf8" />
          </g>
        ) : isPanic ? (
          // Panic Expression: Red O O eyes, screaming mouth, sweat drop
          <g>
            {/* Left Eye (Red 3x3) */}
            <rect x="12" y="19" width="3" height="3" fill="#ef4444" />
            <rect x="13" y="20" width="1" height="1" fill="#ffffff" />
            {/* Right Eye (Red 3x3) */}
            <rect x="21" y="19" width="3" height="3" fill="#ef4444" />
            <rect x="22" y="20" width="1" height="1" fill="#ffffff" />
            {/* Sweat Drop on Right side */}
            <rect x="27" y="17" width="1" height="2" fill="#38bdf8" />
            <rect x="27" y="19" width="2" height="1" fill="#38bdf8" />
            {/* Wavy Screaming Mouth */}
            <rect x="15" y="23" width="6" height="2" fill="#ef4444" />
          </g>
        ) : isSurprised ? (
          // Surprised Expression: 2x2 ring eyes & round mouth
          <g fill="#38bdf8">
            <rect x="12" y="19" width="3" height="3" />
            <rect x="13" y="20" width="1" height="1" fill="#090d16" />
            <rect x="21" y="19" width="3" height="3" />
            <rect x="22" y="20" width="1" height="1" fill="#090d16" />
            {/* Round Mouth */}
            <rect x="17" y="22" width="2" height="2" fill="#38bdf8" />
          </g>
        ) : isSad ? (
          // Sad Expression: 'T T' eyes & frown
          <g fill="#38bdf8">
            {/* Left Eye T */}
            <rect x="12" y="19" width="3" height="1" />
            <rect x="13" y="20" width="1" height="3" fill="#60a5fa" />
            {/* Right Eye T */}
            <rect x="21" y="19" width="3" height="1" />
            <rect x="22" y="20" width="1" height="3" fill="#60a5fa" />
            {/* Frown */}
            <rect x="16" y="24" width="4" height="1" />
            <rect x="15" y="25" width="1" height="1" />
            <rect x="20" y="25" width="1" height="1" />
          </g>
        ) : (
          // Idle / Focused / Cooking Looking-At-Student Expression
          <g>
            {/* Open Eyes State */}
            <g className={isDoubleBlinking ? 'animate-eye-double-blink-open' : ''}>
              {/* Left Eye 3x3 with white highlight */}
              <rect x="12" y="19" width="3" height="3" fill="#38bdf8" />
              <rect x="12" y="19" width="1" height="1" fill="#ffffff" />
              {/* Right Eye 3x3 with white highlight */}
              <rect x="21" y="19" width="3" height="3" fill="#38bdf8" />
              <rect x="21" y="19" width="1" height="1" fill="#ffffff" />
            </g>

            {/* Closed Eyes during Double Blink (1s period) */}
            {isDoubleBlinking && (
              <g className="animate-eye-double-blink-closed">
                {/* Left Closed Eye '-' */}
                <rect x="12" y="20" width="3" height="1" fill="#38bdf8" />
                {/* Right Closed Eye '-' */}
                <rect x="21" y="20" width="3" height="1" fill="#38bdf8" />
              </g>
            )}

            {/* Smile line */}
            <rect x="16" y="23" width="4" height="1" fill="#38bdf8" />
          </g>
        )}

        {/* ========================================================= */}
        {/* 4. NECK JOINT (y=28 to y=31) - Metal Body Color */}
        {/* ========================================================= */}
        <rect x="14" y="28" width="8" height="4" fill="#111827" />
        <rect x="15" y="28" width="6" height="3" fill={isBurned ? '#334155' : '#64748b'} />
        <rect x="16" y="29" width="4" height="2" fill={isBurned ? '#1e293b' : '#475569'} />

        {/* ========================================================= */}
        {/* 5. ROBOT TORSO & PANEL (y=31 to y=41) */}
        {/* ========================================================= */}
        {/* Torso Outline */}
        <rect x="8" y="31" width="20" height="11" fill="#111827" />
        <rect x="7" y="32" width="22" height="9" fill="#111827" />

        {/* Torso Fill */}
        <rect
          x="8"
          y="32"
          width="20"
          height="9"
          fill={isBurned ? '#334155' : '#475569'}
        />
        {/* Torso Top Highlight */}
        {!isBurned && <rect x="8" y="32" width="19" height="1" fill="#64748b" />}

        {/* Torso Center Panel */}
        <rect x="11" y="34" width="14" height="6" fill="#1e293b" />
        {/* 3 LED Lights (Green, Orange, Cyan) */}
        <rect x="13" y="35" width="2" height="2" fill={isHappy ? '#10b981' : isPanic ? '#ef4444' : '#22c55e'} />
        <rect x="17" y="35" width="2" height="2" fill="#f59e0b" />
        <rect x="21" y="35" width="2" height="2" fill="#38bdf8" />
        {/* Battery / Status Gauge bar */}
        <rect x="13" y="38" width="10" height="1" fill="#090d16" />
        <rect
          x="13"
          y="38"
          width={isHappy ? '10' : '7'}
          height="1"
          fill={isHappy ? '#10b981' : '#38bdf8'}
        />

        {/* ========================================================= */}
        {/* 6. ARMS & HANDS / HELD ITEMS (y=32 to y=41) */}
        {/* ========================================================= */}
        {/* Left Arm Joint & Hand */}
        <rect x="4" y="32" width="4" height="3" fill="#111827" />
        <rect x="4" y="33" width="3" height="2" fill="#64748b" />
        <rect
          x="3"
          y={holdingItem !== 'none' || isHappy ? '30' : isPanic ? '28' : '35'}
          width="4"
          height="4"
          fill="#111827"
        />
        <rect
          x="4"
          y={holdingItem !== 'none' || isHappy ? '31' : isPanic ? '29' : '36'}
          width="2"
          height="2"
          fill={isBurned ? '#334155' : '#94a3b8'}
        />

        {/* Right Arm Joint & Hand */}
        <rect x="28" y="32" width="4" height="3" fill="#111827" />
        <rect x="29" y="33" width="3" height="2" fill="#64748b" />
        <rect
          x="29"
          y={holdingItem !== 'none' || isHappy ? '30' : isPanic ? '28' : '35'}
          width="4"
          height="4"
          fill="#111827"
        />
        <rect
          x="30"
          y={holdingItem !== 'none' || isHappy ? '31' : isPanic ? '29' : '36'}
          width="2"
          height="2"
          fill={isBurned ? '#334155' : '#94a3b8'}
        />

        {/* HELD ITEM: Mini Pixel Ramen Bowl (In Title & Success Hero) */}
        {holdingItem === 'ramen' && (
          <g transform="translate(10, 30)">
            {/* Steam pixels floating */}
            <rect x="5" y="0" width="1" height="1" fill="#ffffff" opacity="0.9" />
            <rect x="6" y="-1" width="1" height="1" fill="#ffffff" opacity="0.8" />
            <rect x="10" y="0" width="1" height="1" fill="#ffffff" opacity="0.9" />
            <rect x="11" y="-1" width="1" height="1" fill="#ffffff" opacity="0.8" />

            {/* Bowl Outline */}
            <rect x="2" y="2" width="12" height="6" fill="#111827" />
            <rect x="3" y="8" width="10" height="1" fill="#111827" />
            {/* Red Bowl Body */}
            <rect x="2" y="3" width="12" height="4" fill="#dc2626" />
            <rect x="4" y="7" width="8" height="1" fill="#991b1b" />
            {/* Soup & Curly Noodle Pixels */}
            <rect x="3" y="3" width="10" height="2" fill="#ea580c" />
            <rect x="4" y="3" width="1" height="1" fill="#fde047" />
            <rect x="6" y="4" width="2" height="1" fill="#fde047" />
            <rect x="9" y="3" width="1" height="1" fill="#fde047" />
            <rect x="11" y="4" width="1" height="1" fill="#fde047" />
            {/* Egg Yolk pixel & Scallion pixel */}
            <rect x="7" y="3" width="2" height="1" fill="#f59e0b" />
            <rect x="5" y="4" width="1" height="1" fill="#22c55e" />
          </g>
        )}

        {/* HELD ITEM: Mini Pixel Pot */}
        {holdingItem === 'pot' && (
          <g transform="translate(10, 31)">
            {/* Handles */}
            <rect x="0" y="3" width="2" height="2" fill="#b45309" />
            <rect x="14" y="3" width="2" height="2" fill="#b45309" />
            {/* Pot Outline & Body */}
            <rect x="2" y="2" width="12" height="6" fill="#111827" />
            <rect x="2" y="2" width="12" height="1" fill="#fef08a" />
            <rect x="3" y="3" width="10" height="4" fill="#facc15" />
            <rect x="4" y="6" width="8" height="1" fill="#d97706" />
          </g>
        )}
      </svg>
    </div>
  );
};
