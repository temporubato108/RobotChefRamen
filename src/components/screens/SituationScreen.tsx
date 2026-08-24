import React, { useState } from 'react';
import { PixelRobotChef } from '../pixel/PixelRobotChef';
import { PixelButton } from '../pixel/PixelButton';
import { PixelBadge } from '../pixel/PixelBadge';
import { soundManager } from '../../utils/soundEffects';

interface SituationScreenProps {
  onProceed: () => void;
}

interface DialogueStep {
  sceneNum: 1 | 2 | 3;
  sceneTitle: string;
  speaker?: string;
  subSpeakerNote?: string;
  text: string;
  subActionNote?: string;
  isAlertRed?: boolean; // Red background for "문제가 생겼습니다!"
  chefMood: 'happy' | 'surprised' | 'cooking';
  isNodding?: boolean;
  isWinking?: boolean;
  showQuestionBubble?: boolean;
  holdingItem?: 'none' | 'pot' | 'ramen';
}

const DIALOGUE_STEPS: DialogueStep[] = [
  // Story 1/3 (스토리 1/3 - 문장 1)
  {
    sceneNum: 1,
    sceneTitle: '배고픈 방과후',
    speaker: '나:',
    text: '“로봇 셰프! 나 학교 끝나고 왔더니 배고파 죽겠어. 맛있는 라면 하나만 끓여줘!”',
    chefMood: 'happy',
    isNodding: false,
    isWinking: false,
    showQuestionBubble: false,
  },
  // Story 1/3 (스토리 1/3 - 문장 2)
  {
    sceneNum: 1,
    sceneTitle: '배고픈 방과후',
    speaker: '로봇 셰프:',
    text: '“치-익. 안녕하세요, 주인님. \'라면 끓이기\' 명령을 감지했습니다.”',
    chefMood: 'cooking',
    isNodding: false,
    isWinking: true,
    showQuestionBubble: false,
  },
  // Story 1/3 (스토리 1/3 - 문장 3)
  {
    sceneNum: 1,
    sceneTitle: '배고픈 방과후',
    speaker: '로봇 셰프:',
    text: '“라면을 끓이기 위해 정확한 조리 순서를 알려주세요.”',
    subActionNote: '🤖 로봇 셰프가 씩씩하게 고개를 끄덕이며 명령을 대기합니다!',
    chefMood: 'cooking',
    isNodding: true,
    isWinking: true,
    showQuestionBubble: false,
  },
  // Story 1/3 (스토리 1/3 - 문장 4)
  {
    sceneNum: 1,
    sceneTitle: '배고픈 방과후',
    speaker: '나:',
    text: '“그냥 끓여주면 되지, 뭘 그렇게 어렵게 물어봐? 알아서 척척 해줘!”',
    chefMood: 'happy',
    isNodding: false,
    isWinking: false,
    showQuestionBubble: false,
  },
  // Story 2/3 (스토리 2/3 - 문장 1): Red Alert Error
  {
    sceneNum: 2,
    sceneTitle: '오류 발생!',
    speaker: '로봇 셰프:',
    text: '“오류 발생! 로봇은 \'알아서\'라는 단어를 이해할 수 없습니다. 조리 순서(알고리즘)를 직접 입력해 주셔야 작동합니다.”',
    isAlertRed: true,
    chefMood: 'surprised',
    showQuestionBubble: true,
  },
  // Story 2/3 (스토리 2/3 - 문장 2)
  {
    sceneNum: 2,
    sceneTitle: '오류 발생!',
    speaker: '나:',
    text: '“에휴, 똑똑한 줄 알았더니 진짜 답답하네. 알았어, 내가 순서 딱 정해줄 테니까 그대로만 해!”',
    isAlertRed: false,
    chefMood: 'surprised',
    showQuestionBubble: false,
  },
  // Story 2/3 (스토리 2/3 - 문장 3)
  {
    sceneNum: 2,
    sceneTitle: '오류 발생!',
    speaker: '로봇 셰프:',
    text: '“감사합니다. 네 가지 명령 카드를 올바른 순서대로 나열한 뒤 [조리 시작하기] 버튼을 눌러주십시오.”',
    isAlertRed: false,
    chefMood: 'happy',
    showQuestionBubble: false,
  },
  // Story 3/3 (스토리 3/3: 기존과 동일)
  {
    sceneNum: 3,
    sceneTitle: '재료 준비 완료',
    text: '올바른 조리 순서를 로봇 셰프에게 알려주세요!',
    chefMood: 'cooking',
    holdingItem: 'pot',
    showQuestionBubble: false,
  },
];

