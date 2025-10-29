import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { StartScreen } from './components/StartScreen';
import { QuestionModal } from './components/QuestionModal';
import { EndScreen } from './components/EndScreen';
import { QUESTIONS } from './data/questions';
import { GameState, Question, Answer } from './types';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('welcome');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [solvedMask, setSolvedMask] = useState<boolean[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; reward?: string } | null>(null);
  
  const sounds = useMemo(() => {
    if (typeof window !== 'undefined') {
        return {
            tick: new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_2c07781b1f.mp3"),
            success: new Audio("https://cdn.pixabay.com/download/audio/2022/03/10/audio_c976175b93.mp3"),
            fail: new Audio("https://cdn.pixabay.com/download/audio/2021/08/04/audio_c6ccf3232f.mp3"),
            background: new Audio("https://cdn.pixabay.com/download/audio/2023/01/01/audio_8215964a2c.mp3"),
            click: new Audio("https://cdn.pixabay.com/download/audio/2022/03/15/audio_2c4a3a6914.mp3"),
        };
    }
    return null;
  }, []);

  const initializeGame = useCallback(() => {
    const shuffledQuestions = shuffleArray(QUESTIONS);
    setQuestions(shuffledQuestions);
    setSolvedMask(Array(shuffledQuestions.length).fill(false));
    setCurrentQuestionIndex(null);
    setFeedback(null);
  }, []);

  useEffect(() => {
    initializeGame();
    if (sounds?.background) {
      sounds.background.loop = true;
      sounds.background.volume = 0.25;
    }
  }, [sounds, initializeGame]);
  
  const handleStartGame = () => {
    if(sounds?.background.paused) {
        sounds.background.play().catch(e => console.error("Error playing background music:", e));
    }
    setGameState('start');
  };

  const handleRestartGame = () => {
    initializeGame();
    setGameState('start');
  };

  useEffect(() => {
    if (gameState === 'start' && sounds?.background.paused) {
      sounds.background.play().catch(e => {});
    } else if (gameState !== 'start' && gameState !== 'welcome' && !sounds?.background.paused) {
      sounds.background.pause();
    }
  }, [gameState, sounds]);

  const handlePieceClick = (index: number) => {
    if (!solvedMask[index]) {
      setCurrentQuestionIndex(index);
      setGameState('question');
      sounds?.click.play().catch(()=>{});
    }
  };

  const handleAnswerSubmit = (answer: Answer) => {
    const isCorrect = answer.isCorrect;
    setFeedback({ correct: isCorrect, reward: answer.reward });

    let nextMask = solvedMask;
    if (isCorrect && currentQuestionIndex !== null) {
      sounds?.success.play().catch(()=>{});
      const newMask = [...solvedMask];
      newMask[currentQuestionIndex] = true;
      setSolvedMask(newMask);
      nextMask = newMask;
    } else {
      sounds?.fail.play().catch(()=>{});
    }
    
    setGameState('feedback');

    setTimeout(() => {
      const allSolved = nextMask.every(s => s);
      setFeedback(null);
      setCurrentQuestionIndex(null);
      setGameState(allSolved ? 'end' : 'start');
    }, 4000);
  };

  const handleTimeUp = () => {
     setFeedback({ correct: false });
     sounds?.fail.play().catch(()=>{});
     setGameState('feedback');
     setTimeout(() => {
        setFeedback(null);
        setCurrentQuestionIndex(null);
        setGameState('start');
     }, 4000);
  }

  const currentQuestion = currentQuestionIndex !== null ? questions[currentQuestionIndex] : null;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <div className="w-full max-w-7xl mx-auto" style={{ aspectRatio: '16 / 9' }}>
        <div className="w-full h-full text-white flex flex-col items-center justify-center relative rounded-2xl shadow-2xl bg-black/20 backdrop-blur-sm border border-white/20">
          {gameState === 'welcome' && (
            <WelcomeScreen onStart={handleStartGame} />
          )}

          {gameState === 'start' && (
            <StartScreen onPieceClick={handlePieceClick} solvedMask={solvedMask} questionsCount={questions.length} />
          )}
          
          {(gameState === 'question' || gameState === 'feedback') && currentQuestion && (
            <QuestionModal
              question={currentQuestion}
              onAnswer={handleAnswerSubmit}
              onTimeUp={handleTimeUp}
              feedback={feedback}
              tickSound={sounds?.tick}
            />
          )}

          {gameState === 'end' && (
            <EndScreen onRestart={handleRestartGame} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;