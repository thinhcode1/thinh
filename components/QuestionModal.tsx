import React, { useState, useEffect, useRef } from 'react';
import { Question, Answer } from '../types';
import { SparkleIcon, GiftIcon } from './icons/Icons';

interface QuestionModalProps {
  question: Question;
  onAnswer: (answer: Answer) => void;
  onTimeUp: () => void;
  feedback: { correct: boolean; reward?: string } | null;
  tickSound: HTMLAudioElement | null;
}

const Fireworks: React.FC = () => (
  <div className="absolute inset-0 pointer-events-none">
    {[...Array(15)].map((_, i) => {
      const style = {
        '--color': `hsl(${Math.random() * 360}, 100%, 70%)`,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        '--spread': `${Math.random() * 10 + 5}px`,
        animationDelay: `${Math.random() * 0.3}s`,
      } as React.CSSProperties;
      return (
        <div className="firework" key={i} style={style}>
          {[...Array(8)].map((_, j) => (
            <div
              key={j}
              className="firework::before"
              style={{
                transform: `rotate(${(j * 360) / 8}deg) translateX(var(--spread))`,
                background: 'var(--color)',
              }}
            ></div>
          ))}
        </div>
      );
    })}
  </div>
);

const RewardDisplay: React.FC<{ reward: string }> = ({ reward }) => (
    <div className="mt-6 text-left p-4 bg-yellow-400/10 border-2 border-yellow-400/50 rounded-lg animate-fade-in flex items-center gap-4">
       <GiftIcon className="w-10 h-10 text-yellow-300 flex-shrink-0" />
       <div>
         <p className="font-bold text-yellow-300 text-lg">Phần thưởng đặc biệt!</p>
         <p className="text-white mt-1 text-md">&quot;{reward}&quot;</p>
       </div>
    </div>
);

export const QuestionModal: React.FC<QuestionModalProps> = ({ question, onAnswer, onTimeUp, feedback, tickSound }) => {
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedAnswer, setSelectedAnswer] = useState<Answer | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!feedback) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          if (tickSound && prev <= 11) {
              tickSound.currentTime = 0;
              tickSound.play().catch(e => {});
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [feedback, tickSound]);

  useEffect(() => {
    if (timeLeft <= 0 && !feedback) {
      onTimeUp();
    }
  }, [timeLeft, onTimeUp, feedback]);
  
  const handleAnswerClick = (answer: Answer) => {
    if (feedback) return;
    if (timerRef.current) clearInterval(timerRef.current);
    setSelectedAnswer(answer);
    onAnswer(answer);
  };
  
  const getButtonClass = (answer: Answer) => {
    const base = "w-full text-left p-4 rounded-lg border-2 transition-all duration-300 font-semibold text-lg disabled:cursor-not-allowed";
    if (feedback) {
      if (answer.isCorrect) return `${base} bg-green-500/80 border-green-300 text-white scale-105 shadow-lg`;
      if (selectedAnswer === answer && !answer.isCorrect) return `${base} bg-red-500/80 border-red-300 text-white/80`;
      return `${base} bg-gray-500/50 border-gray-400 text-gray-300 opacity-60`;
    }
    return `${base} bg-white/10 border-white/30 hover:bg-white/20 hover:border-white/50`;
  }
  
  return (
    <div className="absolute inset-0 bg-black/50 backdrop-blur-xl flex items-center justify-center p-4 animate-fade-in z-50">
      {feedback?.correct && <Fireworks />}
      <div className="w-full max-w-4xl bg-gradient-to-br from-purple-900/50 to-indigo-900/50 border border-white/20 rounded-2xl p-6 md:p-8 shadow-2xl">
        <div className="relative mb-6">
            <div className={`absolute -top-2 -right-2 font-bold text-4xl p-3 rounded-full border-4 w-20 h-20 flex items-center justify-center transition-colors duration-300 ${timeLeft <= 10 ? 'text-red-300 border-red-400 animate-pulse' : 'text-cyan-300 border-cyan-300'}`}>
                {timeLeft}
            </div>
            <div className="text-3xl font-bold">{question.question}</div>
        </div>

        {feedback?.correct && (
            <div className="text-center my-8 animate-fade-in flex flex-col items-center justify-center">
                <SparkleIcon className="w-20 h-20 text-yellow-300" />
                <h2 className="text-4xl md:text-5xl font-bold text-green-300 mt-2">Chính xác!</h2>
                {feedback.reward && (
                  <div className="mt-6 p-4 bg-yellow-400/10 border-2 border-yellow-400/50 rounded-lg w-full max-w-md delayed-slide-up">
                     <p className="font-bold text-yellow-300 text-lg flex items-center justify-center gap-2"><GiftIcon className="w-6 h-6" /> Phần thưởng đặc biệt!</p>
                     <p className="text-white mt-2 text-md">&quot;{feedback.reward}&quot;</p>
                  </div>
                )}
            </div>
        )}

        {feedback !== null && !feedback.correct && (
             <div className="text-center my-8 animate-fade-in">
                 <h2 className="text-4xl md:text-5xl font-bold text-red-300">{timeLeft <= 0 ? "Hết giờ!" : "Sai rồi!"}</h2>
                 <p className="text-lg mt-4 text-gray-300">Đáp án đúng là:</p>
             </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {question.answers.map((answer, i) => (
                <button 
                    key={i} 
                    onClick={() => handleAnswerClick(answer)}
                    className={getButtonClass(answer)}
                    disabled={!!feedback}
                >
                   {answer.text}
                </button>
            ))}
        </div>

        {feedback && !feedback.correct && feedback.reward && (
            <RewardDisplay reward={feedback.reward} />
        )}
      </div>
    </div>
  );
};