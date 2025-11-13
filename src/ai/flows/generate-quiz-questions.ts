'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating multiple-choice quiz questions on a given subject.
 *
 * It exports:
 * - `generateQuizQuestions`: An async function that takes a subject as input and returns a set of quiz questions.
 * - `QuizQuestionsInput`: The input type for the generateQuizQuestions function.
 * - `QuizQuestionsOutput`: The output type for the generateQuizQuestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizQuestionsInputSchema = z.object({
  subject: z.string().describe('The subject for which to generate quiz questions.'),
});
export type QuizQuestionsInput = z.infer<typeof QuizQuestionsInputSchema>;

const QuizQuestionsOutputSchema = z.object({
  questions: z.array(
    z.object({
      question: z.string().describe('The text of the quiz question.'),
      options: z.array(z.string()).describe('The multiple-choice options for the question.'),
      correctAnswer: z.string().describe('The correct answer to the question.'),
    })
  ).describe('An array of quiz questions with options and correct answers.'),
});
export type QuizQuestionsOutput = z.infer<typeof QuizQuestionsOutputSchema>;

export async function generateQuizQuestions(input: QuizQuestionsInput): Promise<QuizQuestionsOutput> {
  return generateQuizQuestionsFlow(input);
}

const quizQuestionsPrompt = ai.definePrompt({
  name: 'quizQuestionsPrompt',
  input: {schema: QuizQuestionsInputSchema},
  output: {schema: QuizQuestionsOutputSchema},
  prompt: `You are an expert quiz generator. Generate 3 multiple-choice questions related to the following subject:

Subject: {{{subject}}}

Each question should have 4 options, and you should indicate the correct answer.
Output in JSON format, including a "questions" array with "question", "options", and "correctAnswer" fields for each question.
Follow the schema descriptions for the output format.`, 
});

const generateQuizQuestionsFlow = ai.defineFlow(
  {
    name: 'generateQuizQuestionsFlow',
    inputSchema: QuizQuestionsInputSchema,
    outputSchema: QuizQuestionsOutputSchema,
  },
  async input => {
    const {output} = await quizQuestionsPrompt(input);
    return output!;
  }
);
