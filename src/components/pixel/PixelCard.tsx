import React from 'react';
import { CardType } from '../../types/cooking';
import { COOKING_CARDS } from '../../constants/recipeData';
import { PixelRamenItem } from './PixelRamenItem';
import { soundManager } from '../../utils/soundEffects';

interface PixelCardProps {
  cardType: CardType;
  isSelected?: boolean;
  stepNumber?: number; // If placed in a step slot (1~4)
  isDraggable?: boolean;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export const PixelCard: React.FC<PixelCardProps> = ({
  cardType,
  isSelected = false,
  stepNumber,
  disabled = false,
  size = 'md',
  onClick,
  onRemove,
  className = '',
}) => {
  const card = COOKING_CARDS[cardType];

  const handleClick = () => {
    if (disabled) return;
    soundManager.play('place');
    if (onClick) {
      onClick();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundManager.play('click');
    if (onRemove) {
      onRemove();
    }
  };

  const renderCardIllustration = () => {
    switch (cardType) {
      case 'pot':
        // 24 x 20 True Stepped Pixel Pot
        return (
          <div className="w-14 h-12 flex items-center justify-center">
            <svg
              viewBox="0 0 24 20"
              className="w-full h-full drop-shadow-sm"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Left Handle */}
              <rect x="1" y="8" width="3" height="4" fill="#111827" />
              <rect x="2" y="9" width="1" height="2" fill="#b45309" />
              {/* Right Handle */}
              <rect x="20" y="8" width="3" height="4" fill="#111827" />
              <rect x="21" y="9" width="1" height="2" fill="#b45309" />

              {/* Pot Outer Black Outline */}
              <rect x="3" y="5" width="18" height="2" fill="#111827" />
              <rect x="4" y="7" width="16" height="9" fill="#111827" />
              <rect x="5" y="16" width="14" height="2" fill="#111827" />
              <rect x="7" y="18" width="10" height="1" fill="#111827" />

              {/* Pot Golden Body Fill */}
              <rect x="4" y="6" width="16" height="1" fill="#fef08a" />
              <rect x="5" y="7" width="14" height="9" fill="#facc15" />
              <rect x="6" y="16" width="12" height="1" fill="#eab308" />
              <rect x="8" y="17" width="8" height="1" fill="#ca8a04" />

              {/* Highlight / Shading */}
              <rect x="5" y="8" width="2" height="7" fill="#fef08a" />
              <rect x="17" y="8" width="2" height="7" fill="#ca8a04" />
            </svg>
          </div>
        );

      case 'water':
        // 24 x 20 True Stepped Pixel Droplet
        return (
          <div className="w-14 h-12 flex items-center justify-center">
            <svg
              viewBox="0 0 24 20"
              className="w-full h-full drop-shadow-sm"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Droplet Outline */}
              <rect x="11" y="2" width="2" height="2" fill="#111827" />
              <rect x="10" y="4" width="4" height="2" fill="#111827" />
              <rect x="9" y="6" width="6" height="2" fill="#111827" />
              <rect x="8" y="8" width="8" height="2" fill="#111827" />
              <rect x="7" y="10" width="10" height="6" fill="#111827" />
              <rect x="8" y="16" width="8" height="2" fill="#111827" />
              <rect x="10" y="18" width="4" height="1" fill="#111827" />

              {/* Water Blue Fill */}
              <rect x="11" y="3" width="2" height="1" fill="#38bdf8" />
              <rect x="10" y="5" width="4" height="1" fill="#38bdf8" />
              <rect x="9" y="7" width="6" height="2" fill="#38bdf8" />
              <rect x="8" y="9" width="8" height="6" fill="#0284c7" />
              <rect x="9" y="15" width="6" height="2" fill="#0369a1" />

              {/* White Pixel Highlight */}
              <rect x="9" y="8" width="2" height="4" fill="#e0f2fe" />
              <rect x="11" y="7" width="1" height="2" fill="#ffffff" />
            </svg>
          </div>
        );

      case 'fire':
        return (
          <div className="w-16 h-14 flex items-center justify-center">
            <svg
              viewBox="0 0 24 20"
              className="w-12 h-11 drop-shadow-sm"
              style={{ shapeRendering: 'crispEdges', imageRendering: 'pixelated' }}
            >
              {/* Outer Outline */}
              <rect x="11" y="1" width="2" height="2" fill="#111827" />
              <rect x="10" y="3" width="4" height="3" fill="#111827" />
              <rect x="8" y="6" width="8" height="3" fill="#111827" />
              <rect x="6" y="9" width="12" height="7" fill="#111827" />
              <rect x="8" y="16" width="8" height="2" fill="#111827" />
              <rect x="10" y="18" width="4" height="1" fill="#111827" />

              {/* Red Outer Flame */}
              <rect x="11" y="2" width="2" height="2" fill="#ef4444" />
              <rect x="9" y="4" width="6" height="3" fill="#ef4444" />
              <rect x="7" y="7" width="10" height="9" fill="#ef4444" />
              <rect x="9" y="16" width="6" height="1" fill="#dc2626" />

              {/* Orange Middle Flame */}
              <rect x="11" y="6" width="2" height="2" fill="#f97316" />
              <rect x="9" y="8" width="6" height="6" fill="#f97316" />

              {/* Yellow Core Flame */}
              <rect x="11" y="9" width="2" height="4" fill="#fde047" />
              <rect x="10" y="11" width="4" height="2" fill="#fef08a" />
            </svg>
          </div>
        );

      case 'ramen':
        return (
          <div className="w-16 h-14 flex items-center justify-center">
            <PixelRamenItem size={76} showSoupPack={true} />
          </div>
        );
    }
  };

