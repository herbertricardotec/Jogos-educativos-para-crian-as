import React, { useState } from 'react';
import Menu from './components/Menu';
import Game from './components/Game';
import Result from './components/Result';
import { GameMode, GameState } from './types';
import { GAME_CONFIG } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [gameMode, setGameMode] = useState<GameMode | null>(null);
  const [score, setScore] = useState(0);

  const handleStartGame = (mode: GameMode) => {
    setGameMode(mode);
    setScore(0);
    setGameState(GameState.PLAYING);
  };

  const handleEndGame = (finalScore: number) => {
    setScore(finalScore);
    setGameState(GameState.RESULT);
  };

  const handlePlayAgain = () => {
    setScore(0);
    setGameState(GameState.PLAYING);
  };

  const handleBackToMenu = () => {
    setGameState(GameState.MENU);
    setGameMode(null);
    setScore(0);
  };

  return (
    <div className="w-full h-screen font-sans">
      {gameState === GameState.MENU && (
        <Menu onSelectMode={handleStartGame} />
      )}
      
      {gameState === GameState.PLAYING && gameMode && (
        <Game 
          mode={gameMode} 
          onEndGame={handleEndGame} 
          onBack={handleBackToMenu}
        />
      )}

      {gameState === GameState.RESULT && (
        <Result 
          score={score} 
          totalRounds={GAME_CONFIG.ROUNDS_PER_GAME}
          onPlayAgain={handlePlayAgain}
          onHome={handleBackToMenu}
        />
      )}
    </div>
  );
};

export default App;