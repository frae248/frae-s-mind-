
import React from 'react';
import { View } from '../types';

interface HeaderProps {
  onViewChange: (view: View) => void;
  onSignOut: () => void;
}

const Header: React.FC<HeaderProps> = ({ onViewChange, onSignOut }) => {
  return (
    <header className="sticky top-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900 py-4 px-6 flex items-center justify-between">
      <h1 
        className="text-2xl font-serif font-bold italic cursor-pointer tracking-tight"
        onClick={() => onViewChange(View.CHAT)}
      >
        Frae’s Mind
      </h1>
      <button 
        onClick={onSignOut}
        className="w-8 h-8 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center active:scale-90 transition-all"
      >
        <span className="text-[10px] font-bold text-zinc-500">OUT</span>
      </button>
    </header>
  );
};

export default Header;
