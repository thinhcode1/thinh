import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { StartScreen } from './components/StartScreen';
import { QuestionModal } from './components/QuestionModal';
import { EndScreen } from './components/EndScreen';
import { QUESTIONS } from './data/questions';
import { GameState, Question, Answer } from './types';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number | null>(null);
  const [solvedMask, setSolvedMask] = useState<boolean[]>([]);
  const [feedback, setFeedback] = useState<{ correct: boolean; reward?: string } | null>(null);
  
  const sounds = useMemo(() => {
    if (typeof window !== 'undefined') {
        return {
            tick: new Audio("https://cdn.pixabay.com/audio/2021/08/04/audio_12b0c1b2f3.mp3"),
            success: new Audio("https://cdn.pixabay.com/audio/2022/11/23/audio_809c2b4536.mp3"),
            fail: new Audio("https://cdn.pixabay.com/audio/2021/08/04/audio_c668156e15.mp3"),
            background: new Audio("https://cdn.pixabay.com/audio/2022/08/17/audio_a006894b91.mp3"),
            click: new Audio("https://cdn.pixabay.com/audio/2022/03/15/audio_51341c5946.mp3"),
        };
    }
    return null;
  }, []);

  const startGame = useCallback(() => {
    const shuffledQuestions = shuffleArray(QUESTIONS);
    setQuestions(shuffledQuestions);
    setSolvedMask(Array(shuffledQuestions.length).fill(false));
    setCurrentQuestionIndex(null);
    setFeedback(null);
    setGameState('start');
  }, []);

  useEffect(() => {
    startGame();
    if (sounds?.background) {
      sounds.background.loop = true;
      sounds.background.volume = 0.1;
    }
  }, [sounds, startGame]);

  useEffect(() => {
    if (gameState === 'start' && sounds?.background.paused) {
      sounds.background.play().catch(e => console.log("Music autoplay blocked."));
    } else if (gameState !== 'start' && !sounds?.background.paused) {
      sounds.background.pause();
    }
  }, [gameState, sounds]);

  const handlePieceClick = (index: number) => {
    if (!solvedMask[index]) {
      setCurrentQuestionIndex(index);
      setGameState('question');
      sounds?.click.play();
    }
  };

  const handleAnswerSubmit = (answer: Answer) => {
    const isCorrect = answer.isCorrect;
    setFeedback({ correct: isCorrect, reward: answer.reward });

    let nextMask = solvedMask;
    if (isCorrect && currentQuestionIndex !== null) {
      sounds?.success.play();
      const newMask = [...solvedMask];
      newMask[currentQuestionIndex] = true;
      setSolvedMask(newMask);
      nextMask = newMask;
    } else {
      sounds?.fail.play();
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
     sounds?.fail.play();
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
            <EndScreen onRestart={startGame} />
          )}
        </div>
      </div>
    </div>
  );
};

export default App;