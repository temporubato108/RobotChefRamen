import React, { useState } from 'react';
import { CardType } from '../../types/cooking';
import { PixelCard } from '../pixel/PixelCard';
import { PixelButton } from '../pixel/PixelButton';
import { soundManager } from '../../utils/soundEffects';

interface OrderSelectScreenProps {
  initialSequence?: CardType[];
  onStartCooking: (sequence: CardType[]) => void;
}

const ALL_CARDS: CardType[] = ['pot', 'water', 'fire', 'ramen'];

function shuffleCards(cards: CardType[]): CardType[] {
  const shuffled = [...cards];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export const OrderSelectScreen: React.FC<OrderSelectScreenProps> = ({
  initialSequence = [],
  onStartCooking,
}) => {
  // Slots for 4 steps: (CardType | null)[]
  const [selectedSlots, setSelectedSlots] = useState<(CardType | null)[]>(() => {
    if (initialSequence.length === 4) {
      return [...initialSequence];
    }
    return [null, null, null, null];
  });

  // Randomly shuffled card deck for every session (Request 1)
  const [cardDeck] = useState<CardType[]>(() => shuffleCards(ALL_CARDS));

  const placedCards = selectedSlots.filter((c): c is CardType => c !== null);
  const isAllSelected = placedCards.length === 4;

  // Add card to first available empty slot
  const handleSelectCard = (card: CardType) => {
    const nextSlots = [...selectedSlots];
    const emptyIndex = nextSlots.findIndex((c) => c === null);
    if (emptyIndex !== -1) {
      nextSlots[emptyIndex] = card;
      setSelectedSlots(nextSlots);
      soundManager.play('place');
    }
  };

  // Remove card from a specific slot
  const handleRemoveFromSlot = (slotIndex: number) => {
    const nextSlots = [...selectedSlots];
    nextSlots[slotIndex] = null;
    setSelectedSlots(nextSlots);
    soundManager.play('click');
  };

  // Reset all slots
  const handleReset = () => {
    setSelectedSlots([null, null, null, null]);
    soundManager.play('click');
  };

  // Start cooking
  const handleStart = () => {
    if (isAllSelected) {
      onStartCooking(placedCards);
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between p-3 sm:p-5 max-w-2xl mx-auto w-full animate-scene-enter">
      {/* 1. Header Section */}
      <div className="w-full text-center mb-3">
        <div className="inline-block mb-1.5 px-4 py-1 bg-amber-400 border-2 border-slate-950 rounded-full text-xs sm:text-sm font-black text-slate-950 shadow-sm animate-bounce-subtle">
          🤖 로봇 셰프를 도와주세요!
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
          조리 순서를 정해주세요!
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-bold mt-0.5">
          아래 카드를 터치하여 1번부터 4번까지 순서대로 채워주세요.
        </p>
      </div>

      {/* 2. 4 Recipe Step Slots (1 ➔ 2 ➔ 3 ➔ 4) */}
      <div className="w-full bg-white border-4 border-slate-900 rounded-3xl p-4 sm:p-5 shadow-xl mb-4">
        <div className="flex items-center justify-between mb-3 px-1">
          <span className="text-xs sm:text-sm font-black text-slate-800 flex items-center gap-1.5">
            <span>📋</span> 선택한 조리 순서 ({placedCards.length}/4)
          </span>
          {placedCards.length > 0 && (
            <button
              onClick={handleReset}
              className="text-xs font-black text-rose-600 hover:text-rose-700 underline flex items-center gap-1 cursor-pointer"
            >
              <span>↺</span> 비우기
            </button>
          )}
        </div>

        {/* 4 Dotted / Placed Slots */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {selectedSlots.map((card, idx) => {
            const stepNum = idx + 1;
            return (
              <div key={idx} className="flex flex-col items-center justify-center">
                {card ? (
                  <PixelCard
                    cardType={card}
                    stepNumber={stepNum}
                    size="md"
                    onRemove={() => handleRemoveFromSlot(idx)}
                    className="w-full h-36 sm:h-40 shadow-lg"
                  />
                ) : (
                  <div className="w-full h-36 sm:h-40 border-3 border-dashed border-slate-400 rounded-xl bg-slate-50 flex flex-col items-center justify-center p-2 text-center select-none shadow-inner">
                    <span className="px-2.5 py-1 bg-slate-300 text-slate-800 rounded-md text-[11px] font-black mb-2 shadow-xs">
                      {stepNum}번 순서
                    </span>
                    <span className="text-2xl text-slate-400 opacity-60">➕</span>
                    <span className="text-[11px] text-slate-400 font-bold mt-1.5">
                      카드 선택
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. 4 Available Big Pixel Cards Pool (Randomly Shuffled) */}
      <div className="w-full bg-amber-50 border-3 border-amber-400 rounded-2xl p-3 sm:p-4 shadow-md mb-4">
        <div className="text-xs sm:text-sm font-black text-amber-950 mb-2.5 flex items-center justify-between">
          <span>📦 조리 카드 4종</span>
          <span className="text-[11px] text-amber-800">한 번씩만 선택 가능</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3">
          {cardDeck.map((cardKey) => {
            const isUsed = selectedSlots.includes(cardKey);
            return (
              <div key={cardKey} className="relative">
                <PixelCard
                  cardType={cardKey}
                  disabled={isUsed}
                  size="md"
                  onClick={() => !isUsed && handleSelectCard(cardKey)}
                  className={`w-full h-32 sm:h-36 ${
                    isUsed ? 'grayscale opacity-30 cursor-not-allowed' : 'hover:scale-103'
                  }`}
                />
                {isUsed && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <span className="px-2 py-1 bg-slate-900/90 text-white rounded-md text-xs font-black border border-white shadow">
                      배치됨 ✓
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Bottom Start Button */}
      <div className="w-full flex flex-col items-center gap-2">
        <PixelButton
          variant={isAllSelected ? 'success' : 'secondary'}
          size="lg"
          disabled={!isAllSelected}
          onClick={handleStart}
          className={`w-full max-w-md text-base sm:text-xl font-black py-4 ${
            isAllSelected ? 'animate-bounce-subtle shadow-xl' : ''
          }`}
        >
          {isAllSelected ? '🍳 [ 조리 시작하기 ]' : `카드를 4개 모두 골라주세요 (${placedCards.length}/4)`}
        </PixelButton>

        <p className="text-xs text-slate-500 font-bold text-center">
          {isAllSelected
            ? '준비 완료! 로봇 셰프가 순서대로 조리를 실행합니다.'
            : '4장의 카드를 모두 채우면 조리를 시작할 수 있습니다.'}
        </p>
      </div>
    </div>
  );
};
