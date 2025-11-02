'use server';

/**
 * @fileOverview This file defines the AI Career Assistant flow, which allows users to ask questions
 * and receive personalized suggestions and advice related to skills, roadmaps, and career paths.
 *
 * - aiCareerAssistant - A function that handles the career assistant process.
 * - AiCareerAssistantInput - The input type for the aiCareerAssistant function.
 * - AiCareerAssistantOutput - The return type for the aiCareerAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiCareerAssistantInputSchema = z.object({
  query: z.string().describe('The user query about skills, roadmaps, or career paths.'),
});
export type AiCareerAssistantInput = z.infer<typeof AiCareerAssistantInputSchema>;

const AiCareerAssistantOutputSchema = z.object({
  response: z.string().describe('The personalized response from the AI career assistant.'),
});
export type AiCareerAssistantOutput = z.infer<typeof AiCareerAssistantOutputSchema>;

export async function aiCareerAssistant(input: AiCareerAssistantInput): Promise<AiCareerAssistantOutput> {
  return aiCareerAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiCareerAssistantPrompt',
  input: {schema: AiCareerAssistantInputSchema},
  output: {schema: AiCareerAssistantOutputSchema},
  prompt: `You are a helpful AI career assistant that provides personalized suggestions and advice related to skills, roadmaps, and career paths.

  User Query: {{{query}}}

  Please provide a helpful and informative response based on the user's query.
  Consider the user's potential career goals and current skillset when crafting your response.
`,
});

const aiCareerAssistantFlow = ai.defineFlow(
  {
    name: 'aiCareerAssistantFlow',
    inputSchema: AiCareerAssistantInputSchema,
    outputSchema: AiCareerAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
