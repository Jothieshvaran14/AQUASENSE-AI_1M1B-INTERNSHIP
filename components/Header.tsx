import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-400 to-blue-500 rounded-lg flex items-center justify-center shadow-sm">
            <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12c0 6-8 12-8 12s-8-6-8-12A8 8 0 0120 12z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18V6" />
            </svg>
          </div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-teal-600 to-blue-600">
            AquaSense AI
          </h1>
        </div>
        <div className="text-xs font-medium text-slate-500 hidden sm:block">
          UN SDG 6: Clean Water & Sanitation
        </div>
      </div>
    </header>
  );
};

export default Header;
