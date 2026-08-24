/**
 * Bot & Macro Guard Utility
 * 
 * 1. Headless / Automated WebDriver Bot Detection
 * 2. Synthetic Event (isTrusted) & Macro Rapid Click Filter
 */

export interface BotDetectionResult {
  isBot: boolean;
  reason?: string;
}

/**
 * Checks if the current browser environment is an automated headless scraping bot.
 */
export function checkAutomatedBot(): BotDetectionResult {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') {
    return { isBot: false };
  }

  // 1. Selenium / Puppeteer / Playwright WebDriver flag
  if (navigator.webdriver) {
    return { isBot: true, reason: 'webdriver_active' };
  }

  // 2. Headless Chrome User-Agent signature
  const ua = navigator.userAgent || '';
  if (/HeadlessChrome|PhantomJS|Nightmare|Selenium|Playwright/i.test(ua)) {
    return { isBot: true, reason: 'headless_user_agent' };
  }

  // 3. Automation library global artifacts
  const win = window as any;
  if (
    win._phantom ||
    win.__nightmare ||
    win.callPhantom ||
    win._selenium ||
    win.domAutomation ||
    win.domAutomationController
  ) {
    return { isBot: true, reason: 'automation_globals' };
  }

  // 4. Missing standard browser languages array in automated bots
  if (!navigator.languages || navigator.languages.length === 0) {
    // Only flag if combined with missing plugins or specific indicators
    if (navigator.plugins && navigator.plugins.length === 0 && !('ontouchstart' in window)) {
      return { isBot: true, reason: 'missing_browser_profiles' };
    }
  }

  return { isBot: false };
}

/**
 * Click Macro & Synthetic Event Filter
 * Rejects fake simulated clicks from scripts and enforces human-speed interaction.
 */
let lastInteractionTime = 0;

export function isLegitimateUserClick(e?: React.MouseEvent | MouseEvent | TouchEvent): boolean {
  if (!e) return true;

  // 1. Filter synthetic JavaScript dispatched events
  if ('isTrusted' in e && (e as MouseEvent).isTrusted === false) {
    console.warn('[BotGuard] Blocked synthetic macro click event (isTrusted=false)');
    return false;
  }

  // 2. High-speed macro throttle (clicks faster than human capability < 40ms)
  const now = Date.now();
  if (lastInteractionTime > 0 && now - lastInteractionTime < 40) {
    console.warn('[BotGuard] Blocked superhuman click burst macro (<40ms)');
    return false;
  }

  lastInteractionTime = now;
  return true;
}

/**
 * Global Anti-Macro Event Interceptor setup
 */
export function initGlobalBotGuard(): () => void {
  if (typeof window === 'undefined') return () => {};

  const handleGlobalClick = (e: MouseEvent) => {
    // Prevent synthetic script events from triggering actions
    if (e.isTrusted === false) {
      e.stopPropagation();
      e.preventDefault();
      console.warn('[BotGuard] Intercepted and blocked untrusted synthetic click');
    }
  };

  window.addEventListener('click', handleGlobalClick, { capture: true });

  return () => {
    window.removeEventListener('click', handleGlobalClick, { capture: true });
  };
}
