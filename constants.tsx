
import { BiomeType, Resource, Creature, Power, Mission, Boss } from './types';

export const BIOMES: Record<BiomeType, { 
  name: string; 
  description: string; 
  gradient: string;
  challenge: string;
  bgImage: string;
  requiredFragments: number;
}> = {
  'Iniciante': {
    name: 'Ilha dos Primeiros Passos',
    description: 'Um lugar calmo para aprender o básico.',
    gradient: 'from-blue-400 to-indigo-500',
    challenge: 'Nenhum',
    bgImage: 'https://images.unsplash.com/photo-1501854140801-50d01674aa3e?auto=format&fit=crop&w=800&q=80',
    requiredFragments: 0
  },
  'Selva': {
    name: 'Ilha da Selva Viva',
    description: 'Árvores que sussurram e cipós mágicos.',
    gradient: 'from-emerald-400 to-green-700',
    challenge: 'Lianas Pegajosas',
    bgImage: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=800&q=80',
    requiredFragments: 5
  },
  'Gelo': {
    name: 'Picos de Cristal Glacial',
    description: 'Onde o tempo parece congelado.',
    gradient: 'from-cyan-300 to-blue-600',
    challenge: 'Chão Escorregadio',
    bgImage: 'https://images.unsplash.com/photo-1476610182048-b716b8518aae?auto=format&fit=crop&w=800&q=80',
    requiredFragments: 15
  },
  'Vulcão': {
    name: 'Ilha do Coração de Lava',
    description: 'Energia pura emanando da terra.',
    gradient: 'from-orange-500 to-red-700',
    challenge: 'Fumaça Mística',
    bgImage: 'https://images.unsplash.com/photo-1541845157-a6d2d100c931?auto=format&fit=crop&w=800&q=80',
    requiredFragments: 30
  },
  'Céu': {
    name: 'Ilhas das Nuvens Eternas',
    description: 'Templos flutuantes entre as estrelas.',
    gradient: 'from-indigo-400 to-purple-600',
    challenge: 'Ventos Fortes',
    bgImage: 'https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80',
    requiredFragments: 50
  },
  'Deserto': {
    name: 'Deserto das Ruínas de Ouro',
    description: 'Segredos antigos sob a areia quente.',
    gradient: 'from-yellow-400 to-amber-700',
    challenge: 'Tempestade de Areia',
    bgImage: 'https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=800&q=80',
    requiredFragments: 80
  }
};

export const RESOURCES: Resource[] = [
  { id: 'wood', name: 'Madeira Mágica', icon: '🌳', color: 'text-green-500' },
  { id: 'stone', name: 'Pedra Estelar', icon: '🪨', color: 'text-slate-400' },
  { id: 'crystal', name: 'Cristal Puro', icon: '💎', color: 'text-purple-400' },
  { id: 'essence', name: 'Essência Solar', icon: '✨', color: 'text-yellow-300' },
  { id: 'iron', name: 'Ferro Lunar', icon: '⚙️', color: 'text-blue-300' }
];

export const CREATURES: Creature[] = [
  { id: 'bunny', name: 'Coelho de Musgo', type: 'Fofo', description: 'Adora se esconder em arbustos.', image: '🐰', biome: 'Iniciante', ability: 'Aumenta coleta de madeira', isPet: true },
  { id: 'dino', name: 'Bebê Dino', type: 'Réptil', description: 'Muito forte e leal.', image: '🦖', biome: 'Selva', ability: 'Proteção contra espinhos', isPet: true },
  { id: 'pingu', name: 'Pingu de Cristal', type: 'Ártico', description: 'Desliza com velocidade.', image: '🐧', biome: 'Gelo', ability: 'Velocidade no gelo', isPet: true },
  { id: 'dragon', name: 'Dragãozinho de Fogo', type: 'Mítico', description: 'Sempre aquecido.', image: '🐲', biome: 'Vulcão', ability: 'Ilumina cavernas', isPet: true },
  { id: 'spirit', name: 'Espírito das Nuvens', type: 'Céu', description: 'Flutua suavemente.', image: '👻', biome: 'Céu', ability: 'Salto mais alto', isPet: true },
  { id: 'golem', name: 'Mini Golem', type: 'Rocha', description: 'Pesado e resistente.', image: '🗿', biome: 'Deserto', ability: 'Mineração rápida', isPet: true },
  { id: 'fox', name: 'Raposa Estelar', type: 'Mágico', description: 'Brilha sob o luar.', image: '🦊', biome: 'Iniciante', ability: 'Encontra itens raros', isPet: true },
  { id: 'turtle', name: 'Tartaruga de Casco Verde', type: 'Água', description: 'Calma e protetora.', image: '🐢', biome: 'Selva', ability: 'Defesa extra', isPet: true },
  { id: 'owl', name: 'Coruja de Gelo', type: 'Voador', description: 'Enxerga tudo de longe.', image: '🦉', biome: 'Gelo', ability: 'Revela o mapa', isPet: true },
  { id: 'phoenix', name: 'Fênix Bebê', type: 'Fogo', description: 'Renasce com alegria.', image: '🐤', biome: 'Vulcão', ability: 'Segunda chance', isPet: true },
  { id: 'whale', name: 'Baleia voadora', type: 'Céu', description: 'Uma gigante gentil.', image: '🐋', biome: 'Céu', ability: 'Transporte rápido', isPet: false },
  { id: 'snake', name: 'Serpente de Areia', type: 'Deserto', description: 'Rápida e astuta.', image: '🐍', biome: 'Deserto', ability: 'Ataque surpresa', isPet: true }
];

