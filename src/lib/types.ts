import type { QuizQuestionsOutput } from "@/ai/flows/generate-quiz-questions";

export interface Message {
  id: string;
  role: 'user' | 'bot';
  content: string | React.ReactNode;
  timestamp: Date;
}

export type ConversationStage = 
  | 'awaiting_subject'
  | 'awaiting_mode'
  | 'generating_content'
  | 'showing_content';

export interface ConversationContext {
  stage: ConversationStage;
  subject: string | null;
  topic: string | null;
}

export type Subject = 'Math' | 'English' | 'Science';

export type Mode = 'lesson' | 'quiz' | 'tips';

export type QuizData = QuizQuestionsOutput;
