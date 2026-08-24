import React from 'react';
import { ScreenType } from '../../types/cooking';
import { SoundToggle } from './SoundToggle';

interface HeaderProps {
  currentScreen: ScreenType;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentScreen, onNavigateHome }) => {
  return (
    <header className="w-full bg-slate-900 border-b-4 border-slate-950 text-white px-4 py-2.5 flex items-center justify-between shadow-md">
      {/* Brand / Logo */}
      <button
        onClick={onNavigateHome}
        className="flex items-center gap-2.5 text-left group transition-transform active:scale-95"
      >
        <span className="text-2xl group-hover:rotate-12 transition-transform">🍜</span>
        <div>
          <h1 className="text-sm sm:text-base font-extrabold text-amber-400 tracking-wide">
            로봇 셰프의 라면 레시피
          </h1>
          <p className="text-[10px] text-amber-200/90 font-bold hidden sm:block">
            올바른 조리 순서를 전달하라!
          </p>
        </div>
      </button>

      {/* Screen Steps Indicator (Only for situation, select, execute, result) */}
      {currentScreen !== 'title' && (
        <div className="hidden md:flex items-center gap-1.5 text-xs font-bold bg-slate-800 px-3 py-1 rounded border border-slate-700">
          <span className={currentScreen === 'situation' ? 'text-amber-400 font-extrabold' : 'text-slate-500'}>
            1. 상황
          </span>
          <span className="text-slate-600">➔</span>
          <span className={currentScreen === 'select' ? 'text-amber-400 font-extrabold' : 'text-slate-500'}>
            2. 순서 선택
          </span>
          <span className="text-slate-600">➔</span>
          <span className={currentScreen === 'execute' ? 'text-amber-400 font-extrabold' : 'text-slate-500'}>
            3. 조리 실행
          </span>
          <span className="text-slate-600">➔</span>
          <span className={currentScreen === 'result' ? 'text-amber-400 font-extrabold' : 'text-slate-500'}>
            4. 결과
          </span>
        </div>
      )}

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        <SoundToggle />
        {currentScreen !== 'title' && (
          <button
            onClick={onNavigateHome}
            title="처음으로 돌아가기"
            className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 border-2 border-slate-950 rounded text-xs font-bold text-white shadow transition-transform active:scale-95"
          >
            🏠 <span className="hidden sm:inline">처음으로</span>
          </button>
        )}
      </div>
    </header>
  );
};
