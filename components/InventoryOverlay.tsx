
import React from 'react';
import { RESOURCES, CREATURES } from '../constants';
import { Power } from '../types';

interface InventoryOverlayProps {
  inventory: Record<string, number>;
  activePet: string | null;
  powers: Power[];
  activePower: string | null;
  onPowerSelect: (id: string) => void;
}

const InventoryOverlay: React.FC<InventoryOverlayProps> = ({ 
  inventory, activePet, powers, activePower, onPowerSelect 
}) => {
  const currentPet = CREATURES.find(c => c.id === activePet);

  return (
    <div className="p-6 h-full flex flex-col gap-8 pb-24">
      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold px-2">🎒 Itens Coletados</h2>
        <div className="grid grid-cols-3 gap-3">
          {RESOURCES.map(res => (
            <div key={res.id} className="bg-slate-900/60 border border-white/5 p-4 rounded-3xl flex flex-col items-center">
              <span className="text-3xl mb-1">{res.icon}</span>
              <span className="text-[9px] font-bold text-slate-500 uppercase">{res.name}</span>
              <span className="text-xl font-display text-white">{inventory[res.id] || 0}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold px-2">✨ Poderes Desbloqueados</h2>
        <div className="grid grid-cols-1 gap-3">
          {powers.map(power => (
            <button
              key={power.id}
              onClick={() => onPowerSelect(power.id)}
              className={`w-full p-4 rounded-3xl border-2 transition-all flex items-center gap-4 tap-feedback ${
                activePower === power.id 
                  ? 'bg-indigo-500/20 border-indigo-500' 
                  : 'bg-slate-900/60 border-white/5'
              }`}
            >
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-2xl">
                {power.icon}
              </div>
              <div className="text-left flex-1">
                <h4 className="font-bold text-sm text-white">{power.name}</h4>
                <p className="text-[10px] text-slate-400">{power.description}</p>
              </div>
              {activePower === power.id && (
                <div className="w-6 h-6 bg-indigo-500 rounded-full flex items-center justify-center">
                  <span className="text-[10px]">✔️</span>
                </div>
              )}
            </button>
          ))}
          {powers.length === 0 && <p className="text-center text-slate-500 italic py-4">Explore para ganhar poderes!</p>}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-display font-bold px-2">🐾 Meu Mascote</h2>
        <div className="bg-gradient-to-tr from-slate-900 to-indigo-950 border border-white/10 rounded-[2.5rem] p-8 flex flex-col items-center shadow-xl">
          {currentPet ? (
            <>
              <div className="text-7xl mb-6 floating">{currentPet.image}</div>
              <h3 className="text-2xl font-bold text-white mb-1">{currentPet.name}</h3>
              <p className="text-xs text-indigo-400 font-bold uppercase mb-4 tracking-widest">{currentPet.type}</p>
              
              <div className="w-full space-y-4 bg-black/20 p-4 rounded-3xl border border-white/5">
                 <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
                    <span>Nível de Amizade</span>
                    <span>75%</span>
                 </div>
                 <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full bg-gradient-to-r from-emerald-400 to-green-500 transition-all w-[75%]" />
                 </div>
                 <p className="text-[10px] text-indigo-300 text-center italic">
                   "Habilidade Ativa: {currentPet.ability}"
                 </p>
              </div>
              
              <button className="mt-6 w-full py-4 bg-white text-slate-900 rounded-2xl font-bold transition-all shadow-lg active:scale-95">
                Brincar & Alimentar ⚽
              </button>
            </>
          ) : (
            <div className="py-8 text-center">
               <span className="text-5xl opacity-20 block mb-4">🥚</span>
               <p className="text-slate-500 italic text-sm">Nenhum pet ativo. Choque um ovo!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InventoryOverlay;
