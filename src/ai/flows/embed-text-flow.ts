'use server';

/**
 * @fileOverview A Genkit flow for embedding text.
 *
 * - embedText - A function that takes text and returns its embedding.
 * - EmbedTextInput - The input type for the embedText function.
 * - EmbedTextOutput - The return type for the embedText function (a number array).
 */

import { ai } from '@/ai/genkit';
import { embed } from 'genkit';
import { z } from 'genkit';

const EmbedTextInputSchema = z.object({
  text: z.string().describe('The text to embed.'),
});
export type EmbedTextInput = z.infer<typeof EmbedTextInputSchema>;

export type EmbedTextOutput = number[];

export async function embedText(input: EmbedTextInput): Promise<EmbedTextOutput> {
  return embedTextFlow(input);
}

const embedTextFlow = ai.defineFlow(
  {
    name: 'embedTextFlow',
    inputSchema: EmbedTextInputSchema,
    outputSchema: z.array(z.number()),
  },
  async (input) => {
    const { embedding } = await embed({
      embedder: 'text-embedding-004',
      content: input.text,
    });
    return embedding;
  }
);
