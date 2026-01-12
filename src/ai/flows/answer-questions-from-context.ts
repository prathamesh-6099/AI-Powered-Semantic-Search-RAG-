'use server';

/**
 * @fileOverview Implements the RAG flow to answer questions based on context from Firestore.
 *
 * - answerQuestionsFromContext - A function that takes a question as input and returns an answer.
 * - AnswerQuestionsFromContextInput - The input type for the answerQuestionsFromContext function.
 * - AnswerQuestionsFromContextOutput - The return type for the answerQuestionsFromContext function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerQuestionsFromContextInputSchema = z.object({
  question: z.string().describe('The question to answer based on the context.'),
  context: z.string().describe('The context from the knowledge base.'),
});
export type AnswerQuestionsFromContextInput = z.infer<typeof AnswerQuestionsFromContextInputSchema>;

const AnswerQuestionsFromContextOutputSchema = z.object({
  answer: z.string().describe('The answer to the question based on the context.'),
});
export type AnswerQuestionsFromContextOutput = z.infer<typeof AnswerQuestionsFromContextOutputSchema>;

export async function answerQuestionsFromContext(input: AnswerQuestionsFromContextInput): Promise<AnswerQuestionsFromContextOutput> {
  return answerQuestionsFromContextFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerQuestionsFromContextPrompt',
  input: {
    schema: z.object({
      question: z.string(),
      context: z.string(),
    }),
  },
  output: {
    schema: AnswerQuestionsFromContextOutputSchema,
  },
  prompt: `Answer the question based on the context provided.\n\nQuestion: {{{question}}}\n\nContext: {{{context}}}`,
});

const answerQuestionsFromContextFlow = ai.defineFlow(
  {
    name: 'answerQuestionsFromContextFlow',
    inputSchema: AnswerQuestionsFromContextInputSchema,
    outputSchema: AnswerQuestionsFromContextOutputSchema,
  },
  async input => {
    const {output} = await prompt({
      question: input.question,
      context: input.context,
    });
    return output!;
  }
);
