import React, { useState, useEffect, useRef } from 'react';
import { CardType, KitchenState, SimulationResult } from '../../types/cooking';
import { simulateCooking } from '../../engine/cookingSimulator';
import { PixelKitchen } from '../pixel/PixelKitchen';
import { PixelRobotChef } from '../pixel/PixelRobotChef';
import { PixelButton } from '../pixel/PixelButton';
import { soundManager } from '../../utils/soundEffects';

interface CookingExecuteScreenProps {
  recipeSequence: CardType[];
  onFinish: (result: SimulationResult) => void;
}

export const CookingExecuteScreen: React.FC<CookingExecuteScreenProps> = ({
  recipeSequence,
  onFinish,
}) => {
  const simulation = useRef<SimulationResult>(simulateCooking(recipeSequence)).current;
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Micro-phase for Step 1 'fire' sequence (0: unlit stove, 1: small fire lit, 2: violent fire burst)
  const [firstStepFirePhase, setFirstStepFirePhase] = useState<number>(0);

  // Micro-phase for Step 1 'ramen' sequence (0: noodle block placed on stove, 1: soup packet sprinkles seasoning)
  const [firstStepRamenPhase, setFirstStepRamenPhase] = useState<number>(0);

  const activeStep = simulation.steps[currentStepIndex];
  const isFirstStepFire = activeStep.stepNumber === 1 && activeStep.card === 'fire';
  const isFirstStepRamen = activeStep.stepNumber === 1 && activeStep.card === 'ramen';
  const isLastStep = currentStepIndex >= simulation.steps.length - 1;

  // Compute live active kitchen state with micro-phase for Step 1 fire and Step 1 ramen
  const getLiveKitchenState = (): KitchenState => {
    if (isFirstStepFire) {
      if (firstStepFirePhase === 0) {
        // Phase 0: 3초간 밸브를 돌려 불을 켜려고 함 (0.0s ~ 3.0s)
        return {
          ...activeStep.kitchenState,
          fireLit: false,
          isBurned: false,
          hasSmoke: false,
          sprinklerTriggered: false,
          chefMood: 'cooking',
          actionNarration: '로봇 셰프가 가스레인지 밸브를 돌려 불을 켜려고 합니다.',
          statusNarration: '틱! 틱! 밸브를 돌리며 점화 스파크를 튀기고 있어요.',
        };
      } else if (firstStepFirePhase === 1) {
        // Phase 1: 불이 높게 솟아오름 (3.0s ~ 4.5s)
        return {
          ...activeStep.kitchenState,
          fireLit: true,
          isBurned: false,
          hasSmoke: true,
          sprinklerTriggered: false,
          chefMood: 'surprised',
          actionNarration: '콰아앙! 가스 불꽃이 높게 솟아올랐어요!',
          statusNarration: '냄비가 없는 가스레인지에서 거대한 불꽃이 치솟습니다!',
        };
      } else {
        // Phase 2: 로봇셰프가 그을림 (4.5s ~ 6.5s) - 화재경보기/스프링클러 제거
        return {
          ...activeStep.kitchenState,
          fireLit: true,
          isBurned: true,
          hasSmoke: true,
          sprinklerTriggered: false,
          chefMood: 'burned',
          actionNarration: '앗 뜨거워! 치솟은 불꽃에 로봇 셰프가 그을려버렸어요!',
          statusNarration: '콜록콜록! 연기가 피어오르고 셰프의 모자가 그을렸어요.',
        };
      }
    }

    if (isFirstStepRamen) {
      if (firstStepRamenPhase === 0) {
        return {
          ...activeStep.kitchenState,
          soupPacketVisible: false,
          actionNarration: '로봇 셰프가 냄비 없는 가스레인지 위에 생라면을 올려놓았어요.',
          statusNarration: '가스레인지 위에 덜컥! 생라면이 놓였습니다.',
        };
      } else {
        return {
          ...activeStep.kitchenState,
          soupPacketVisible: true,
          actionNarration: '로봇 셰프가 생라면 위에 스프 봉지를 털어 스프를 솔솔 뿌립니다!',
          statusNarration: '스프 가루가 생라면 위로 쏟아져 내리고 있어요.',
        };
      }
    }

    return activeStep.kitchenState;
  };

  const currentState = getLiveKitchenState();

  // Handle micro-timeline for Step 1 'fire'
  useEffect(() => {
    if (!isFirstStepFire) return;

    // 0.0s ~ 3.0s: 밸브 점화 시도 (가스밸브 돌리는 효과음 1회 재생)
    setFirstStepFirePhase(0);
    soundManager.play('wet_stove');

    // 3.0s: 불이 높게 솟아오름 (폭발)
    const fireTimer = setTimeout(() => {
      setFirstStepFirePhase(1);
      soundManager.play('explosion');
    }, 3000);

    // 4.5s: 로봇셰프가 그을림
    const singeTimer = setTimeout(() => {
      setFirstStepFirePhase(2);
      soundManager.play('sizzle');
    }, 4500);

    return () => {
      clearTimeout(fireTimer);
      clearTimeout(singeTimer);
    };
  }, [isFirstStepFire]);

  // Handle micro-timeline for Step 1 'ramen'
  useEffect(() => {
    if (!isFirstStepRamen) return;

    // 0.0s: 생라면이 가스레인지 위에 놓임 (스프봉지 없음)
    setFirstStepRamenPhase(0);
    soundManager.play('ramen');

    // 1.0s: 1초 후 스프 봉지가 나타나며 스프를 흔들어 뿌림
    const packetTimer = setTimeout(() => {
      setFirstStepRamenPhase(1);
      soundManager.play('place');
    }, 1000);

    return () => clearTimeout(packetTimer);
  }, [isFirstStepRamen]);

  // Regular step sound trigger (for all other steps)
  useEffect(() => {
    if (!isFirstStepFire && !isFirstStepRamen && activeStep) {
      soundManager.play(activeStep.soundType);
    }
    return () => {
      soundManager.stopWater();
    };
  }, [currentStepIndex, isFirstStepFire, isFirstStepRamen, activeStep]);

  // Cleanup any playing continuous sound on unmount
  useEffect(() => {
    return () => {
      soundManager.stopWater();
    };
  }, []);

  // Step progression timer
  useEffect(() => {
    if (!isAutoPlaying) return;

    // Longer duration for Step 1 Fire (6.5s) and Step 1 Ramen (3.8s)
    const stepDuration = isFirstStepFire
      ? 6500
      : isFirstStepRamen
      ? 3800
      : currentState.isBurned || currentState.isStoveWet || currentState.isAborted
      ? 3500
      : 3000;

    const timer = setTimeout(() => {
      soundManager.stopWater();
      if (!isLastStep) {
        setCurrentStepIndex((prev) => prev + 1);
      } else {
        // Wait a moment on final state before transitioning to result
        const finishTimer = setTimeout(() => {
          soundManager.stopWater();
          onFinish(simulation);
        }, 2200);
        return () => clearTimeout(finishTimer);
      }
    }, stepDuration);

    return () => clearTimeout(timer);
  }, [currentStepIndex, isLastStep, isAutoPlaying, isFirstStepFire, isFirstStepRamen, onFinish, simulation, currentState]);

  // Skip directly to result
  const handleSkipToResult = () => {
    setIsAutoPlaying(false);
    onFinish(simulation);
  };

  // Get formal Stage 3 action label
  const getActionHeading = () => {
    switch (activeStep.card) {
      case 'pot':
        return '🥘 냄비를 올립니다.';
      case 'water':
        return '💧 물을 붓습니다.';
      case 'fire':
        return '🔥 불을 켭니다.';
      case 'ramen':
        return '🍜 라면과 스프를 넣습니다.';
    }
  };

  return (
    <div className="flex-1 flex flex-col items-center justify-between p-2 sm:p-4 max-w-3xl mx-auto w-full">
      {/* 1. Minimal Clean Top Header (STEP 1 / 4 + Formal Action Label) */}
      <div className="w-full flex items-center justify-between bg-white border-3 border-slate-900 rounded-2xl px-4 py-2.5 shadow-md mb-2">
        {/* Step Badge */}
        <div className="flex items-center gap-2.5">
          <span className="px-3.5 py-1 bg-amber-400 border-2 border-slate-950 rounded-lg text-xs sm:text-sm font-black text-slate-950 shadow-xs">
            STEP {activeStep.stepNumber} / 4
          </span>
          {/* Action text */}
          <span className="text-sm sm:text-base font-black text-slate-900 flex items-center gap-1.5">
            {getActionHeading()}
          </span>
        </div>

        {/* Small Skip Button */}
        <button
          onClick={handleSkipToResult}
          className="text-xs font-bold text-slate-400 hover:text-slate-700 px-2 py-1 rounded cursor-pointer"
        >
          건너뛰기 ⏩
        </button>
      </div>

      {/* 2. Main Large Cinematic Close-up Kitchen Stage */}
      <div className="w-full relative flex-1 flex flex-col items-center justify-center my-1">
        {/* Close-Up Kitchen View */}
        <PixelKitchen
          state={currentState}
          currentCard={activeStep.card}
          stepNumber={activeStep.stepNumber}
          isCloseUp={true}
        />

        {/* Robot Chef reaction in corner */}
        <div className="absolute -bottom-3 right-3 sm:right-6 pointer-events-none z-30 flex flex-col items-center">
          {/* Robot Speech Bubble */}
          <div className="mb-1 px-3 py-1 bg-white/95 border-2 border-slate-950 rounded-lg text-xs font-black text-slate-900 shadow-md text-center animate-bounce-subtle">
            {currentState.chefMood === 'burned' && '🔥 으악! 불이야!!'}
            {currentState.chefMood === 'panic' && '🚨 비상사태!!'}
            {currentState.chefMood === 'surprised' && '💦 어라라?!'}
            {currentState.chefMood === 'cooking' && '🍳 척척 조리 중!'}
            {currentState.chefMood === 'happy' && '✨ 보글보글 맛있는 냄새!'}
            {currentState.chefMood === 'sad' && '💧 흑흑...'}
            {currentState.chefMood === 'idle' && '🤖 명령 실행 중...'}
          </div>

          <PixelRobotChef
            mood={currentState.chefMood}
            size={110}
            animate={true}
          />
        </div>
      </div>

      {/* 3. Live Physical Cause-and-Effect Narration Bar */}
      <div className="w-full bg-slate-900 text-white border-3 border-slate-950 rounded-2xl px-4 py-2.5 shadow-lg mt-2 flex items-center justify-between">
        <div className="flex-1 pr-2">
          <p className="text-xs sm:text-sm font-black text-amber-300">
            {currentState.actionNarration}
          </p>
          <p className="text-[11px] sm:text-xs text-slate-300 font-medium truncate">
            {currentState.statusNarration}
          </p>
        </div>

        {/* Next / Result Button */}
        <div>
          {isLastStep ? (
            <PixelButton
              variant="success"
              size="sm"
              onClick={() => onFinish(simulation)}
              className="text-xs font-black animate-pulse shadow-md"
            >
              결과 보기 ➔
            </PixelButton>
          ) : (
            <PixelButton
              variant="primary"
              size="sm"
              onClick={() => setCurrentStepIndex((prev) => prev + 1)}
              className="text-xs font-bold"
            >
              다음 ▶
            </PixelButton>
          )}
        </div>
      </div>
    </div>
  );
};
