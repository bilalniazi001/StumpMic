import React, { memo } from 'react';

const CustomCard = ({ children, title, subtitle, icon, className = '', footer }) => {
  return (
    <div className={`bg-white rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-900/5 transition-all overflow-hidden flex flex-col ${className}`}>
      {(title || icon) && (
        <div className="p-6 border-b border-gray-50 bg-gray-50/30 flex items-center justify-between">
          <div>
            {title && <h3 className="font-black text-primary text-lg">{title}</h3>}
            {subtitle && <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">{subtitle}</p>}
          </div>
          {icon && <div className="text-secondary">{icon}</div>}
        </div>
      )}
      <div className="p-6 flex-grow">
        {children}
      </div>
      {footer && (
        <div className="p-4 bg-gray-50 text-center text-xs border-t border-gray-100 italic text-gray-400">
          {footer}
        </div>
      )}
    </div>
  );
};

export default memo(CustomCard);
