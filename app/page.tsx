'use client'

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { Sidebar } from '@/components/Sidebar';
import { QuestionCard } from '@/components/QuestionCard';
import { ResultScreen } from '@/components/ResultScreen';
import { MOCK_QUESTIONS } from '@/services/mockData';
import { ExamState, Question } from '@/types';

const EXAM_DURATION = 30 * 60; // 30 minutes

// Fisher-Yates shuffle algorithm
const shuffleArray = (array: Question[]): Question[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function Home() {
  // Initialize state with empty questions, will be set on start
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const [examState, setExamState] = useState<ExamState>({
    currentQuestionIndex: 0,
    answers: {},
    timeRemaining: EXAM_DURATION,
    isFinished: false,
    isStarted: false
  });

  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (examState.isStarted && !examState.isFinished && examState.timeRemaining > 0) {
      interval = setInterval(() => {
        setExamState((prev) => {
          if (prev.timeRemaining <= 1) {
            return { ...prev, timeRemaining: 0, isFinished: true };
          }
          return { ...prev, timeRemaining: prev.timeRemaining - 1 };
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [examState.isStarted, examState.isFinished]);

  const handleStartExam = () => {
    // Shuffle questions when exam starts
    const shuffledQuestions = shuffleArray(MOCK_QUESTIONS);
    setQuestions(shuffledQuestions);
    setExamState(prev => ({ ...prev, isStarted: true }));
  };

  const handleAnswer = (questionId: number, optionId: string) => {
    setExamState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: optionId,
      },
    }));
  };

  const handleQuestionSelect = (index: number) => {
    setExamState((prev) => ({
      ...prev,
      currentQuestionIndex: index,
    }));
  };

  const handleNext = () => {
    if (examState.currentQuestionIndex < questions.length - 1) {
      setExamState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex + 1,
      }));
    }
  };

  const handlePrevious = () => {
    if (examState.currentQuestionIndex > 0) {
      setExamState((prev) => ({
        ...prev,
        currentQuestionIndex: prev.currentQuestionIndex - 1,
      }));
    }
  };

  const handleFinishRequest = () => {
    setIsModalOpen(true);
  };

  const confirmFinish = () => {
    setIsModalOpen(false);
    setExamState((prev) => ({ ...prev, isFinished: true }));
  };

  const cancelFinish = () => {
    setIsModalOpen(false);
  };

  const handleRestart = () => {
    // Re-shuffle questions on restart
    const shuffledQuestions = shuffleArray(MOCK_QUESTIONS);
    setQuestions(shuffledQuestions);
    setExamState({
      currentQuestionIndex: 0,
      answers: {},
      timeRemaining: EXAM_DURATION,
      isFinished: false,
      isStarted: true
    });
    setIsModalOpen(false);
  };

  if (!examState.isStarted) {
     return (
         <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
             <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl text-center">
                 <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                    </svg>
                 </div>
                 <h1 className="text-2xl font-bold text-gray-900 mb-2">Online Sınav Demo</h1>
                 <p className="text-gray-500 mb-8">
                     Sınav 30 dakika sürecektir. Toplam {MOCK_QUESTIONS.length} soru bulunmaktadır. Hazırsanız başlayın.
                 </p>
                 <button 
                    type="button"
                    onClick={handleStartExam}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg transition-colors shadow-lg shadow-blue-600/20"
                 >
                     Sınavı Başlat
                 </button>
             </div>
         </div>
     )
  }

  if (examState.isFinished) {
    return (
      <ResultScreen
        questions={questions}
        answers={examState.answers}
        onRestart={handleRestart}
      />
    );
  }

  // Safety check in case questions aren't loaded yet (shouldn't happen due to isStarted logic)
  if (questions.length === 0) return null;

  const currentQuestion = questions[examState.currentQuestionIndex];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 relative">
      {/* Confirmation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fade-in">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-2xl transform transition-all scale-100">
            <div className="text-center mb-6">
              <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Sınavı Bitir?</h3>
              <p className="text-sm text-gray-500">
                Sınavı bitirmek istediğinize emin misiniz? Geri dönüş yapılamaz ve sonucunuz hesaplanacaktır.
              </p>
            </div>
            <div className="flex justify-end space-x-3">
              <button 
                onClick={cancelFinish} 
                className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
              >
                İptal
              </button>
              <button 
                onClick={confirmFinish} 
                className="flex-1 px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors shadow-md"
              >
                Bitir
              </button>
            </div>
          </div>
        </div>
      )}

      <Header
        timeRemaining={examState.timeRemaining}
        onFinish={handleFinishRequest}
      />

      <div className="flex flex-1 pt-16 h-[calc(100vh-4rem)]">
        {/* Sidebar - Hidden on Mobile, visible on md+ */}
        <div className="hidden md:block h-full sticky top-16 z-0">
          <Sidebar
            questions={questions}
            currentQuestionIndex={examState.currentQuestionIndex}
            answers={examState.answers}
            onQuestionSelect={handleQuestionSelect}
          />
        </div>

        <main className="flex-1 h-full overflow-y-auto p-4 md:p-8 lg:p-12 flex flex-col">
          <div className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full">
             <QuestionCard
                question={currentQuestion}
                currentQuestionIndex={examState.currentQuestionIndex}
                selectedOptionId={examState.answers[currentQuestion.id]}
                onAnswer={handleAnswer}
              />
          </div>

          {/* Footer Navigation */}
          <div className="mt-8 pt-6 border-t border-gray-200 bg-gray-50 sticky bottom-0 pb-4">
            <div className="max-w-4xl mx-auto w-full flex justify-between items-center">
              <button
                type="button"
                onClick={handlePrevious}
                disabled={examState.currentQuestionIndex === 0}
                className={`px-6 py-2.5 rounded-lg font-medium transition-colors ${
                  examState.currentQuestionIndex === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 shadow-sm'
                }`}
              >
                Önceki Soru
              </button>

              <div className="text-gray-400 text-sm hidden sm:block">
                 {examState.currentQuestionIndex + 1} / {questions.length}
              </div>

              {examState.currentQuestionIndex === questions.length - 1 ? (
                 <button
                 type="button"
                 onClick={handleFinishRequest}
                 className="px-6 py-2.5 rounded-lg font-medium bg-red-500 hover:bg-red-600 text-white shadow-sm transition-colors"
               >
                 Sınavı Tamamla
               </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-lg font-medium bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-200 transition-colors"
                >
                  Sonraki
                </button>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}


