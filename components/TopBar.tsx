
import React from 'react';
import { GameState } from '../types';

interface TopBarProps {
  state: GameState;
}

const TopBar: React.FC<TopBarProps> = ({ state }) => {
  const xpPercentage = (state.xp / (state.level * 100)) * 100;

  return (
    <div className="h-24 w-full bg-slate-900/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-4 z-50 pt-[env(safe-area-inset-top)]">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-2xl shadow-lg border border-white/20">
          👦
        </div>
        <div className="flex flex-col">
          <span className="text-lg font-display text-indigo-400 leading-none">Nível {state.level}</span>
          <div className="w-24 h-2 bg-slate-800 rounded-full mt-1 overflow-hidden border border-white/5">
            <div 
              className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
              style={{ width: `${xpPercentage}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-amber-500/20 px-3 py-2 rounded-xl border border-amber-500/30">
          <span className="text-sm">✨</span>
          <span className="font-bold text-amber-400 text-sm">{state.fragments}</span>
        </div>
        
        <div className="flex items-center gap-1 bg-blue-500/20 px-3 py-2 rounded-xl border border-blue-500/30">
          <span className="text-sm">💎</span>
          <span className="font-bold text-blue-400 text-sm">{state.inventory.crystal || 0}</span>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
