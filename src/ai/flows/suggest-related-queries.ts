'use server';

/**
 * @fileOverview A flow for suggesting related queries based on an initial search query.
 *
 * - suggestRelatedQueries - A function that takes an initial search query and returns a list of suggested related queries.
 * - SuggestRelatedQueriesInput - The input type for the suggestRelatedQueries function.
 * - SuggestRelatedQueriesOutput - The return type for the suggestRelatedQueries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestRelatedQueriesInputSchema = z.object({
  query: z.string().describe('The initial search query.'),
});
export type SuggestRelatedQueriesInput = z.infer<typeof SuggestRelatedQueriesInputSchema>;

const SuggestRelatedQueriesOutputSchema = z.object({
  relatedQueries: z.array(z.string()).describe('A list of suggested related queries.'),
});
export type SuggestRelatedQueriesOutput = z.infer<typeof SuggestRelatedQueriesOutputSchema>;

export async function suggestRelatedQueries(input: SuggestRelatedQueriesInput): Promise<SuggestRelatedQueriesOutput> {
  return suggestRelatedQueriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestRelatedQueriesPrompt',
  input: {schema: SuggestRelatedQueriesInputSchema},
  output: {schema: SuggestRelatedQueriesOutputSchema},
  prompt: `You are an AI assistant that suggests related search queries based on an initial query.\n\n  Suggest 5 related queries based on the following search query:\n  {{query}}\n\n  Output the related queries as a JSON array of strings.\n  Do not include the original search query in the list of related queries.\n  Make sure the queries are relevant and helpful to the user.`,
});

const suggestRelatedQueriesFlow = ai.defineFlow(
  {
    name: 'suggestRelatedQueriesFlow',
    inputSchema: SuggestRelatedQueriesInputSchema,
    outputSchema: SuggestRelatedQueriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
