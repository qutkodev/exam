'use client'

import React from 'react';
import { Question, Option } from '@/types';

interface QuestionCardProps {
  question: Question;
  currentQuestionIndex: number;
  selectedOptionId?: string;
  onAnswer: (questionId: number, optionId: string) => void;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  currentQuestionIndex,
  selectedOptionId,
  onAnswer,
}) => {
  return (
    <div className="max-w-4xl mx-auto w-full animate-fade-in">
      <div className="mb-8">
        <h2 className="text-xl md:text-2xl font-semibold text-blue-800 mb-2 leading-relaxed">
          Soru {currentQuestionIndex + 1}: <span className="text-gray-800 font-medium">{question.text}</span>
        </h2>
      </div>

      <div className="space-y-4">
        {question.options.map((option: Option) => {
          const isSelected = selectedOptionId === option.id;
          return (
            <button
              key={option.id}
              onClick={() => onAnswer(question.id, option.id)}
              className={`w-full text-left p-4 rounded-lg border-2 flex items-center transition-all duration-200 group ${
                isSelected
                  ? 'border-blue-500 bg-blue-50 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-blue-300 hover:bg-gray-50'
              }`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center mr-4 text-sm font-bold transition-colors ${
                  isSelected
                    ? 'bg-blue-500 text-white'
                    : 'bg-white border border-gray-300 text-gray-500 group-hover:border-blue-400 group-hover:text-blue-500'
                }`}
              >
                {option.id}
              </div>
              <span className={`text-lg ${isSelected ? 'text-blue-900 font-medium' : 'text-gray-700'}`}>
                {option.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
