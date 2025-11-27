import { GameItem, GameMode } from './types';

export const COLORS_DATA: GameItem[] = [
  { id: 'red', label: 'Vermelho', emoji: '🔴', bgColor: 'bg-red-500', textColor: 'text-red-600' },
  { id: 'blue', label: 'Azul', emoji: '🔵', bgColor: 'bg-blue-500', textColor: 'text-blue-600' },
  { id: 'green', label: 'Verde', emoji: '🟢', bgColor: 'bg-green-500', textColor: 'text-green-600' },
  { id: 'yellow', label: 'Amarelo', emoji: '🟡', bgColor: 'bg-yellow-400', textColor: 'text-yellow-600' },
  { id: 'purple', label: 'Roxo', emoji: '🟣', bgColor: 'bg-purple-500', textColor: 'text-purple-600' },
  { id: 'orange', label: 'Laranja', emoji: '🟠', bgColor: 'bg-orange-500', textColor: 'text-orange-600' },
];

export const ANIMALS_DATA: GameItem[] = [
  { id: 'dog', label: 'Cachorro', emoji: '🐶' },
  { id: 'cat', label: 'Gato', emoji: '🐱' },
  { id: 'mouse', label: 'Rato', emoji: '🐭' },
  { id: 'cow', label: 'Vaca', emoji: '🐮' },
  { id: 'pig', label: 'Porco', emoji: '🐷' },
  { id: 'frog', label: 'Sapo', emoji: '🐸' },
  { id: 'chicken', label: 'Galinha', emoji: '🐔' },
  { id: 'fish', label: 'Peixe', emoji: '🐠' },
];

export const NUMBERS_DATA: GameItem[] = [
  { id: '1', label: 'Número 1', emoji: '1️⃣' },
  { id: '2', label: 'Número 2', emoji: '2️⃣' },
  { id: '3', label: 'Número 3', emoji: '3️⃣' },
  { id: '4', label: 'Número 4', emoji: '4️⃣' },
  { id: '5', label: 'Número 5', emoji: '5️⃣' },
];

export const GAME_CONFIG = {
  ROUNDS_PER_GAME: 5,
  MIN_OPTIONS: 4,
  MAX_OPTIONS: 6,
};

export const POSITIVE_MESSAGES = [
  "Muito bem!",
  "Parabéns!",
  "Incrível!",
  "Isso aí!",
  "Fantástico!",
  "Brilhante!"
];

export const getDataForMode = (mode: GameMode): GameItem[] => {
  switch (mode) {
    case GameMode.COLORS: return COLORS_DATA;
    case GameMode.ANIMALS: return ANIMALS_DATA;
    case GameMode.NUMBERS: return NUMBERS_DATA;
    default: return [];
  }
};