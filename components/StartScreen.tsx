import React from 'react';
import { FloatingEquation } from './FloatingEquation';

interface StartScreenProps {
  onPieceClick: (index: number) => void;
  solvedMask: boolean[];
  questionsCount: number;
}

const nodeStyles = [
  { top: '38%', left: '39%', width: '22%', height: '25%' },
  { top: '10%', left: '25%', width: '22%', height: '25%' },
  { top: '10%', left: '53%', width: '22%', height: '25%' },
  { top: '65%', left: '25%', width: '22%', height: '25%' },
  { top: '65%', left: '53%', width: '22%', height: '25%' },
];

const EQUATIONS = ['E = mc²', 'a²+b²=c²', 'F = ma', 'Σ(x-μ)²/N', 'y = mx+c', '∫f(x)dx', '∇·E = ρ/ε₀', 'PV=nRT', 'ΔS ≥ 0', 'x=(-b±√(b²-4ac))/2a'];

export const StartScreen: React.FC<StartScreenProps> = ({ onPieceClick, solvedMask, questionsCount }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {EQUATIONS.map((eq, i) => <FloatingEquation key={i} equation={eq} />)}

      <div className="text-center z-10">
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] mb-2">
            Giải Mật Mã
        </h1>
        <p className="text-xl md:text-2xl text-cyan-200/80 mb-8">
          Chọn một nút mật mã để bắt đầu giải và mở khóa hệ thống!
        </p>
      </div>

      <div className="w-full h-2/3 max-w-2xl relative z-10">
        {[...Array(questionsCount)].map((_, index) => {
          const isSolved = solvedMask[index];
          const style = nodeStyles[index % nodeStyles.length];
          return (
            <div
              key={index}
              className={`node absolute bg-black/40 backdrop-blur-sm border-2 border-cyan-300/50 flex items-center justify-center text-5xl font-bold
                ${isSolved ? 'opacity-90 bg-green-500/30 border-green-400/50' : 'cursor-pointer animate-glow node-unsolved'}`}
              style={{ ...style }}
              onClick={() => onPieceClick(index)}
            >
              <span className="drop-shadow-[0_0_5px_rgba(0,255,255,0.7)]">
                {isSolved ? `✓` : `?`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};