'use client'

import React, { useMemo } from 'react';
import { Question } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ResultScreenProps {
  questions: Question[];
  answers: Record<number, string>;
  onRestart: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({ questions, answers, onRestart }) => {
  const stats = useMemo(() => {
    let correct = 0;
    let incorrect = 0;
    let empty = 0;

    questions.forEach(q => {
      const userAnswer = answers[q.id];
      if (!userAnswer) {
        empty++;
      } else if (userAnswer === q.correctOptionId) {
        correct++;
      } else {
        incorrect++;
      }
    });

    return { correct, incorrect, empty, total: questions.length };
  }, [questions, answers]);

  const score = Math.round((stats.correct / stats.total) * 100);
  
  const chartData = [
    { name: 'Doğru', value: stats.correct, color: '#22c55e' },
    { name: 'Yanlış', value: stats.incorrect, color: '#ef4444' },
    { name: 'Boş', value: stats.empty, color: '#94a3b8' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl overflow-hidden">
        <div className="bg-blue-600 p-8 text-center text-white">
          <h1 className="text-3xl font-bold mb-2">Sınav Sonucu</h1>
          <p className="opacity-90">Demo Sınavı Tamamlandı</p>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {/* Score Card */}
            <div className="flex flex-col items-center justify-center p-6 bg-blue-50 rounded-xl border border-blue-100">
              <span className="text-gray-500 font-medium mb-2">Toplam Puan</span>
              <div className="text-6xl font-bold text-blue-600">{score}</div>
              <span className="text-sm text-gray-400 mt-2">100 üzerinden</span>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="flex flex-col items-center justify-center p-4 bg-green-50 rounded-xl border border-green-100">
                <span className="text-2xl font-bold text-green-600">{stats.correct}</span>
                <span className="text-sm text-gray-600">Doğru</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-red-50 rounded-xl border border-red-100">
                <span className="text-2xl font-bold text-red-600">{stats.incorrect}</span>
                <span className="text-sm text-gray-600">Yanlış</span>
              </div>
              <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl border border-gray-200">
                <span className="text-2xl font-bold text-gray-600">{stats.empty}</span>
                <span className="text-sm text-gray-500">Boş</span>
              </div>
            </div>
          </div>

          <div className="h-64 w-full mb-8">
             <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                  <XAxis type="number" hide />
                  <YAxis dataKey="name" type="category" width={60} tick={{fill: '#64748b'}} />
                  <Tooltip cursor={{fill: 'transparent'}} />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={40}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
             </ResponsiveContainer>
          </div>
          
          <div className="flex justify-center">
            <button 
              onClick={onRestart}
              className="bg-gray-800 hover:bg-black text-white px-8 py-3 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              Sınavı Tekrar Başlat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
