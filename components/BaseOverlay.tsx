
import React from 'react';

interface BaseOverlayProps {
  upgrades: { farm: number, forge: number, lab: number, tower: number };
  inventory: Record<string, number>;
  onUpgrade: (type: string) => void;
}

const BaseOverlay: React.FC<BaseOverlayProps> = ({ upgrades, inventory, onUpgrade }) => {
  const buildings = [
    { id: 'farm', name: 'Fazenda Mágica', icon: '🌽', desc: 'Produz Frutas Mágicas para evoluir seus pets.', level: upgrades.farm, cost: 20 },
    { id: 'forge', name: 'Forja Lunar', icon: '⚒️', desc: 'Melhora ferramentas para coletar recursos mais rápido.', level: upgrades.forge, cost: 35 },
    { id: 'lab', name: 'Laboratório Alquímico', icon: '🧪', desc: 'Mistura essências para criar poções de poder.', level: upgrades.lab, cost: 50 },
    { id: 'tower', name: 'Torre do Cristal', icon: '🗼', desc: 'Focaliza energia para desbloquear novas ilhas.', level: upgrades.tower, cost: 75 }
  ];

  return (
    <div className="p-6 h-full flex flex-col gap-6">
      <div className="text-center py-4">
        <h2 className="text-3xl font-display font-bold text-white">Minha Base</h2>
        <p className="text-slate-400 text-sm">Gerencie seu progresso elemental</p>
      </div>

      <div className="space-y-4 pb-20">
        {buildings.map(b => (
          <div key={b.id} className="bg-slate-900/60 border border-white/5 rounded-[2rem] p-6 flex items-center gap-6">
            <div className="w-20 h-20 bg-indigo-500/10 rounded-3xl flex items-center justify-center text-4xl shrink-0 border border-white/5">
              {b.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                 <h4 className="font-bold text-lg">{b.name}</h4>
                 <span className="text-[10px] font-bold bg-indigo-500/20 text-indigo-400 px-2 py-1 rounded-lg">LVL {b.level}</span>
              </div>
              <p className="text-slate-400 text-xs mb-4 leading-tight">{b.desc}</p>
              
              <div className="flex items-center gap-3">
                 <div className="flex items-center gap-1 bg-black/30 px-3 py-2 rounded-xl border border-white/5">
                    <span className="text-xs">🪨</span>
                    <span className="text-xs font-bold text-slate-300">{b.cost} / {inventory.stone || 0}</span>
                 </div>
                 <button 
                  onClick={() => onUpgrade(b.id)}
                  className="flex-1 py-3 bg-white text-slate-900 rounded-xl font-bold text-xs active:scale-95 transition-all"
                 >
                   Melhorar ⏫
                 </button>
              </div>
            </div>
          </div>
        ))}

        <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 rounded-[2.5rem] p-8 border border-white/10 text-center">
           <div className="text-6xl mb-4 floating">🏗️</div>
           <h3 className="text-xl font-bold text-white mb-2">Visualização da Base</h3>
           <p className="text-slate-400 text-xs leading-relaxed">
             Sua base está crescendo! Continue coletando recursos para ver sua cidade flutuante se tornar lendária.
           </p>
        </div>
      </div>
    </div>
  );
};

export default BaseOverlay;
