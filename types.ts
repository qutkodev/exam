export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  correctOptionId: string;
}

export interface ExamState {
  currentQuestionIndex: number;
  answers: Record<number, string>; // questionId -> selectedOptionId
  timeRemaining: number; // in seconds
  isFinished: boolean;
  isStarted: boolean;
}

export enum QuestionStatus {
  CURRENT = 'current',
  ANSWERED = 'answered',
  EMPTY = 'empty',
  UNSEEN = 'unseen'
}