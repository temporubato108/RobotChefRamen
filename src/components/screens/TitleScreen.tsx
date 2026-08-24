import React, { useState, useEffect } from 'react';
import { PixelRobotChef } from '../pixel/PixelRobotChef';
import { PixelButton } from '../pixel/PixelButton';
import { soundManager } from '../../utils/soundEffects';
import { bgmManager } from '../../utils/bgmManager';

interface TitleScreenProps {
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
  const [isStarting, setIsStarting] = useState(false);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    bgmManager.play('title');
  }, []);

  const handleStartClick = () => {
    if (isStarting) return;
    setIsStarting(true);
    soundManager.play('start');

    // 1. Button flashes for 350ms, then the screen slowly fades to black
    const fadeTimer = setTimeout(() => {
      setIsFadingOut(true);
    }, 350);

    // 2. Transition to Situation Screen after slow blackout transition (1050ms total)
    const navTimer = setTimeout(() => {
      onStart();
    }, 1050);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(navTimer);
    };
  };

  return (
    <div className="relative flex-1 w-full min-h-[calc(100vh-100px)] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      {/* 1. Retro Pixel Art Kitchen Background */}
      <img
        src="/background.png"
        alt="Pixel Kitchen Background"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        style={{
          imageRendering: 'pixelated',
        }}
        draggable={false}
      />

      {/* 2. Central Unified Card Container (80% Semi-Transparent) */}
      <div className="relative z-10 w-full max-w-xl bg-white/80 border-4 border-slate-900 rounded-3xl p-5 sm:p-8 shadow-2xl flex flex-col items-center text-center select-none backdrop-blur-xs">
        {/* Badge */}
        <div className="mb-2 px-3.5 py-1 bg-amber-400 border-2 border-slate-950 rounded-full text-xs font-black text-slate-950 shadow-sm">
          🎮 알고리즘 교육용 픽셀 게임
        </div>

        {/* Big Game Title (No line break - Single unbroken line) */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 leading-tight tracking-tight drop-shadow-sm mb-1 whitespace-nowrap">
          <span className="text-blue-600">로봇 셰프</span>의{' '}
          <span className="text-amber-500">라면 레시피</span> 🍜
        </h1>

        {/* Subtitle */}
        <h2 className="text-xs sm:text-sm font-extrabold text-indigo-700 mb-3 bg-indigo-50/90 px-3.5 py-1 rounded-lg border-2 border-indigo-200 shadow-xs">
          올바른 조리 순서를 전달하라!
        </h2>

        {/* Speech Bubble from Chef */}
        <div className="relative mb-2 px-4 py-1.5 bg-white border-2 border-slate-950 rounded-xl text-xs sm:text-sm font-black text-slate-900 shadow-md">
          <span>&ldquo;삐리릭! 맛있는 라면 조리 순서를 알려줘!&rdquo;</span>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-6 border-l-transparent border-r-6 border-r-transparent border-t-6 border-t-slate-950" />
        </div>

        {/* Robot Chef Character */}
        <div className="my-2">
          <PixelRobotChef
            mood="happy"
            size={180}
            holdingItem="ramen"
            animate={true}
          />
        </div>

        {/* Start Action Button with Subtle Yellow Gradient and Click Flash Effect */}
        <div className="w-full max-w-xs mt-3">
          <PixelButton
            variant="warning"
            size="lg"
            onClick={handleStartClick}
            disabled={isStarting}
            className={`w-full text-base sm:text-xl font-black py-3.5 shadow-lg ${
              isStarting ? 'animate-button-flash ring-4 ring-amber-400' : ''
            }`}
          >
            ▶ [ 시작하기 ]
          </PixelButton>
        </div>

        {/* Educational Subtext */}
        <p className="mt-3.5 text-[11px] sm:text-xs text-slate-700 font-bold">
          순서대로 정확하게 명령하여 라면을 완성해보세요!
        </p>
      </div>

      {/* 3. Fullscreen Fade-to-Black Cinematic Overlay */}
      <div
        className={`fixed inset-0 bg-slate-950 pointer-events-none z-50 transition-opacity duration-700 ease-in-out ${
          isFadingOut ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
