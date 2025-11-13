'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a short lesson on a given topic.
 *
 * It exports:
 * - `generateShortLesson`: An async function that takes a topic as input and returns a short lesson.
 * - `GenerateShortLessonInput`: The TypeScript type for the input to `generateShortLesson`.
 * - `GenerateShortLessonOutput`: The TypeScript type for the output of `generateShortLesson`.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateShortLessonInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate a short lesson.'),
  subject: z.string().describe('The subject that the topic belongs to.'),
});
export type GenerateShortLessonInput = z.infer<typeof GenerateShortLessonInputSchema>;

const GenerateShortLessonOutputSchema = z.object({
  lesson: z.string().describe('A short lesson on the given topic.'),
});
export type GenerateShortLessonOutput = z.infer<typeof GenerateShortLessonOutputSchema>;

export async function generateShortLesson(input: GenerateShortLessonInput): Promise<GenerateShortLessonOutput> {
  return generateShortLessonFlow(input);
}

const generateShortLessonPrompt = ai.definePrompt({
  name: 'generateShortLessonPrompt',
  input: {schema: GenerateShortLessonInputSchema},
  output: {schema: GenerateShortLessonOutputSchema},
  prompt: `You are an expert tutor specializing in creating short lessons.

  Create a short lesson about the following topic within the specified subject:

  Subject: {{{subject}}}
  Topic: {{{topic}}}

  The lesson should be clear, concise, and easy to understand.`, 
});

const generateShortLessonFlow = ai.defineFlow(
  {
    name: 'generateShortLessonFlow',
    inputSchema: GenerateShortLessonInputSchema,
    outputSchema: GenerateShortLessonOutputSchema,
  },
  async input => {
    const {output} = await generateShortLessonPrompt(input);
    return output!;
  }
);