  const isSmall = size === 'sm';
  const isLarge = size === 'lg';

  return (
    <div
      onClick={handleClick}
      role="button"
      tabIndex={0}
      className={`
        relative flex flex-col items-center justify-between
        rounded-2xl border-4 transition-all duration-100 select-none
        ${
          disabled
            ? 'opacity-35 cursor-not-allowed bg-slate-100 border-slate-300'
            : isSelected
            ? 'bg-amber-100 border-amber-600 shadow-[0_4px_0_0_#b45309] translate-y-[-2px]'
            : 'bg-white hover:bg-amber-50 border-slate-900 shadow-[0_4px_0_0_#0f172a] active:shadow-none active:translate-y-1 cursor-pointer'
        }
        ${isSmall ? 'w-20 h-24 p-1.5' : isLarge ? 'w-36 h-44 p-3' : 'w-28 h-36 p-2'}
        ${className}
      `}
    >
      {/* Step Badge */}
      {stepNumber !== undefined && (
        <div className="absolute -top-3 -left-3 bg-indigo-600 text-white border-2 border-slate-950 rounded-lg px-2 py-0.5 text-[11px] font-black shadow-md">
          STEP {stepNumber}
        </div>
      )}

      {/* Remove Button (X) */}
      {onRemove && (
        <button
          onClick={handleRemove}
          title="제거하기"
          className="absolute -top-2 -right-2 w-6 h-6 bg-rose-500 hover:bg-rose-600 text-white rounded-full border-2 border-slate-950 flex items-center justify-center text-xs font-black shadow-md transition-transform hover:scale-110 active:scale-95"
        >
          ✕
        </button>
      )}

      {/* Illustration Area */}
      <div className="w-full flex-1 flex items-center justify-center">
        {renderCardIllustration()}
      </div>

      {/* Card Info */}
      <div className="w-full text-center flex flex-col items-center gap-0.5">
        <span className={`font-black text-slate-950 leading-tight ${isSmall ? 'text-xs' : 'text-sm'}`}>
          {card.name}
        </span>
        {!isSmall && (
          <span className="text-[10px] text-slate-600 font-extrabold">
            {card.actionText}
          </span>
        )}
      </div>
    </div>
  );
};
