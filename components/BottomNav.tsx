
import React from 'react';

interface BottomNavProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'world', label: 'Explorar', icon: '🌍' },
    { id: 'inventory', label: 'Mochila', icon: '🎒' },
    { id: 'base', label: 'Base', icon: '🏠' },
    { id: 'missions', label: 'Missões', icon: '📜' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-20 bg-slate-900/95 backdrop-blur-xl border-t border-white/10 flex items-center justify-around px-2 z-[100] pb-[env(safe-area-inset-bottom)]">
      {tabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveTab(tab.id)}
          className={`flex flex-col items-center justify-center w-1/4 h-full transition-all tap-feedback ${
            activeTab === tab.id 
              ? 'text-indigo-400 scale-110' 
              : 'text-slate-500'
          }`}
        >
          <span className="text-2xl mb-1">{tab.icon}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">
            {tab.label}
          </span>
          {activeTab === tab.id && (
            <div className="w-1 h-1 bg-indigo-400 rounded-full mt-1 animate-pulse" />
          )}
        </button>
      ))}
    </nav>
  );
};

export default BottomNav;
