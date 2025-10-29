import React from 'react';

export const EndScreen: React.FC<{ onRestart: () => void }> = ({ onRestart }) => {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center p-8 animate-fade-in">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold text-cyan-300 drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] mb-4">
            GIẢI MÃ THÀNH CÔNG!
        </h1>
        <p className="text-xl md:text-2xl text-white/90 my-6 max-w-2xl">
          Bạn đã phá vỡ lớp bảo mật cuối cùng! Cảm ơn bạn đã tham gia và thể hiện tài năng toán học của mình.
        </p>
      </div>
      <button
        onClick={onRestart}
        className="mt-8 px-10 py-4 bg-cyan-400 text-gray-900 font-bold text-xl rounded-full shadow-lg hover:bg-cyan-300 hover:scale-105 transition-all duration-300"
      >
        Chơi lại
      </button>
    </div>
  );
};