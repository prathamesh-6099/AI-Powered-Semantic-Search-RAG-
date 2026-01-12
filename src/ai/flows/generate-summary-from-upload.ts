'use server';
/**
 * @fileOverview This file defines a Genkit flow for summarizing uploaded text documents.
 *
 * - generateSummaryFromUpload - A function that handles the summarization process.
 * - GenerateSummaryFromUploadInput - The input type for the generateSummaryFromUpload function.
 * - GenerateSummaryFromUploadOutput - The return type for the generateSummaryFromUpload function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSummaryFromUploadInputSchema = z.object({
  documentText: z
    .string()
    .describe('The text content of the document to be summarized.'),
});
export type GenerateSummaryFromUploadInput = z.infer<
  typeof GenerateSummaryFromUploadInputSchema
>;

const GenerateSummaryFromUploadOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the document.'),
});
export type GenerateSummaryFromUploadOutput = z.infer<
  typeof GenerateSummaryFromUploadOutputSchema
>;

export async function generateSummaryFromUpload(
  input: GenerateSummaryFromUploadInput
): Promise<GenerateSummaryFromUploadOutput> {
  return generateSummaryFromUploadFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSummaryFromUploadPrompt',
  input: {schema: GenerateSummaryFromUploadInputSchema},
  output: {schema: GenerateSummaryFromUploadOutputSchema},
  prompt: `Summarize the following document:

{{{documentText}}}`,
});

const generateSummaryFromUploadFlow = ai.defineFlow(
  {
    name: 'generateSummaryFromUploadFlow',
    inputSchema: GenerateSummaryFromUploadInputSchema,
    outputSchema: GenerateSummaryFromUploadOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
