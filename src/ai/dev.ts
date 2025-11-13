import { config } from 'dotenv';
config();

import '@/ai/flows/generate-quiz-questions.ts';
import '@/ai/flows/generate-short-lesson.ts';
import '@/ai/flows/provide-subject-specific-study-tips.ts';