export const SituationScreen: React.FC<SituationScreenProps> = ({ onProceed }) => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isProceeding, setIsProceeding] = useState(false);

  const currentStep = DIALOGUE_STEPS[currentStepIndex];
  const isLastStep = currentStepIndex >= DIALOGUE_STEPS.length - 1;
  const isScene3 = currentStep.sceneNum === 3;

  const handleProceedClick = () => {
    if (isProceeding) return;
    setIsProceeding(true);
    soundManager.play('start');

    // Smooth stage exit transition (550ms)
    const navTimer = setTimeout(() => {
      onProceed();
    }, 550);

    return () => {
      clearTimeout(navTimer);
    };
  };

  const handleNext = () => {
    if (!isLastStep) {
      const nextStep = DIALOGUE_STEPS[currentStepIndex + 1];
      if (nextStep?.isAlertRed) {
        soundManager.play('robot_error');
      } else {
        soundManager.play('click');
      }
      setCurrentStepIndex((prev) => prev + 1);
    } else {
      handleProceedClick();
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      const prevStep = DIALOGUE_STEPS[currentStepIndex - 1];
      if (prevStep?.isAlertRed) {
        soundManager.play('robot_error');
      } else {
        soundManager.play('click');
      }
      setCurrentStepIndex((prev) => prev - 1);
    }
  };

  return (
    <div
      className={`flex-1 flex flex-col items-center justify-center p-3 sm:p-5 max-w-xl mx-auto w-full transition-all ${
        isProceeding ? 'animate-scene-leave' : 'animate-fade-in-smooth'
      }`}
    >
      {/* Top Scene Tracker */}
      <div className="mb-3 flex items-center gap-2">
        <PixelBadge variant="warning">
          스토리 {currentStep.sceneNum} / 3
        </PixelBadge>
        <span className="text-xs font-bold text-slate-700">
          {currentStep.sceneTitle}
        </span>
      </div>

      {/* Main Story Container (Fixed Dimensions to prevent jumping) */}
      <div className="w-full bg-white border-4 border-slate-900 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col items-center">
        {/* Visual Stage Area */}
        <div className="relative w-full h-44 flex items-center justify-center mb-2">
          {isScene3 ? (
            // Scene 3: Full Shot of Robot Chef and 4 Ingredients
            <div className="w-full flex flex-col items-center">
              <div className="mb-1 translate-y-[5px]">
                <PixelRobotChef
                  mood={currentStep.chefMood}
                  size={120}
                  holdingItem="pot"
                  animate={true}
                  isDoubleBlinking={true}
                />
              </div>

              {/* 4 Ingredients Banner */}
              <div className="w-full grid grid-cols-4 gap-2 px-2">
                <div className="p-1.5 bg-blue-50 border-2 border-blue-500 rounded-lg text-center shadow-xs">
                  <div className="text-xl mb-0.5">🥘</div>
                  <span className="text-[10px] font-black text-blue-900">냄비</span>
                </div>
                <div className="p-1.5 bg-cyan-50 border-2 border-cyan-500 rounded-lg text-center shadow-xs">
                  <div className="text-xl mb-0.5">💧</div>
                  <span className="text-[10px] font-black text-cyan-900">물</span>
                </div>
                <div className="p-1.5 bg-red-50 border-2 border-red-500 rounded-lg text-center shadow-xs">
                  <div className="text-xl mb-0.5">🔥</div>
                  <span className="text-[10px] font-black text-red-900">불</span>
                </div>
                <div className="p-1.5 bg-amber-50 border-2 border-amber-500 rounded-lg text-center shadow-xs">
                  <div className="text-xl mb-0.5">🍜</div>
                  <span className="text-[10px] font-black text-amber-900">라면+스프</span>
                </div>
              </div>
            </div>
          ) : (
            // Scenes 1 & 2: Large Animated Robot Chef
            <div className="relative">
              <PixelRobotChef
                mood={currentStep.chefMood}
                size={155}
                isNodding={currentStep.isNodding}
                isWinking={currentStep.isWinking}
                showQuestionBubble={currentStep.showQuestionBubble}
                animate={true}
              />
            </div>
          )}
        </div>

        {/* Fixed-Height Clean Dialogue Box (Prevents UI jumping) */}
        <div className="w-full min-h-[110px] flex flex-col justify-center my-3">
          <div
            className={`w-full p-4 rounded-2xl border-2 transition-colors duration-150 shadow-md ${
              currentStep.isAlertRed
                ? 'bg-red-600 text-white border-red-950 shadow-red-200'
                : 'bg-white text-slate-900 border-slate-900'
            }`}
          >
            {/* Speaker Header */}
            {currentStep.speaker && (
              <div className="flex items-center gap-1.5 mb-1">
                <span
                  className={`text-xs font-black px-2 py-0.5 rounded border ${
                    currentStep.isAlertRed
                      ? 'bg-red-800 text-white border-red-400'
                      : currentStep.speaker.startsWith('나')
                      ? 'bg-blue-100 text-blue-900 border-blue-300'
                      : 'bg-amber-100 text-amber-950 border-amber-300'
                  }`}
                >
                  {currentStep.speaker}
                </span>
                {currentStep.subSpeakerNote && (
                  <span className="text-[11px] font-bold text-indigo-700">
                    {currentStep.subSpeakerNote}
                  </span>
                )}
              </div>
            )}

            {/* Dialogue Text */}
            <p className={`text-sm sm:text-base font-black leading-snug ${currentStep.isAlertRed ? 'text-white' : 'text-slate-900'}`}>
              {currentStep.text}
            </p>

            {/* Sub-action status note if present */}
            {currentStep.subActionNote && (
              <p className="mt-2 text-xs font-black text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-300">
                {currentStep.subActionNote}
              </p>
            )}
          </div>
        </div>

        {/* Step Indicator Dots */}
        <div className="flex items-center gap-1.5 mb-4">
          {DIALOGUE_STEPS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                soundManager.play('click');
                setCurrentStepIndex(idx);
              }}
              className={`h-2.5 rounded-full border-2 border-slate-900 transition-all ${
                idx === currentStepIndex
                  ? 'w-6 bg-amber-400'
                  : 'w-2.5 bg-slate-200 hover:bg-slate-300'
              }`}
              title={`${idx + 1}단계로 이동`}
            />
          ))}
        </div>

        {/* Navigation Buttons */}
        <div className="w-full flex items-center justify-between gap-3">
          {currentStepIndex > 0 ? (
            <PixelButton variant="secondary" size="md" onClick={handlePrev}>
              ◀ 이전
            </PixelButton>
          ) : (
            <div className="w-20" />
          )}

          {!isLastStep ? (
            <PixelButton variant="primary" size="md" onClick={handleNext} className="font-black">
              다음 ▶
            </PixelButton>
          ) : (
            <PixelButton
              variant="success"
              size="lg"
              onClick={handleProceedClick}
              disabled={isProceeding}
              className={`flex-1 text-sm sm:text-base font-black shadow-lg ${
                isProceeding
                  ? 'animate-button-flash ring-4 ring-amber-400'
                  : 'animate-bounce-subtle'
              }`}
            >
              조리 순서 정하러 가기 ➔
            </PixelButton>
          )}
        </div>
      </div>
    </div>
  );
};
