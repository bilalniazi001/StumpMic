import React, { memo } from 'react';

const ShimmerButton = ({ children, onClick, className = '', type = 'button', disabled = false }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`relative overflow-hidden bg-primary text-white font-bold py-3 px-8 rounded-xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-900/20 disabled:opacity-70 ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <div className="absolute inset-0 animate-shimmer pointer-events-none"></div>
    </button>
  );
};

export default memo(ShimmerButton);
