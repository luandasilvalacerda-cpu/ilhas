
export type BiomeType = 'Iniciante' | 'Selva' | 'Gelo' | 'Vulcão' | 'Céu' | 'Deserto';

export interface Resource {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Creature {
  id: string;
  name: string;
  type: string;
  description: string;
  image: string;
  biome: BiomeType;
  ability: string;
  isPet: boolean;
}

export interface Power {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  effectClass: string;
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  reward: string;
  isCompleted: boolean;
  requiredLevel: number;
}

export interface Boss {
  id: string;
  name: string;
  image: string;
  ability: string;
  reward: string;
  biome: BiomeType;
}

export interface GameState {
  playerName: string;
  level: number;
  xp: number;
  fragments: number;
  inventory: Record<string, number>;
  activeBiome: BiomeType;
  unlockedBiomes: BiomeType[];
  unlockedPowers: string[];
  activePower: string | null;
  activePet: string | null;
  unlockedCreatures: string[];
  missions: Mission[];
  baseUpgrades: {
    farm: number;
    forge: number;
    lab: number;
    tower: number;
  };
}
