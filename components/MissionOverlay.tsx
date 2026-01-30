
import React from 'react';
import { Mission } from '../types';

interface MissionOverlayProps {
  missions: Mission[];
  onComplete: (id: string) => void;
}

const MissionOverlay: React.FC<MissionOverlayProps> = ({ missions, onComplete }) => {
  return (
    <div className="p-8 h-full max-w-4xl mx-auto">
      <h2 className="text-3xl font-display font-bold text-white mb-8 flex items-center gap-3">
        📜 Mural de Missões
      </h2>

      <div className="space-y-6">
        {missions.map(mission => (
          <div 
            key={mission.id} 
            className={`relative overflow-hidden bg-slate-800/40 border p-8 rounded-3xl transition-all ${
              mission.isCompleted ? 'border-green-500/30 bg-green-500/5' : 'border-white/5'
            }`}
          >
            {mission.isCompleted && (
              <div className="absolute -top-1 -right-1 bg-green-500 text-white font-bold px-4 py-1 rounded-bl-2xl shadow-lg z-10 text-xs">
                COMPLETADA
              </div>
            )}
            
            <div className="flex items-start gap-6">
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shrink-0 ${
                mission.isCompleted ? 'bg-green-500/20 text-green-400' : 'bg-slate-700/50 text-slate-400'
              }`}>
                {mission.isCompleted ? '✅' : '🎯'}
              </div>
              
              <div className="flex-1">
                <h4 className={`text-xl font-bold mb-2 ${mission.isCompleted ? 'text-green-400' : 'text-white'}`}>
                  {mission.title}
                </h4>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  {mission.description}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-amber-400 font-bold uppercase tracking-wider">Recompensa:</span>
                    <span className="bg-amber-400/10 text-amber-400 px-3 py-1 rounded-full font-bold border border-amber-400/20">
                      {mission.reward}
                    </span>
                  </div>
                  
                  {!mission.isCompleted && (
                    <button 
                      onClick={() => onComplete(mission.id)}
                      className="px-6 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
                    >
                      Entregar Missão 🎁
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-12 bg-indigo-600/10 border border-indigo-500/20 rounded-3xl p-8 flex items-center gap-6">
         <div className="w-20 h-20 bg-indigo-500 rounded-3xl flex items-center justify-center text-4xl shadow-xl floating">
           👑
         </div>
         <div>
           <h3 className="text-xl font-bold text-white mb-1">Próxima Luta contra Guardião</h3>
           <p className="text-indigo-300 text-sm">Derrote o <span className="font-bold">Guardião da Caverna de Cristal</span> para desbloquear o bioma Gelo!</p>
           <div className="mt-4 w-full h-2 bg-slate-800 rounded-full">
             <div className="w-[40%] h-full bg-indigo-500" />
           </div>
         </div>
      </div>
    </div>
  );
};

export default MissionOverlay;
