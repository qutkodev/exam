'use client'

import React from 'react';
import { Question } from '@/types';

interface SidebarProps {
  questions: Question[];
  currentQuestionIndex: number;
  answers: Record<number, string>;
  onQuestionSelect: (index: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  questions,
  currentQuestionIndex,
  answers,
  onQuestionSelect,
}) => {
  return (
    <aside className="w-full md:w-72 bg-white border-r border-gray-200 flex flex-col h-[calc(100vh-4rem)] overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-4">Soru Listesi</h3>
        <div className="grid grid-cols-4 gap-3">
          {questions.map((q, idx) => {
            const isAnswered = !!answers[q.id];
            const isCurrent = idx === currentQuestionIndex;
            
            let btnClass = "w-10 h-10 rounded-md flex items-center justify-center text-sm font-medium transition-all duration-200 ";
            
            if (isCurrent) {
              btnClass += "bg-blue-600 text-white ring-2 ring-blue-300";
            } else if (isAnswered) {
              btnClass += "bg-gray-700 text-white hover:bg-gray-800";
            } else {
              btnClass += "bg-gray-100 text-gray-600 hover:bg-gray-200 border border-gray-200";
            }

            return (
              <button
                key={q.id}
                onClick={() => onQuestionSelect(idx)}
                className={btnClass}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-auto p-6 bg-gray-50 border-t border-gray-200">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-blue-600"></div>
            <span className="text-xs text-gray-600 font-medium">Şu anki soru</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-gray-700"></div>
            <span className="text-xs text-gray-600 font-medium">Cevaplanmış</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 rounded-full bg-gray-200 border border-gray-300"></div>
            <span className="text-xs text-gray-600 font-medium">Boş</span>
          </div>
        </div>
      </div>
    </aside>
  );
};
