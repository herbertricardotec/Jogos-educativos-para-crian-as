import React from 'react';
import { Star, RefreshCw, Home } from 'lucide-react';
import Confetti from './Confetti';

interface ResultProps {
  score: number;
  totalRounds: number;
  onPlayAgain: () => void;
  onHome: () => void;
}

const Result: React.FC<ResultProps> = ({ score, totalRounds, onPlayAgain, onHome }) => {
  const percentage = (score / totalRounds) * 100;
  
  let message = "Bom esforço!";
  if (percentage === 100) message = "Perfeito! Você é demais!";
  else if (percentage >= 80) message = "Incrível!";
  else if (percentage >= 50) message = "Muito bem!";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-b from-purple-400 to-indigo-600 p-4 font-comic text-white relative overflow-hidden">
      <Confetti />
      
      <div className="z-10 text-center animate-pop bg-white/10 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-white/20 w-full max-w-lg">
        <h2 className="text-5xl font-bold mb-6 text-yellow-300 drop-shadow-md">{message}</h2>
        
        <div className="flex justify-center items-center gap-2 mb-8">
          {[...Array(totalRounds)].map((_, i) => (
            <Star
              key={i}
              size={48}
              className={`transition-all duration-500 delay-${i * 100} ${
                i < score ? 'fill-yellow-400 text-yellow-400 scale-110 drop-shadow-glow' : 'text-gray-400 fill-gray-800'
              }`}
            />
          ))}
        </div>

        <p className="text-2xl mb-12">
          Você acertou <span className="text-yellow-300 font-bold">{score}</span> de {totalRounds}!
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onPlayAgain}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-green-500 hover:bg-green-400 rounded-full text-xl font-bold shadow-[0_4px_0_rgb(22,101,52)] active:shadow-none active:translate-y-1 transform transition-all"
          >
            <RefreshCw size={24} />
            Jogar Novamente
          </button>
          
          <button
            onClick={onHome}
            className="flex items-center justify-center gap-2 px-8 py-4 bg-red-500 hover:bg-red-400 rounded-full text-xl font-bold shadow-[0_4px_0_rgb(153,27,27)] active:shadow-none active:translate-y-1 transform transition-all"
          >
            <Home size={24} />
            Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;