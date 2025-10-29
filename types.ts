import type React from 'react';

export interface Answer {
  text: string;
  isCorrect: boolean;
  reward?: string;
}

export interface Question {
  id: number;
  question: React.ReactNode;
  answers: Answer[];
}

export type GameState = 'welcome' | 'start' | 'question' | 'feedback' | 'end';
