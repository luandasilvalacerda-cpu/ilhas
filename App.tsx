
import React, { useState, useEffect, useCallback } from 'react';
import { BiomeType, GameState, Mission, Power } from './types';
import { BIOMES, RESOURCES, CREATURES, POWERS, INITIAL_MISSIONS, BOSSES } from './constants';
import { generateLore } from './services/geminiService';

// Components
import BottomNav from './components/BottomNav';
import WorldView from './components/WorldView';
import InventoryOverlay from './components/InventoryOverlay';
import BaseOverlay from './components/BaseOverlay';
import MissionOverlay from './components/MissionOverlay';
import TopBar from './components/TopBar';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({
    playerName: "Jovem Herói",
    level: 1,
    xp: 0,
    fragments: 0,
    inventory: { wood: 5, stone: 0, crystal: 0, essence: 0, iron: 0 },
    activeBiome: 'Iniciante',
    unlockedBiomes: ['Iniciante'],
    unlockedPowers: ['speed'],
    activePower: 'speed',
    activePet: 'bunny',
    unlockedCreatures: ['bunny'],
    missions: INITIAL_MISSIONS,
    baseUpgrades: { farm: 1, forge: 0, lab: 0, tower: 1 }
  });

  const [activeTab, setActiveTab] = useState<'world' | 'inventory' | 'base' | 'missions'>('world');
  const [loreText, setLoreText] = useState<string>("Bem-vindo às Ilhas do Poder!");
  const [isLoreLoading, setIsLoreLoading] = useState(false);

  useEffect(() => {
    const fetchLore = async () => {
      setIsLoreLoading(true);
      const text = await generateLore(`A lenda da ilha ${gameState.activeBiome}.`);
      setLoreText(text);
      setIsLoreLoading(false);
    };
    fetchLore();
  }, [gameState.activeBiome]);

  const handleAction = useCallback((type: 'gather' | 'build' | 'mission' | 'power' | 'unlock_biome', payload?: any) => {
    setGameState(prev => {
      const newState = { ...prev };
      
      if (type === 'gather') {
        const resId = payload.resourceId;
        newState.inventory[resId] = (newState.inventory[resId] || 0) + 1;
        newState.xp += 10;
        // Chance de ganhar fragmento
        if (Math.random() > 0.95) newState.fragments += 1;
      }

      if (type === 'power') {
        newState.activePower = payload.powerId;
      }

      if (type === 'unlock_biome') {
        const biome = payload.biome as BiomeType;
        if (!newState.unlockedBiomes.includes(biome)) {
          newState.unlockedBiomes.push(biome);
          newState.activeBiome = biome;
        }
      }

      if (type === 'mission') {
        const mid = payload.missionId;
        newState.missions = newState.missions.map(m => {
           if (m.id === mid) {
             newState.xp += 100;
             newState.fragments += 2;
             return { ...m, isCompleted: true };
           }
           return m;
        });
      }

      if (newState.xp >= newState.level * 100) {
        newState.level += 1;
        newState.xp = 0;
        // Unlocks a power every 2 levels
        if (newState.level % 2 === 0 && newState.unlockedPowers.length < POWERS.length) {
          const nextPower = POWERS[newState.unlockedPowers.length];
          if (nextPower) newState.unlockedPowers.push(nextPower.id);
        }
      }

      return newState;
    });
  }, []);

  const changeBiome = (biome: BiomeType) => {
    if (gameState.unlockedBiomes.includes(biome)) {
      setGameState(prev => ({ ...prev, activeBiome: biome }));
      setActiveTab('world');
    } else {
      const req = BIOMES[biome].requiredFragments;
      if (gameState.fragments >= req) {
         handleAction('unlock_biome', { biome });
      } else {
         alert(`Você precisa de ${req} fragmentos para desbloquear esta ilha!`);
      }
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-slate-950 text-white overflow-hidden select-none">
      <TopBar state={gameState} />

      <main className="flex-1 relative overflow-y-auto no-scrollbar pb-24">
        {activeTab === 'world' && (
          <WorldView 
            state={gameState} 
            onAction={handleAction} 
            lore={loreText}
            isLoreLoading={isLoreLoading}
            changeBiome={changeBiome}
          />
        )}
        
        {activeTab === 'inventory' && (
          <InventoryOverlay 
            inventory={gameState.inventory} 
            activePet={gameState.activePet}
            powers={POWERS.filter(p => gameState.unlockedPowers.includes(p.id))}
            activePower={gameState.activePower}
            onPowerSelect={(id) => handleAction('power', { powerId: id })}
          />
        )}

        {activeTab === 'base' && (
          <BaseOverlay 
            upgrades={gameState.baseUpgrades}
            inventory={gameState.inventory}
            onUpgrade={(u) => console.log('Upgrade', u)}
          />
        )}

        {activeTab === 'missions' && (
          <MissionOverlay 
            missions={gameState.missions} 
            onComplete={(id) => handleAction('mission', { missionId: id })}
          />
        )}
      </main>

      {gameState.activePower && activeTab === 'world' && (
        <button 
          className="fixed bottom-24 right-6 w-20 h-20 rounded-full flex items-center justify-center text-4xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow-2xl border-4 border-white/20 z-50 tap-feedback active:rotate-12 transition-all"
          onClick={() => alert(`Poder Elemental Ativado! 💥`)}
        >
          {POWERS.find(p => p.id === gameState.activePower)?.icon}
        </button>
      )}

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default App;
