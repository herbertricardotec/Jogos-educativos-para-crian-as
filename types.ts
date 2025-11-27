export enum GameMode {
  COLORS = 'COLORS',
  ANIMALS = 'ANIMALS',
  NUMBERS = 'NUMBERS'
}

export interface GameItem {
  id: string;
  label: string; // The spoken/written name (e.g., "Azul", "Gato")
  emoji: string;
  bgColor?: string; // Specific for color mode
  textColor?: string;
}

export enum GameState {
  MENU = 'MENU',
  PLAYING = 'PLAYING',
  RESULT = 'RESULT'
}

export interface RoundData {
  target: GameItem;
  options: GameItem[];
}