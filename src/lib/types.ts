import { z } from 'zod';

export type Company = {
    id: string;
    rank: number;
    name: string;
    logoUrl: string;
    marketCap: string;
    price: string;
    workforce: string;
    country: string;
    category: 'Technology' | 'Finance' | 'Healthcare';
    description: string;
    topRoles: string[];
    requiredSkills: string[];
};
  
export type UserCompanyBookmark = {
    id: string;
    userId: string;
    companyId: string;
};

export const RoadmapItemSchema = z.object({
  week: z.number().describe('The week number in the roadmap.'),
  skill: z.string().describe('The skill to learn in this week.'),
  resourceLink: z.string().describe('A link to a resource for learning the skill.'),
  status: z
    .enum(['Pending', 'In Progress', 'Completed'])
    .describe('The status of the roadmap item.'),
});
export type RoadmapItem = z.infer<typeof RoadmapItemSchema>;
