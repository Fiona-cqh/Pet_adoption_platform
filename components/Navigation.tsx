
import React from 'react';
import { ViewType } from '../types';

interface NavigationProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentView, onNavigate }) => {
  const tabs = [
    { id: ViewType.HOME, icon: 'home', label: '首页' },
    { id: ViewType.FAVORITES, icon: 'favorite', label: '收藏' },
    { id: ViewType.MESSAGES, icon: 'chat_bubble', label: '消息', badge: 1 },
    { id: ViewType.PROFILE, icon: 'person', label: '我的' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] bg-white/95 dark:bg-background-dark/95 backdrop-blur-md border-t border-gray-100 dark:border-gray-800 px-6 pt-3 pb-8 flex justify-between items-center z-50">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => onNavigate(tab.id)}
          className={`flex flex-col items-center gap-1 transition-colors ${
            currentView === tab.id ? 'text-primary' : 'text-gray-400'
          }`}
        >
          <div className="relative">
            <span className={`material-symbols-outlined text-2xl ${currentView === tab.id ? 'filled-icon' : ''}`}>
              {tab.icon}
            </span>
            {tab.badge && (
              <div className="absolute -top-1.5 -right-1.5 bg-primary text-white text-[8px] font-bold size-4 rounded-full flex items-center justify-center border-2 border-white">
                {tab.badge}
              </div>
            )}
          </div>
          <span className="text-[10px] font-bold">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
};

export default Navigation;
