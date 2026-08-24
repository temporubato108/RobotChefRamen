import React, { useState, useEffect } from 'react';
import { CardType, ScreenType, SimulationResult } from './types/cooking';
import { simulateCooking } from './engine/cookingSimulator';
import { bgmManager } from './utils/bgmManager';
import { initGlobalBotGuard, checkAutomatedBot } from './utils/botGuard';
import { Header } from './components/common/Header';
import { TitleScreen } from './components/screens/TitleScreen';
import { SituationScreen } from './components/screens/SituationScreen';
import { OrderSelectScreen } from './components/screens/OrderSelectScreen';
import { CookingExecuteScreen } from './components/screens/CookingExecuteScreen';
import { ResultScreen } from './components/screens/ResultScreen';

export const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<ScreenType>('title');
  const [currentSequence, setCurrentSequence] = useState<CardType[]>([]);
  const [lastResult, setLastResult] = useState<SimulationResult | null>(null);
  const [isBotDetected, setIsBotDetected] = useState<boolean>(false);

  // 1. Bot & Macro Guard Initialization
  useEffect(() => {
    // Check if running inside automated headless bot/scraper
    const botCheck = checkAutomatedBot();
    if (botCheck.isBot) {
      console.warn(`[BotGuard] Automated bot blocked: ${botCheck.reason}`);
      setIsBotDetected(true);
    }

    // Intercept synthetic/macro click events globally
    const cleanup = initGlobalBotGuard();
    return cleanup;
  }, []);

  // Background Music (BGM) management across all screens
  useEffect(() => {
    if (currentScreen === 'title' || currentScreen === 'situation') {
      // 1. 타이틀 & 스토리(상황) 화면 (1~3단계): src/title.mp3 인트로 테마 유지
      bgmManager.play('title');
    } else if (currentScreen === 'select') {
      // 2. 순서선택화면: src/main.mp3 본 게임 조리 테마 시작
      bgmManager.play('main');
    } else if (currentScreen === 'execute') {
      // 3. 조리실행화면: 성공 레시피는 main.mp3 유지, 실패 레시피는 BGM 정지
      const sim = simulateCooking(currentSequence);
      if (sim.isSuccess) {
        bgmManager.play('main');
      } else {
        bgmManager.stop();
      }
    } else if (currentScreen === 'result') {
      // 4. 결과화면: 조리 성공 시 src/success.mp3, 실패 시 BGM 정지 유지
      if (lastResult?.isSuccess) {
        bgmManager.play('success');
      } else {
        bgmManager.stop();
      }
    }
  }, [currentScreen, currentSequence, lastResult]);

  // Navigation handlers
  const handleStartFromTitle = () => {
    setCurrentScreen('situation');
  };

  const handleProceedToSelect = () => {
    setCurrentScreen('select');
  };

  const handleStartCooking = (sequence: CardType[]) => {
    setCurrentSequence(sequence);
    setCurrentScreen('execute');
  };

  const handleCookingFinish = (result: SimulationResult) => {
    setLastResult(result);
    setCurrentScreen('result');
  };

  const handleRetry = () => {
    setCurrentScreen('select');
    setCurrentSequence([]);
    setLastResult(null);
  };

  const handleGoHome = () => {
    setCurrentScreen('title');
    setCurrentSequence([]);
    setLastResult(null);
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] flex flex-col font-galmuri text-slate-800 antialiased selection:bg-amber-300 selection:text-slate-950">
      {/* Top Retro Header */}
      <Header
        currentScreen={currentScreen}
        onNavigateHome={handleGoHome}
      />

      {/* Main Screen Container */}
      <main className={`flex-1 flex flex-col items-center justify-center w-full ${currentScreen === 'title' ? 'p-0' : 'p-2 sm:p-4'}`}>
        {isBotDetected ? (
          <div className="max-w-md bg-white border-4 border-slate-900 rounded-3xl p-6 shadow-2xl text-center flex flex-col items-center">
            <span className="text-4xl mb-3">🤖🛡️</span>
            <h2 className="text-lg font-black text-slate-900 mb-2">자동화 봇 감지 안내</h2>
            <p className="text-xs sm:text-sm text-slate-600 font-bold leading-relaxed mb-4">
              자동화 프로그램 또는 스크래핑 봇 환경에서는 실행할 수 없습니다.<br />
              정상적인 일반 웹 브라우저로 접속해 주세요.
            </p>
          </div>
        ) : (
          <>
            {currentScreen === 'title' && (
              <TitleScreen onStart={handleStartFromTitle} />
            )}

            {currentScreen === 'situation' && (
              <SituationScreen onProceed={handleProceedToSelect} />
            )}

            {currentScreen === 'select' && (
              <OrderSelectScreen
                initialSequence={currentSequence}
                onStartCooking={handleStartCooking}
              />
            )}

            {currentScreen === 'execute' && (
              <CookingExecuteScreen
                recipeSequence={currentSequence}
                onFinish={handleCookingFinish}
              />
            )}

            {currentScreen === 'result' && lastResult && (
              <ResultScreen
                result={lastResult}
                onRetry={handleRetry}
                onGoHome={handleGoHome}
              />
            )}
          </>
        )}
      </main>

      {/* Bottom Educational Banner */}
      <footer className="w-full bg-slate-900 border-t-2 border-slate-950 py-2 text-center text-[11px] text-slate-400 font-medium">
        <span>로봇 셰프의 라면 레시피</span> • <span>초등 소프트웨어 & 컴퓨팅 사고 교육용 웹앱</span>
      </footer>
    </div>
  );
};

export default App;
