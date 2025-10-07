// src/ai/flows/handle-ai-admin-command.ts
'use server';

/**
 * @fileOverview An AI agent to handle admin commands for SpareSpark.
 *
 * - handleAIAdminCommand - A function that handles the AI admin command execution.
 * - AIAdminCommandInput - The input type for the handleAIAdminCommand function.
 * - AIAdminCommandOutput - The return type for the handleAIAdminCommand function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIAdminCommandInputSchema = z.object({
  command: z.string().describe('The AI admin command to execute.'),
});
export type AIAdminCommandInput = z.infer<typeof AIAdminCommandInputSchema>;

const AIAdminCommandOutputSchema = z.object({
  result: z.string().describe('The result of the AI admin command execution.'),
});
export type AIAdminCommandOutput = z.infer<typeof AIAdminCommandOutputSchema>;

export async function handleAIAdminCommand(input: AIAdminCommandInput): Promise<AIAdminCommandOutput> {
  return handleAIAdminCommandFlow(input);
}

const prompt = ai.definePrompt({
  name: 'handleAIAdminCommandPrompt',
  input: {schema: AIAdminCommandInputSchema},
  output: {schema: AIAdminCommandOutputSchema},
  prompt: `You are an AI assistant helping an admin manage a social media application.
  You will receive commands from the admin, and execute them.
  The application is called SpareSpark.

  The only commands you can handle are:
  - create_interesting_post [topic]: Creates an engaging post with high probability of getting liked, based on a given topic.

  If the command is not recognized, you should return an error message.

  The command is: {{{command}}}
  `,
});

const handleAIAdminCommandFlow = ai.defineFlow(
  {
    name: 'handleAIAdminCommandFlow',
    inputSchema: AIAdminCommandInputSchema,
    outputSchema: AIAdminCommandOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
