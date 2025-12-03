import React from 'react';
import { Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-border shadow-sm">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        
        {/* Left: Branding */}
        <div className="flex items-center gap-3">
          <button className="lg:hidden p-1 text-gray-600">
            <Menu size={24} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              G
            </div>
            <span className="font-bold text-gray-900 text-lg tracking-tight">
              Gold<span className="text-gold-500">Live</span>
            </span>
          </div>
        </div>

        {/* Right: Live Price Ticker */}
        <div className="flex flex-col items-end">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-sm font-bold text-gray-900">
              Live: <span className="text-gold-500">$2,317.50</span> / oz
            </span>
          </div>
          <span className="text-[10px] text-gray-400 hidden sm:block">
            Last updated: 2 min ago
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;