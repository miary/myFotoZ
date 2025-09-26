import React from 'react';
import { View } from '../types';
import Icon from './common/Icon';

interface FooterProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const Footer: React.FC<FooterProps> = ({ currentView, onNavigate }) => {
  const navItems = [
    { view: 'home', icon: 'home', label: 'Home' },
    { view: 'gallery', icon: 'photo_library', label: 'Gallery' },
    { view: 'help', icon: 'help', label: 'Help' },
  ];

  return (
    <footer className="flex-shrink-0 bg-white/70 backdrop-blur-sm rounded-t-xl shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.05)] sticky bottom-0 z-20">
      <nav className="flex justify-around p-1">
        {navItems.map((item) => (
          <button
            key={item.view}
            title={`Go to ${item.label}`}
            onClick={() => onNavigate(item.view as View)}
            className={`flex flex-col items-center gap-1 py-1 px-2 rounded-lg w-20 transition-colors ${
              currentView === item.view
                ? 'text-primary'
                : 'text-slate-500 hover:bg-secondary/10 hover:text-secondary'
            }`}
          >
            <Icon name={item.icon} />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </nav>
    </footer>
  );
};

export default Footer;