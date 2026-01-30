
import React, { useState } from 'react';
import { GameState, BiomeType } from '../types';
import { BIOMES, RESOURCES, CREATURES, BOSSES } from '../constants';

interface WorldViewProps {
  state: GameState;
  onAction: (type: any, payload: any) => void;
  lore: string;
  isLoreLoading: boolean;
  changeBiome: (biome: BiomeType) => void;
}

const WorldView: React.FC<WorldViewProps> = ({ state, onAction, lore, isLoreLoading, changeBiome }) => {
  const currentBiome = BIOMES[state.activeBiome];
  const biomeCreatures = CREATURES.filter(c => c.biome === state.activeBiome);
  const currentBoss = BOSSES.find(b => b.biome === state.activeBiome);
  const [activeRes, setActiveRes] = useState<string | null>(null);

  const handleGather = (resId: string) => {
    setActiveRes(resId);
    onAction('gather', { resourceId: resId });
    setTimeout(() => setActiveRes(null), 300);
  };

  return (
    <div className="flex flex-col gap-6 p-4">
      {/* Biome Display */}
      <div className={`relative h-56 rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white/10 flex flex-col justify-end p-6`}>
        <img 
          src={currentBiome.bgImage} 
          alt={currentBiome.name}
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${currentBiome.gradient} opacity-50`} />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-1">
             <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase text-white">
               Nível da Ilha
             </span>
          </div>
          <h1 className="text-3xl font-display font-bold text-white drop-shadow-md">{currentBiome.name}</h1>
          <p className="text-white/90 text-sm font-medium italic">{currentBiome.description}</p>
        </div>
      </div>

      {/* Lore & Boss */}
      <div className="grid grid-cols-1 gap-4">
        <div className="bg-white/5 border border-white/10 rounded-3xl p-4 flex gap-4 items-center backdrop-blur-sm">
           <div className="w-14 h-14 bg-indigo-500 rounded-2xl flex items-center justify-center text-3xl shrink-0 floating">🧙‍♂️</div>
           <div className="flex-1">
             <p className="text-xs font-bold text-indigo-400 uppercase mb-1">Guia Elemental</p>
             <p className="text-sm text-slate-200 leading-tight italic">"{isLoreLoading ? 'Sintonizando energias...' : lore}"</p>
           </div>
        </div>

        {currentBoss && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-3xl p-4 flex gap-4 items-center">
             <div className="w-14 h-14 bg-red-600 rounded-2xl flex items-center justify-center text-3xl shrink-0 animate-pulse">
               {currentBoss.image}
             </div>
             <div className="flex-1">
               <p className="text-xs font-bold text-red-400 uppercase">Guardião da Ilha</p>
               <h4 className="font-bold text-white">{currentBoss.name}</h4>
               <button className="mt-2 py-1 px-4 bg-red-600 rounded-full text-[10px] font-bold uppercase tracking-widest active:scale-95 transition-all">
                 Desafiar ⚔️
               </button>
             </div>
          </div>
        )}
      </div>

      {/* Resource Grid */}
      <div className="space-y-4">
        <h3 className="text-xl font-display font-bold px-2 flex items-center justify-between">
          <span>⛏️ Coleta Rápida</span>
          <span className="text-xs text-slate-500 font-sans">Toque nos recursos</span>
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {RESOURCES.map(res => (
            <button
              key={res.id}
              onClick={() => handleGather(res.id)}
              className={`relative h-32 bg-slate-900/40 border-2 rounded-[2rem] transition-all tap-feedback flex flex-col items-center justify-center ${
                activeRes === res.id ? 'border-yellow-400 scale-95' : 'border-white/5'
              }`}
            >
              <span className="text-5xl mb-2">{res.icon}</span>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{res.name}</span>
              <div className="absolute top-3 right-4 bg-white/5 px-2 py-1 rounded-full text-[10px] font-bold text-indigo-400">
                {state.inventory[res.id] || 0}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Island Switcher */}
      <div className="space-y-3">
        <h3 className="text-xl font-display font-bold px-2">🚀 Viajar para Outras Ilhas</h3>
        <div className="flex gap-3 overflow-x-auto no-scrollbar px-1 pb-4">
          {(Object.keys(BIOMES) as BiomeType[]).map(key => {
            const isUnlocked = state.unlockedBiomes.includes(key);
            const req = BIOMES[key].requiredFragments;
            
            return (
              <button
                key={key}
                onClick={() => changeBiome(key)}
                className={`flex-shrink-0 w-40 h-24 rounded-3xl p-4 flex flex-col justify-between transition-all tap-feedback border-2 ${
                  state.activeBiome === key 
                    ? `bg-gradient-to-br ${BIOMES[key].gradient} border-white/40 shadow-xl` 
                    : isUnlocked 
                      ? 'bg-slate-800 border-white/10' 
                      : 'bg-slate-900 grayscale border-dashed border-white/5'
                }`}
              >
                <span className={`font-bold text-xs ${state.activeBiome === key ? 'text-white' : 'text-slate-400'}`}>
                   {BIOMES[key].name}
                </span>
                {!isUnlocked && (
                  <div className="flex items-center gap-1 text-[10px] font-bold text-amber-500">
                    <span>✨ {req}</span>
                  </div>
                )}
                {isUnlocked && state.activeBiome !== key && <span className="text-[10px] text-indigo-400">Viajar ➔</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Creatures */}
      <div className="space-y-4 pb-12">
        <h3 className="text-xl font-display font-bold px-2">🐾 Criaturas Locais</h3>
        <div className="flex gap-4 overflow-x-auto no-scrollbar px-1">
          {biomeCreatures.map(creature => (
            <div 
              key={creature.id}
              className="flex-shrink-0 w-72 bg-slate-900/60 border border-white/10 rounded-[2.5rem] p-6 text-center"
            >
              <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center text-6xl mx-auto mb-4 floating">
                {creature.image}
              </div>
              <h4 className="text-xl font-bold text-white mb-1">{creature.name}</h4>
              <p className="text-[10px] font-bold text-indigo-400 uppercase mb-3">{creature.type}</p>
              <div className="bg-indigo-500/10 p-3 rounded-2xl mb-4">
                 <p className="text-[10px] text-indigo-200">Habilidade: <span className="font-bold">{creature.ability}</span></p>
              </div>
              <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl font-bold text-white shadow-lg active:scale-95 transition-all">
                Oferecer Petisco 🍬
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WorldView;
