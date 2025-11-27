import React from 'react';
import { GameMode } from '../types';
import { Palette, Dog, Hash } from 'lucide-react';

interface MenuProps {
  onSelectMode: (mode: GameMode) => void;
}

const Menu: React.FC<MenuProps> = ({ onSelectMode }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-yellow-100 to-pink-100 p-4 font-comic">
      <h1 className="text-4xl md:text-6xl font-bold text-pink-500 mb-8 animate-float text-center drop-shadow-lg">
        Divertido Kids 🎈
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
        <button
          onClick={() => onSelectMode(GameMode.COLORS)}
          className="group relative flex flex-col items-center justify-center p-8 h-64 rounded-3xl bg-gradient-to-br from-pink-400 to-red-500 text-white shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-slow"
        >
          <Palette size={64} className="mb-4 group-hover:rotate-12 transition-transform" />
          <span className="text-3xl font-bold">Cores</span>
          <div className="absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
        </button>

        <button
          onClick={() => onSelectMode(GameMode.ANIMALS)}
          className="group relative flex flex-col items-center justify-center p-8 h-64 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-500 text-white shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-slow"
          style={{ animationDelay: '0.5s' }}
        >
          <Dog size={64} className="mb-4 group-hover:bounce-slow" />
          <span className="text-3xl font-bold">Animais</span>
          <div className="absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
        </button>

        <button
          onClick={() => onSelectMode(GameMode.NUMBERS)}
          className="group relative flex flex-col items-center justify-center p-8 h-64 rounded-3xl bg-gradient-to-br from-green-400 to-teal-500 text-white shadow-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl active:scale-95 animate-pulse-slow"
          style={{ animationDelay: '1s' }}
        >
          <Hash size={64} className="mb-4 group-hover:spin-slow" />
          <span className="text-3xl font-bold">Números</span>
          <div className="absolute inset-0 rounded-3xl bg-white opacity-0 group-hover:opacity-10 transition-opacity" />
        </button>
      </div>
    </div>
  );
};

export default Menu;