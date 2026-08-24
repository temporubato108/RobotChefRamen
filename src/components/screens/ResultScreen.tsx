import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { SimulationResult } from '../../types/cooking';
import { COOKING_CARDS, RESULT_METAS } from '../../constants/recipeData';
import { PixelKitchen } from '../pixel/PixelKitchen';
import { PixelCookingPot } from '../pixel/PixelCookingPot';
import { PixelRobotChef } from '../pixel/PixelRobotChef';
import { PixelButton } from '../pixel/PixelButton';
import { soundManager } from '../../utils/soundEffects';

interface ResultScreenProps {
  result: SimulationResult;
  onRetry: () => void;
  onGoHome: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  result,
  onRetry,
  onGoHome,
}) => {
  const { isSuccess, resultType, recipeSequence, finalKitchenState } = result;
  const meta = RESULT_METAS[resultType];

  useEffect(() => {
    if (isSuccess) {
      soundManager.play('success_fanfare');
      // Triumphant Confetti shower!
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#ef4444', '#10b981', '#3b82f6', '#ec4899', '#facc15'],
        });
      } catch {
        // Safe fallback
      }
    } else {
      soundManager.play('fail_result');
    }
  }, [isSuccess]);

  return (
    <div className="flex-1 flex flex-col items-center justify-between p-3 sm:p-5 max-w-2xl mx-auto w-full">
      {/* 1. Result Title Header */}
      <div className="w-full text-center mb-3">
        {isSuccess ? (
          <div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 leading-tight flex items-center justify-center gap-2">
              <span>🎉</span> 라면 완성! <span>🎉</span>
            </h2>
            <p className="text-sm sm:text-base font-extrabold text-indigo-700 mt-1">
              로봇 셰프가 라면을 완성했습니다.
            </p>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-tight flex items-center justify-center gap-2">
              <span>😵</span> 어라...?
            </h2>
            <p className="text-sm sm:text-base font-extrabold text-rose-600 mt-1">
              로봇 셰프가 라면 만들기에 실패했어요.
            </p>
          </div>
        )}
      </div>

      {/* 2. Visual Centerpiece (Consistent Curvature & Clean Borders) */}
      <div className="w-full bg-white border-4 border-slate-900 rounded-3xl p-4 sm:p-6 shadow-2xl mb-4 flex flex-col items-center">
        {isSuccess ? (
          // SUCCESS: Steaming Finished Ramen Pot (Pure SVG Pixel Art) + Golden Recipe Banner
          <div className="w-full flex flex-col items-center my-2">
            <div className="w-60 sm:w-76 animate-bounce-subtle">
              <PixelCookingPot
                hasPot={true}
                waterLevel={3}
                waterInPot={true}
                fireLit={true}
                isBoiling={true}
                ramenInPot={true}
                ramenState="cooked"
                isBurned={false}
                size="100%"
              />
            </div>
            <div className="mt-4 px-4 py-1.5 bg-amber-100 border-2 border-amber-500 rounded-full text-xs sm:text-sm font-black text-amber-950 shadow-sm animate-bounce-subtle">
              ✨ 쫄깃쫄깃! 최고의 황금 레시피 완성! ✨
            </div>
          </div>
        ) : (
          // FAILURE: Clean Pixel Kitchen without mismatched curvature wrapper
          <div className="w-full flex flex-col items-center">
            <div className="w-full mb-3">
              <PixelKitchen state={finalKitchenState} isCloseUp={false} />
            </div>

            {/* Robot Chef reaction with cause */}
            <div className="w-full flex items-center gap-3 p-3 bg-rose-50 border-2 border-rose-400 rounded-2xl">
              <PixelRobotChef
                mood={finalKitchenState.chefMood}
                size={75}
                animate={true}
              />
              <div className="flex-1 text-left">
                <span className="text-[11px] font-black text-rose-800 block mb-0.5">
                  🤖 로봇 셰프의 한마디:
                </span>
                <p className="text-xs sm:text-sm font-black text-slate-900 leading-snug">
                  {meta.message}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. Core Educational Message Box */}
      <div className="w-full bg-gradient-to-r from-amber-50 via-indigo-50 to-amber-50 border-3 border-indigo-300 rounded-2xl p-4 shadow-md mb-4 text-center">
        <div className="text-[11px] font-black text-indigo-900 mb-1 flex items-center justify-center gap-1">
          <span>💡</span> 오늘의 핵심 교육 메시지
        </div>
        <blockquote className="text-sm sm:text-base font-black text-indigo-950 leading-relaxed">
          &ldquo;어떤 일을 컴퓨터에게 시키려면 <br />
          <span className="text-blue-700 underline decoration-amber-400 decoration-3">순서대로 정확하게</span> 알려주어야 합니다.&rdquo;
        </blockquote>

        {/* Selected Sequence Review */}
        <div className="mt-3 pt-2.5 border-t border-indigo-200 flex flex-col items-center gap-1.5">
          <span className="text-[10px] font-extrabold text-slate-600">
            내가 선택했던 조리 순서:
          </span>
          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {recipeSequence.map((cardKey, idx) => {
              const card = COOKING_CARDS[cardKey];
              return (
                <React.Fragment key={idx}>
                  <span className="px-2.5 py-1 bg-white border-2 border-slate-900 rounded-lg text-xs font-black text-slate-900 shadow-xs">
                    {idx + 1}. {card.name} {card.emoji}
                  </span>
                  {idx < recipeSequence.length - 1 && (
                    <span className="text-indigo-400 font-black text-xs">➔</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* 4. Action Buttons */}
      <div className="w-full flex items-center justify-center gap-3">
        <PixelButton
          variant="secondary"
          size="md"
          onClick={onGoHome}
          className="flex-1 max-w-[140px]"
        >
          🏠 타이틀로
        </PixelButton>

        <PixelButton
          variant={isSuccess ? 'success' : 'warning'}
          size="lg"
          onClick={onRetry}
          className="flex-1 max-w-[260px] text-base sm:text-lg font-black py-3.5 shadow-xl animate-bounce-subtle"
        >
          🔄 [ 다시 해보기 ]
        </PixelButton>
      </div>
    </div>
  );
};
