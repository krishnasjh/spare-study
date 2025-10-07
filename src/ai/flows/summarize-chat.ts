// Summarizes a long chat history into clear, highlighted bullet points.

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeChatInputSchema = z.string().describe('The chat history to summarize.');
export type SummarizeChatInput = z.infer<typeof SummarizeChatInputSchema>;

const SummarizeChatOutputSchema = z.string().describe('A summary of the chat history in clear, highlighted bullet points.');
export type SummarizeChatOutput = z.infer<typeof SummarizeChatOutputSchema>;

export async function summarizeChat(chatHistory: SummarizeChatInput): Promise<SummarizeChatOutput> {
  return summarizeChatFlow(chatHistory);
}

const summarizeChatPrompt = ai.definePrompt({
  name: 'summarizeChatPrompt',
  input: {schema: SummarizeChatInputSchema},
  output: {schema: SummarizeChatOutputSchema},
  prompt: `Summarize the following chat conversation into clear, highlighted bullet points:\n\n{{{chatHistory}}}`,
});

const summarizeChatFlow = ai.defineFlow(
  {
    name: 'summarizeChatFlow',
    inputSchema: SummarizeChatInputSchema,
    outputSchema: SummarizeChatOutputSchema,
  },
  async chatHistory => {
    const {output} = await summarizeChatPrompt(chatHistory);
    return output!;
  }
);
