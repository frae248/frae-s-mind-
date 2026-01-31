
import React from 'react';
import { View } from '../types';

interface BottomNavProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { view: View.CHAT, label: 'Chat', icon: '💬' },
    { view: View.SCREENSHOT, label: 'Lens', icon: '📸' },
    { view: View.RIZZ, label: 'Daily', icon: '✨' },
    { view: View.COMMUNITY, label: 'Feed', icon: '🌎' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-zinc-950/90 backdrop-blur-xl border-t border-zinc-900 flex justify-around py-3 pb-8 px-4">
      {navItems.map((item) => (
        <button
          key={item.view}
          onClick={() => onViewChange(item.view)}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeView === item.view ? 'text-zinc-100 scale-110' : 'text-zinc-500'
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-[10px] font-medium uppercase tracking-widest">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
