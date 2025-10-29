import React from 'react';
import { Question } from '../types';

const EquationWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    React.createElement('div', { className: "font-mono text-xl md:text-2xl my-4 text-center bg-white bg-opacity-10 p-4 rounded-lg border border-white/20" },
        children
    )
);

export const QUESTIONS: Question[] = [
  {
    id: 1,
    question: React.createElement(React.Fragment, null,
      'Giải hệ phương trình:',
      React.createElement(EquationWrapper, null,
        React.createElement('div', null, '2x + 3y = 12'),
        React.createElement('div', null, ' x -  y =  1')
      )
    ),
    answers: [
      { text: 'x = 3, y = 2', isCorrect: true, reward: 'Bạn đã mở được một cổng an ninh! Tăng cấp độ truy cập.' },
      { text: 'x = 2, y = 3', isCorrect: false },
      { text: 'x = 1, y = 4', isCorrect: false },
      { text: 'x = 4, y = 1', isCorrect: false, reward: 'Chúc bạn may mắn lần sau' },
    ],
  },
  {
    id: 2,
    question: React.createElement(React.Fragment, null,
      'Giải hệ phương trình:',
      React.createElement(EquationWrapper, null,
        React.createElement('div', null, ' x +  y = 7'),
        React.createElement('div', null, '2x -  y = 3')
      )
    ),
    answers: [
      { text: 'x = 2, y = 5', isCorrect: false },
      { text: 'x = 3, y = 4', isCorrect: true, reward: 'Giải mã thành công! Nhận được một đoạn dữ liệu mã hóa.' },
      { text: 'x = 4, y = 3', isCorrect: false },
      { text: 'x = 1, y = 6', isCorrect: false, reward: 'Được tặng 1 điểm phát biểu' },
    ],
  },
  {
    id: 3,
    question: React.createElement(React.Fragment, null,
      'Giải hệ phương trình:',
      React.createElement(EquationWrapper, null,
        React.createElement('div', null, '3x +  y = 10'),
        React.createElement('div', null, ' x + 2y =  7')
      )
    ),
    answers: [
      { text: 'x = 2, y = 3', isCorrect: true, reward: 'Vượt qua tường lửa! Hệ thống đang dần bị kiểm soát.' },
      { text: 'x = 1, y = 4', isCorrect: false },
      { text: 'x = 3, y = 2', isCorrect: false },
      { text: 'x = 4, y = 1', isCorrect: false, reward: 'Được tặng 1 viên kẹo.' },
    ],
  },
  {
    id: 4,
    question: React.createElement(React.Fragment, null,
      'Giải hệ phương trình:',
      React.createElement(EquationWrapper, null,
        React.createElement('div', null, ' x - 2y = -1'),
        React.createElement('div', null, '2x +  y =  7')
      )
    ),
    answers: [
      { text: 'x = 3, y = 2', isCorrect: true, reward: 'Truy cập được cấp! Bạn đã chứng minh được năng lực của mình.' },
      { text: 'x = 2, y = 3', isCorrect: false },
      { text: 'x = 4, y = 1', isCorrect: false },
      { text: 'x = 1, y = 4', isCorrect: false, reward: 'Được cộng thêm 10 điểm social credit!' },
    ],
  },
  {
    id: 5,
    question: React.createElement(React.Fragment, null,
      'Giải hệ phương trình:',
      React.createElement(EquationWrapper, null,
        React.createElement('div', null, ' x + 3y = 10'),
        React.createElement('div', null, '2x -  y =  3')
      )
    ),
    answers: [
      { text: 'x = 2, y = 3', isCorrect: false },
      { text: 'x = 3, y = 2', isCorrect: true, reward: 'Mã khóa cuối cùng đã bị bẻ gãy! Toàn quyền truy cập.' },
      { text: 'x = 4, y = 1', isCorrect: false },
      { text: 'x = 1, y = 3', isCorrect: false, reward: 'Nhận lời khen từ VŨ KHANG.' },
    ],
  },
];