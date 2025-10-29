import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 animate-fade-in">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)] mb-2">
            Giải Mật Mã
        </h1>
        <p className="text-xl md:text-2xl text-cyan-200/80 mb-8 max-w-2xl">
          Chào mừng hacker. Nhiệm vụ của bạn là xâm nhập hệ thống bằng cách giải các câu đố mã hóa. Nhấn nút bên dưới để bắt đầu.
        </p>
      </div>
      <button
        onClick={onStart}
        className="mt-8 px-10 py-4 bg-cyan-400 text-gray-900 font-bold text-xl rounded-full shadow-lg hover:bg-cyan-300 hover:scale-105 transition-all duration-300"
      >
        Bắt đầu giải mã
      </button>
    </div>
  );
};
