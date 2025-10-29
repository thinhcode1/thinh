import React, { useMemo } from 'react';

interface FloatingEquationProps {
  equation: string;
}

export const FloatingEquation: React.FC<FloatingEquationProps> = ({ equation }) => {
  const style = useMemo(() => {
    const duration = Math.random() * 20 + 15; // 15-35 seconds
    const delay = Math.random() * 20; // 0-20 seconds delay
    const left = Math.random() * 100; // 0-100%
    const size = Math.random() * 1.5 + 1; // 1rem to 2.5rem
    
    return {
      left: `${left}vw`,
      fontSize: `${size}rem`,
      animationDuration: `${duration}s`,
      animationDelay: `-${delay}s`,
    } as React.CSSProperties;
  }, []);

  return (
    <div className="floating-equation" style={style}>
      {equation}
    </div>
  );
};