export const POWERS: Power[] = [
  { id: 'speed', name: 'Super Velocidade', description: 'Corra como o vento.', icon: '⚡', color: 'yellow-400', effectClass: 'animate-pulse' },
  { id: 'growth', name: 'Crescimento', description: 'Crie caminhos de plantas.', icon: '🌱', color: 'green-500', effectClass: 'ring-2' },
  { id: 'freeze', name: 'Toque de Gelo', description: 'Congele obstáculos.', icon: '❄️', color: 'blue-300', effectClass: 'opacity-70' },
  { id: 'fire', name: 'Onda de Fogo', description: 'Calor elemental puro.', icon: '🔥', color: 'orange-500', effectClass: 'shadow-lg' },
  { id: 'wall', name: 'Muralha de Pedra', description: 'Proteção instantânea.', icon: '🧱', color: 'slate-500', effectClass: 'scale-105' },
  { id: 'wind', name: 'Pulo de Vento', description: 'Salte entre ilhas.', icon: '🌪️', color: 'cyan-400', effectClass: 'translate-y-[-5px]' },
  { id: 'light', name: 'Flash de Luz', description: 'Cegue inimigos fofos.', icon: '💡', color: 'amber-200', effectClass: 'brightness-150' },
  { id: 'bubble', name: 'Bolha de Água', description: 'Proteção flutuante.', icon: '🧼', color: 'blue-400', effectClass: 'rounded-full' },
  { id: 'magnet', name: 'Magnetismo', description: 'Atraia recursos distantes.', icon: '🧲', color: 'red-400', effectClass: 'scale-110' },
  { id: 'teleport', name: 'Teletransporte', description: 'Mova-se num piscar de olhos.', icon: '🌀', color: 'purple-500', effectClass: 'animate-ping' }
];

export const BOSSES: Boss[] = [
  { id: 'boss1', name: 'Rei de Carvalho', image: '🌳', ability: 'Prisão de Raízes', reward: 'Fragmento de Vida', biome: 'Iniciante' },
  { id: 'boss2', name: 'Serpente de Cipó', image: '🐍', ability: 'Veneno de Flor', reward: 'Coração da Selva', biome: 'Selva' },
  { id: 'boss3', name: 'Urso Glacial', image: '🐻', ability: 'Sopro de Neve', reward: 'Lente de Cristal', biome: 'Gelo' },
  { id: 'boss4', name: 'Fênix de Magma', image: '🦅', ability: 'Chuva de Brasas', reward: 'Chama Eterna', biome: 'Vulcão' },
  { id: 'boss5', name: 'Dragão das Nuvens', image: '🐉', ability: 'Trovão Místico', reward: 'Pena Estelar', biome: 'Céu' },
  { id: 'boss6', name: 'Esfinge de Cristal', image: '🦁', ability: 'Enigma de Areia', reward: 'Olho do Deserto', biome: 'Deserto' }
];

export const INITIAL_MISSIONS: Mission[] = [
  { id: 'm1', title: 'O Começo de Tudo', description: 'Colete 10 Madeiras e 5 Pedras.', reward: 'Poder: Velocidade', isCompleted: false, requiredLevel: 1 },
  { id: 'm2', title: 'Amigo Verde', description: 'Encontre o Coelho de Musgo.', reward: 'Novo Pet!', isCompleted: false, requiredLevel: 1 },
  { id: 'm3', title: 'Desafio do Rei', description: 'Derrote o Rei de Carvalho.', reward: 'Acesso à Selva', isCompleted: false, requiredLevel: 2 }
];
