import React from 'react';
import { soundManager } from '../../utils/soundEffects';

interface PixelButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'warning' | 'success';
  size?: 'sm' | 'md' | 'lg';
  sound?: string;
  children: React.ReactNode;
}

export const PixelButton: React.FC<PixelButtonProps> = ({
  variant = 'primary',
  size = 'md',
  sound = 'click',
  disabled = false,
  className = '',
  onClick,
  children,
  ...props
}) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!disabled) {
      soundManager.play(sound);
      if (onClick) {
        onClick(e);
      }
    }
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-500 hover:bg-blue-400 text-white border-blue-900 shadow-[0_4px_0_0_#1e3a8a] active:shadow-none active:translate-y-1';
      case 'success':
        return 'bg-emerald-500 hover:bg-emerald-400 text-white border-emerald-900 shadow-[0_4px_0_0_#064e3b] active:shadow-none active:translate-y-1';
      case 'danger':
        return 'bg-rose-500 hover:bg-rose-400 text-white border-rose-900 shadow-[0_4px_0_0_#881337] active:shadow-none active:translate-y-1';
      case 'warning':
        return 'bg-gradient-to-b from-yellow-300 via-amber-400 to-amber-500 hover:from-yellow-200 hover:via-amber-300 hover:to-amber-400 text-slate-950 border-amber-800 shadow-[0_4px_0_0_#78350f] active:shadow-none active:translate-y-1';
      case 'secondary':
      default:
        return 'bg-slate-200 hover:bg-white text-slate-900 border-slate-700 shadow-[0_4px_0_0_#334155] active:shadow-none active:translate-y-1';
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1.5 text-xs font-bold';
      case 'lg':
        return 'px-6 py-3.5 text-base font-extrabold tracking-wider';
      case 'md':
      default:
        return 'px-4 py-2.5 text-sm font-bold';
    }
  };

  return (
    <button
      disabled={disabled}
      onClick={handleClick}
      className={`
        relative inline-flex items-center justify-center gap-2
        border-2 rounded-md transition-all duration-75 select-none
        disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none disabled:translate-y-0
        ${getVariantStyles()}
        ${getSizeStyles()}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};
