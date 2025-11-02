'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  CheckCircle,
  Circle,
  ExternalLink,
  Loader2,
  Rocket,
  RotateCw,
} from 'lucide-react';
import { useState } from 'react';
import { type RoadmapItem, generateRoadmap } from '@/ai/flows/personalized-roadmap-generation';

const initialRoadmap: RoadmapItem[] = [
    { week: 1, skill: "Learn HTML Basics", resourceLink: "https://developer.mozilla.org/en-US/docs/Web/HTML", status: "Pending"},
    { week: 2, skill: "Understand CSS & Flexbox", resourceLink: "https://css-tricks.com/guides/flexbox/", status: "Pending"},
    { week: 3, skill: "JavaScript Fundamentals", resourceLink: "https://javascript.info/", status: "Pending"},
];

export default function Roadmap() {
  const [roadmap, setRoadmap] = useState<RoadmapItem[]>(initialRoadmap);
  const [learningStyle, setLearningStyle] = useState('structured');
  const [isLoading, setIsLoading] = useState(false);

  const toggleStatus = (week: number) => {
    setRoadmap(
      roadmap.map(item => {
        if (item.week === week) {
          const newStatus =
            item.status === 'Pending'
              ? 'In Progress'
              : item.status === 'In Progress'
              ? 'Completed'
              : 'Pending';
          return { ...item, status: newStatus };
        }
        return item;
      })
    );
  };
  
  const handleRegenerate = async () => {
      // This is a placeholder for actual user data
      const desiredRole = "Frontend Developer";
      const userSkills = ["HTML", "CSS"];
      
      setIsLoading(true);
      try {
          const result = await generateRoadmap({ desiredRole, userSkills, learningStyle });
          setRoadmap(result.roadmap);
      } catch (error) {
          console.error("Failed to regenerate roadmap:", error);
      } finally {
          setIsLoading(false);
      }
  };

  const getStatusIcon = (status: RoadmapItem['status']) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'In Progress':
        return <Loader2 className="h-5 w-5 animate-spin text-blue-500" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Rocket /> Personalized Roadmap
          </CardTitle>
          <CardDescription>Your AI-generated path to success.</CardDescription>
        </div>
        <div className='flex items-center gap-2'>
        <Select value={learningStyle} onValueChange={setLearningStyle}>
            <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Learning Style" />
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="structured">Structured</SelectItem>
                <SelectItem value="fast-track">Fast-Track</SelectItem>
                <SelectItem value="project-based">Project-Based</SelectItem>
            </SelectContent>
        </Select>
          <Button variant="outline" size="icon" onClick={handleRegenerate} disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RotateCw className="h-4 w-4" />}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {roadmap.map(item => (
            <div
              key={item.week}
              className={`p-4 rounded-lg flex items-center gap-4 transition-all ${
                item.status === 'Completed' ? 'bg-green-500/10' : 'bg-secondary'
              }`}
            >
              <div className="font-bold text-primary">W{item.week}</div>
              <div className="flex-1">
                <p
                  className={`font-semibold ${
                    item.status === 'Completed' ? 'line-through text-muted-foreground' : ''
                  }`}
                >
                  {item.skill}
                </p>
                <a
                  href={item.resourceLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-muted-foreground hover:text-primary flex items-center gap-1"
                >
                  Resource <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toggleStatus(item.week)}
              >
                {getStatusIcon(item.status)}
              </Button>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
