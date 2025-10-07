'use server';

/**
 * @fileOverview AI-powered smart reply suggestions for chat messages.
 *
 * This file defines a Genkit flow that generates short, contextually relevant reply suggestions
 * based on an input message.
 *
 * @fileOverview
 * - generateSmartReplies - A function that generates smart replies for a given message.
 * - SmartRepliesInput - The input type for the generateSmartReplies function.
 * - SmartRepliesOutput - The output type for the generateSmartReplies function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartRepliesInputSchema = z.object({
  messageText: z.string().describe('The text of the message to generate smart replies for.'),
});
export type SmartRepliesInput = z.infer<typeof SmartRepliesInputSchema>;

const SmartRepliesOutputSchema = z.array(z.string()).describe(
  'An array of short, suggested replies to the input message.'
);
export type SmartRepliesOutput = z.infer<typeof SmartRepliesOutputSchema>;

/**
 * Generates smart reply suggestions for a given message.
 * @param input The input containing the message text.
 * @returns A promise that resolves to an array of smart reply suggestions.
 */
export async function generateSmartReplies(input: SmartRepliesInput): Promise<SmartRepliesOutput> {
  return smartRepliesFlow(input);
}

const smartRepliesPrompt = ai.definePrompt({
  name: 'smartRepliesPrompt',
  input: {schema: SmartRepliesInputSchema},
  output: {schema: SmartRepliesOutputSchema},
  prompt: `Based on the message: "{{messageText}}", suggest three very short, distinct, one-to-four-word replies. Return a JSON array of strings. Example: ["Okay", "Sounds good", "I\'m on my way"]`,
});

const smartRepliesFlow = ai.defineFlow(
  {
    name: 'smartRepliesFlow',
    inputSchema: SmartRepliesInputSchema,
    outputSchema: SmartRepliesOutputSchema,
  },
  async input => {
    const {output} = await smartRepliesPrompt(input);
    return output!;
  }
);
