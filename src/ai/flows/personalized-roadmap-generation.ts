'use server';

/**
 * @fileOverview A personalized roadmap generation AI agent.
 *
 * - generateRoadmap - A function that handles the generation of a personalized roadmap.
 * - GenerateRoadmapInput - The input type for the generateRoadmap function.
 * - GenerateRoadmapOutput - The return type for the generateRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRoadmapInputSchema = z.object({
  desiredRole: z.string().describe('The desired career role for the user.'),
  userSkills: z
    .array(z.string())
    .describe("A list of the user's current skills."),
  learningStyle: z
    .string()
    .optional()
    .describe(
      'The preferred learning style of the user (e.g., structured, fast-track).'
    ),
});
export type GenerateRoadmapInput = z.infer<typeof GenerateRoadmapInputSchema>;

export const RoadmapItemSchema = z.object({
  week: z.number().describe('The week number in the roadmap.'),
  skill: z.string().describe('The skill to learn in this week.'),
  resourceLink: z.string().describe('A link to a resource for learning the skill.'),
  status: z
    .enum(['Pending', 'In Progress', 'Completed'])
    .describe('The status of the roadmap item.'),
});
export type RoadmapItem = z.infer<typeof RoadmapItemSchema>;


const GenerateRoadmapOutputSchema = z.object({
  roadmap: z.array(RoadmapItemSchema).describe('The generated personalized roadmap.'),
});
export type GenerateRoadmapOutput = z.infer<typeof GenerateRoadmapOutputSchema>;

export async function generateRoadmap(
  input: GenerateRoadmapInput
): Promise<GenerateRoadmapOutput> {
  return generateRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRoadmapPrompt',
  input: {schema: GenerateRoadmapInputSchema},
  output: {schema: GenerateRoadmapOutputSchema},
  prompt: `You are an AI career assistant that generates personalized roadmaps for users based on their desired role, current skills, and learning style.\n\nDesired Role: {{{desiredRole}}}\nCurrent Skills: {{#if userSkills}}{{#each userSkills}}- {{{this}}}\n{{/each}}{{else}}None{{/if}}\nLearning Style: {{{learningStyle}}}\n\nGenerate a roadmap with a list of skills to learn, resources, and status for each week. The roadmap should be tailored to the user's current skills and learning style, focusing on closing the skill gap for the desired role.  Each skill is a card that has a status (Pending, In Progress, Completed). By default, all generated items should have a status of "Pending".\n\nOutput the result in JSON format. Make sure it is valid JSON.
\nExample:\n{
  "roadmap": [
    {
      "week": 1,
      "skill": "Learn HTML",
      "resourceLink": "https://www.example.com/html",
      "status": "Pending"
    },
    {
      "week": 2,
      "skill": "Learn CSS",
      "resourceLink": "https://www.example.com/css",
      "status": "Pending"
    }
  ]
}`,
});

const generateRoadmapFlow = ai.defineFlow(
  {
    name: 'generateRoadmapFlow',
    inputSchema: GenerateRoadmapInputSchema,
    outputSchema: GenerateRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
