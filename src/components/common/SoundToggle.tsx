import React, { useState } from 'react';
import { soundManager } from '../../utils/soundEffects';

export const SoundToggle: React.FC = () => {
  const [isMuted, setIsMuted] = useState(soundManager.getMuted());

  const handleToggle = () => {
    const next = soundManager.toggleMute();
    setIsMuted(next);
  };

  return (
    <button
      onClick={handleToggle}
      title={isMuted ? '소리 켜기' : '소리 끄기'}
      className="px-2.5 py-1.5 bg-slate-800 hover:bg-slate-700 active:bg-slate-900 border-2 border-slate-950 rounded text-xs font-bold text-white flex items-center gap-1.5 shadow transition-transform active:scale-95 select-none"
    >
      <span>{isMuted ? '🔇' : '🔊'}</span>
      <span className="hidden sm:inline">{isMuted ? '소리 꺼짐' : '소리 켜짐'}</span>
    </button>
  );
};
