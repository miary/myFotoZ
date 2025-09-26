import React from 'react';
import Icon from './common/Icon';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="flex-shrink-0 bg-background-light/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="w-10"></div>
          <div className="flex items-center gap-2">
            <Icon name="auto_awesome" className="text-primary text-3xl" />
            <h1 className="text-xl font-bold text-slate-900">PhotoSpark</h1>
          </div>
          <div className="w-10 flex justify-end">
            <button
                title="Logout"
                onClick={onLogout}
                className="p-2 rounded-full text-slate-500 hover:bg-slate-200/50 hover:text-slate-700 transition-colors"
            >
                <Icon name="logout" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;