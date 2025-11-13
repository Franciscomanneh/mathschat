'use server';
/**
 * @fileOverview A flow that provides subject-specific study tips.
 *
 * - provideSubjectSpecificStudyTips - A function that generates study tips for a given subject.
 * - ProvideSubjectSpecificStudyTipsInput - The input type for the provideSubjectSpecificStudyTips function.
 * - ProvideSubjectSpecificStudyTipsOutput - The return type for the provideSubjectSpecificStudyTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideSubjectSpecificStudyTipsInputSchema = z.object({
  subject: z.string().describe('The subject for which study tips are requested (e.g., Math, English, Science).'),
});
export type ProvideSubjectSpecificStudyTipsInput = z.infer<typeof ProvideSubjectSpecificStudyTipsInputSchema>;

const ProvideSubjectSpecificStudyTipsOutputSchema = z.object({
  studyTips: z.string().describe('Helpful study strategies and advice tailored to the specified subject.'),
});
export type ProvideSubjectSpecificStudyTipsOutput = z.infer<typeof ProvideSubjectSpecificStudyTipsOutputSchema>;

export async function provideSubjectSpecificStudyTips(input: ProvideSubjectSpecificStudyTipsInput): Promise<ProvideSubjectSpecificStudyTipsOutput> {
  return provideSubjectSpecificStudyTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideSubjectSpecificStudyTipsPrompt',
  input: {schema: ProvideSubjectSpecificStudyTipsInputSchema},
  output: {schema: ProvideSubjectSpecificStudyTipsOutputSchema},
  prompt: `You are an expert academic tutor. A student is studying {{subject}} and has requested study tips. Provide clear, concise, and effective study tips tailored to the subject. 

Make the study guide output most helpful and actionable, by referencing strategies that are effective for the subject matter.`,
});

const provideSubjectSpecificStudyTipsFlow = ai.defineFlow(
  {
    name: 'provideSubjectSpecificStudyTipsFlow',
    inputSchema: ProvideSubjectSpecificStudyTipsInputSchema,
    outputSchema: ProvideSubjectSpecificStudyTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
