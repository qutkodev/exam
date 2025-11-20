'use client'

import React from 'react';

interface HeaderProps {
  timeRemaining: number;
  onFinish: () => void;
}

export const Header: React.FC<HeaderProps> = ({ timeRemaining, onFinish }) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 fixed w-full top-0 z-10 shadow-sm">
      <div className="font-bold text-xl text-gray-800">
        Online Sınav
      </div>
      
      <div className="flex items-center space-x-2 font-mono text-lg font-semibold text-gray-700 bg-gray-50 px-4 py-1 rounded-md border border-gray-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{formatTime(timeRemaining)}</span>
      </div>

      <button
        onClick={onFinish}
        className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 shadow-sm"
      >
        Sınavı Bitir
      </button>
    </header>
  );
};
