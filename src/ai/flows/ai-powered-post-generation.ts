// src/ai/flows/ai-powered-post-generation.ts
'use server';
/**
 * @fileOverview AI-powered post generation flow.
 *
 * This file defines a Genkit flow that uses AI to generate engaging post content based on a user-provided topic.
 *
 * @remarks
 *   - The flow takes a topic as input and returns a generated post content.
 *   - It uses the `callOpenRouterAPI` function to call the AI model.
 *
 * @exports generateAIPost - A function to generate a post using AI based on the provided topic.
 * @exports AIPostInput - The input type for the generateAIPost function.
 * @exports AIPostOutput - The output type for the generateAIPost function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIPostInputSchema = z.object({
  topic: z.string().describe('The topic for which to generate the post.'),
});

export type AIPostInput = z.infer<typeof AIPostInputSchema>;

const AIPostOutputSchema = z.object({
  postContent: z.string().describe('The generated post content.'),
});

export type AIPostOutput = z.infer<typeof AIPostOutputSchema>;


export async function generateAIPost(input: AIPostInput): Promise<AIPostOutput> {
  return generateAIPostFlow(input);
}


const generateAIPostPrompt = ai.definePrompt({
  name: 'generateAIPostPrompt',
  input: {schema: AIPostInputSchema},
  output: {schema: AIPostOutputSchema},
  prompt: `Write a short, engaging social media post about "{{topic}}". Include a question to encourage comments. Do not use hashtags.`,
});

const generateAIPostFlow = ai.defineFlow(
  {
    name: 'generateAIPostFlow',
    inputSchema: AIPostInputSchema,
    outputSchema: AIPostOutputSchema,
  },
  async input => {
    const {output} = await generateAIPostPrompt(input);
    return output!;
  }
);
