import React from 'react';

interface PixelBadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info';
  className?: string;
}

export const PixelBadge: React.FC<PixelBadgeProps> = ({
  children,
  variant = 'primary',
  className = '',
}) => {
  const getStyles = () => {
    switch (variant) {
      case 'success':
        return 'bg-emerald-500 text-white border-emerald-800';
      case 'danger':
        return 'bg-rose-500 text-white border-rose-800';
      case 'warning':
        return 'bg-amber-400 text-slate-900 border-amber-800';
      case 'info':
        return 'bg-cyan-500 text-white border-cyan-800';
      case 'primary':
      default:
        return 'bg-indigo-600 text-white border-indigo-900';
    }
  };

  return (
    <span
      className={`
        inline-flex items-center justify-center px-2.5 py-1
        text-xs font-black rounded-md border-2 shadow-xs select-none
        ${getStyles()}
        ${className}
      `}
    >
      {children}
    </span>
  );
};
