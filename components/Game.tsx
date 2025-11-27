import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameMode, RoundData, GameItem } from '../types';
import { GAME_CONFIG, getDataForMode, POSITIVE_MESSAGES } from '../constants';
import { Star, ArrowLeft, Volume2, XCircle } from 'lucide-react';
import { generateAudio, playAudio, speakText } from '../services/geminiService';
import Confetti from './Confetti';

interface GameProps {
  mode: GameMode;
  onEndGame: (score: number) => void;
  onBack: () => void;
}

const Game: React.FC<GameProps> = ({ mode, onEndGame, onBack }) => {
  const [currentRound, setCurrentRound] = useState(0);
  const [score, setScore] = useState(0);
  const [roundData, setRoundData] = useState<RoundData | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [feedbackType, setFeedbackType] = useState<'success' | 'error'>('success');
  
  // Audio state
  const [instructionAudio, setInstructionAudio] = useState<AudioBuffer | null>(null);
  const [isAudioLoading, setIsAudioLoading] = useState(false);
  
  // Interaction Lock state
  const [isProcessing, setIsProcessing] = useState(false);

  const data = getDataForMode(mode);

  // Background gradient classes based on mode
  const getBackgroundClass = () => {
    switch(mode) {
      case GameMode.COLORS: 
        return 'from-pink-100 via-rose-200 to-yellow-100';
      case GameMode.ANIMALS: 
        return 'from-sky-100 via-blue-200 to-indigo-100';
      case GameMode.NUMBERS: 
        return 'from-green-100 via-emerald-200 to-teal-100';
      default: 
        return 'from-gray-100 via-gray-200 to-gray-300';
    }
  };

  const generateRound = useCallback(() => {
    const targetIndex = Math.floor(Math.random() * data.length);
    const target = data[targetIndex];

    const otherItems = data.filter(item => item.id !== target.id);
    const numOptions = Math.floor(Math.random() * (GAME_CONFIG.MAX_OPTIONS - GAME_CONFIG.MIN_OPTIONS + 1)) + GAME_CONFIG.MIN_OPTIONS;
    
    const shuffledOthers = [...otherItems].sort(() => 0.5 - Math.random());
    const distractors = shuffledOthers.slice(0, numOptions - 1);

    const options = [target, ...distractors].sort(() => 0.5 - Math.random());

    return { target, options };
  }, [data]);

  // Round initialization and Audio Pre-fetching
  useEffect(() => {
    const newRound = generateRound();
    setRoundData(newRound);
    setFeedback(null);
    setShowConfetti(false);
    setFeedbackMessage(null);
    setInstructionAudio(null);
    setIsProcessing(false);

    // Pre-fetch instruction audio
    const prefetchAudio = async () => {
      setIsAudioLoading(true);
      let instructionText = "";
      switch(mode) {
        case GameMode.COLORS: instructionText = `Clique na cor ${newRound.target.label}`; break;
        case GameMode.ANIMALS: instructionText = `Clique no ${newRound.target.label}`; break;
        case GameMode.NUMBERS: instructionText = `Clique no ${newRound.target.label}`; break;
      }
      
      const buffer = await generateAudio(instructionText);
      setInstructionAudio(buffer);
      setIsAudioLoading(false);
    };

    prefetchAudio();

  }, [currentRound, generateRound, mode]);

  const handleSpeakInstruction = async () => {
    if (isProcessing) return;

    if (instructionAudio) {
      setIsProcessing(true);
      await playAudio(instructionAudio);
      setIsProcessing(false);
    } else if (roundData && !isAudioLoading) {
       setIsProcessing(true);
       let instruction = `Clique no ${roundData.target.label}`;
       await speakText(instruction);
       setIsProcessing(false);
    }
  };

  const handleOptionClick = async (item: GameItem) => {
    // Lock interaction if already processing audio or finished round
    if (feedback === 'correct' || !roundData || isProcessing) return; 

    setIsProcessing(true); // Lock UI

    if (item.id === roundData.target.id) {
      // Correct
      setFeedback('correct');
      setScore(prev => prev + 1);
      setShowConfetti(true);
      setFeedbackType('success');
      
      const randomMsg = POSITIVE_MESSAGES[Math.floor(Math.random() * POSITIVE_MESSAGES.length)];
      setFeedbackMessage(randomMsg);
      
      // Play success audio and wait for it
      await speakText(randomMsg);
      
      setIsProcessing(false); // Unlock (though we are navigating away)

      setTimeout(() => {
        if (currentRound < GAME_CONFIG.ROUNDS_PER_GAME - 1) {
          setCurrentRound(prev => prev + 1);
        } else {
          onEndGame(score + 1);
        }
      }, 500); // Short delay after audio finishes before switching
    } else {
      // Wrong
      setShakingId(item.id);
      
      // Visual Feedback
      setFeedbackType('error');
      setFeedbackMessage(`Ops! Esse é o ${item.label}`);
      
      // Audio Feedback - Wait for it to finish before allowing new clicks
      await speakText(`Não. Esse é o ${item.label}`);

      // Clear shake and message after audio finishes
      setShakingId(null);
      setFeedbackMessage(null);
      setIsProcessing(false); // Unlock UI
    }
  };

  if (!roundData) return <div className="flex h-screen items-center justify-center font-comic text-2xl animate-pulse">Carregando...</div>;

  return (
    <div className={`
      flex flex-col min-h-screen p-4 font-comic relative overflow-hidden transition-all duration-1000
      bg-gradient-to-br ${getBackgroundClass()}
      bg-[length:400%_400%] animate-gradient-slow
    `}>
      {showConfetti && <Confetti />}

      {/* Header */}
      <div className="flex justify-between items-center mb-6 z-20">
        <button 
          onClick={onBack}
          disabled={isProcessing}
          className={`
            p-2 px-4 rounded-2xl shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)] 
            transition-all active:translate-y-1 active:shadow-none
            flex items-center gap-2 border-2 border-red-700
            ${isProcessing ? 'bg-gray-400 border-gray-500 cursor-not-allowed' : 'bg-red-500 hover:bg-red-400 text-white'}
          `}
        >
          <ArrowLeft size={28} className="text-white" />
          <span className="text-xl font-bold hidden md:inline">Voltar</span>
        </button>
        
        <div className="flex items-center gap-2 bg-white/80 px-4 py-2 rounded-full shadow-sm border-2 border-yellow-200">
          <Star size={28} className="fill-yellow-400 text-yellow-400" />
          <span className="text-2xl font-bold text-gray-700">{score}</span>
        </div>
      </div>

      {/* Instruction Button */}
      <div className="text-center mb-8 z-20 flex justify-center">
        <button
          onClick={handleSpeakInstruction}
          disabled={isProcessing}
          className={`
            group flex items-center gap-3 px-6 py-4 rounded-3xl backdrop-blur-md transition-all 
            shadow-lg border-2 border-white/50
            ${isAudioLoading ? 'bg-gray-100/40 cursor-wait' : 'bg-white/40 hover:bg-white/60 hover:scale-105 active:scale-95 cursor-pointer'}
            ${isProcessing ? 'opacity-70 pointer-events-none' : ''}
          `}
          aria-label="Ouvir instrução"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-800 drop-shadow-sm group-hover:text-indigo-800 transition-colors">
            Clique no <span className={`${mode === GameMode.COLORS ? roundData.target.textColor : 'text-indigo-600'}`}>{roundData.target.label}</span>!
          </h2>
          <div className={`${isAudioLoading ? 'opacity-50' : 'opacity-100'} transition-opacity`}>
             <Volume2 className={`w-8 h-8 md:w-10 md:h-10 text-indigo-600 ${!isAudioLoading && 'animate-pulse'}`} />
          </div>
        </button>
      </div>

      {/* Feedback Overlay Message (Success or Error) */}
      {feedbackMessage && (
        <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
          <div className={`
            px-12 py-8 rounded-3xl shadow-2xl animate-pop flex flex-col items-center gap-4
            ${feedbackType === 'success' ? 'bg-white/90' : 'bg-red-50/95 border-4 border-red-200'}
          `}>
             {feedbackType === 'error' && <XCircle size={64} className="text-red-500 animate-bounce" />}
             
             <h3 className={`
               text-4xl md:text-6xl font-bold text-center
               ${feedbackType === 'success' 
                 ? 'text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600' 
                 : 'text-red-500'}
             `}>
              {feedbackMessage}
            </h3>
          </div>
        </div>
      )}

      {/* Grid */}
      <div className="flex-1 flex items-center justify-center z-10">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-8 w-full max-w-4xl p-2">
          {roundData.options.map((item) => (
            <button
              key={item.id}
              onClick={() => handleOptionClick(item)}
              disabled={isProcessing}
              className={`
                aspect-square flex items-center justify-center rounded-3xl shadow-xl
                transform transition-all duration-300
                ${isProcessing ? 'cursor-not-allowed opacity-80' : 'hover:scale-105 active:scale-95 cursor-pointer'}
                ${mode === GameMode.COLORS ? item.bgColor : 'bg-white'}
                ${shakingId === item.id ? 'animate-shake ring-4 ring-red-400 bg-red-100' : ''}
                ${feedback === 'correct' && item.id === roundData.target.id ? 'scale-110 ring-8 ring-green-400 z-30 rotate-12' : ''}
                ${feedback === 'correct' && item.id !== roundData.target.id ? 'opacity-30 scale-90 grayscale' : ''}
              `}
            >
              <span 
                className={`
                  select-none leading-none
                  ${mode === GameMode.COLORS ? 'text-6xl md:text-8xl drop-shadow-md' : 'text-7xl md:text-9xl'}
                  ${mode === GameMode.ANIMALS || mode === GameMode.NUMBERS ? 'animate-float' : ''}
                `}
                style={{ animationDelay: `${Math.random()}s`}}
              >
                {item.emoji}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Game;