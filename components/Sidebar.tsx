
import React from 'react';
import { BiomeType } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
  activeBiome: BiomeType;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, activeBiome }) => {
  const tabs = [
    { id: 'world', label: 'Explorar', icon: '🌍' },
    { id: 'inventory', label: 'Mochila', icon: '🎒' },
    { id: 'base', label: 'Minha Base', icon: '🏠' },
    { id: 'missions', label: 'Missões', icon: '📜' }
  ];

  return (
    <aside className="w-24 md:w-64 h-full bg-slate-900 border-r border-white/5 flex flex-col items-center py-8 z-50">
      <div className="mb-12 flex flex-col items-center">
        <div className="w-16 h-16 bg-gradient-to-tr from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center text-3xl shadow-xl floating border-2 border-white/10 mb-2">
          🗺️
        </div>
        <h1 className="hidden md:block text-xs font-bold text-blue-400 tracking-[0.2em] text-center px-4">
          ILHAS DO PODER
        </h1>
      </div>

      <nav className="flex-1 w-full px-4 space-y-4">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full group flex flex-col md:flex-row items-center gap-3 p-3 rounded-xl transition-all duration-300 ${
              activeTab === tab.id 
                ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 border border-indigo-500/30 shadow-lg shadow-indigo-500/10' 
                : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
            }`}
          >
            <span className="text-2xl">{tab.icon}</span>
            <span className="hidden md:block font-bold text-sm">{tab.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto px-4 w-full">
        <div className="bg-slate-800/50 rounded-2xl p-4 border border-white/5">
          <p className="text-[10px] text-slate-500 font-bold mb-2 text-center uppercase">Ilha Atual</p>
          <div className="flex items-center justify-center gap-2">
            <span className="text-sm font-bold text-indigo-300">{activeBiome}</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
