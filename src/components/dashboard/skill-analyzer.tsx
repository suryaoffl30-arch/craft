'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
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
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { Progress } from '../ui/progress';
import { generateRoadmap, GenerateRoadmapOutput, RoadmapItem } from '@/ai/flows/personalized-roadmap-generation';

const allSkills = ["React", "Node.js", "Python", "AWS", "Machine Learning", "SQL", "Tableau", "Figma", "JavaScript", "Go", "Qiskit"];
const roleSkills: { [key: string]: string[] } = {
    "Software Engineer": ["React", "Node.js", "Python", "AWS", "Docker"],
    "Data Analyst": ["SQL", "Python", "Tableau", "Excel", "R"],
};


export default function SkillAnalyzer() {
  const [role, setRole] = useState('');
  const [userSkills, setUserSkills] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState('');
  const [analysis, setAnalysis] = useState<{ missing: string[], score: number } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const addSkill = () => {
    if (currentSkill && !userSkills.includes(currentSkill)) {
      setUserSkills([...userSkills, currentSkill]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setUserSkills(userSkills.filter(skill => skill !== skillToRemove));
  };

  const handleAnalyze = () => {
    if (!role) return;
    const required = roleSkills[role] || [];
    const missing = required.filter(s => !userSkills.includes(s));
    const score = Math.round(((required.length - missing.length) / required.length) * 100);
    setAnalysis({ missing, score });
  };
  
  const handleGenerateRoadmap = async () => {
    if (!role) return;
    setIsLoading(true);
    try {
        const roadmapData = await generateRoadmap({ desiredRole: role, userSkills });
        // Here you would typically pass this data to another component or state management
        console.log("Generated Roadmap:", roadmapData);
        alert("Roadmap generated successfully! Check the Roadmap widget.");
    } catch(error) {
        console.error("Failed to generate roadmap:", error);
        alert("Failed to generate roadmap. Please try again.");
    } finally {
        setIsLoading(false);
    }
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Skill Gap Analyzer</CardTitle>
        <CardDescription>
          See how your skills stack up for your dream job.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
            <div className='space-y-2'>
                <label className="text-sm font-medium">1. Select Desired Role</label>
                <Select onValueChange={setRole} value={role}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent>
                        {Object.keys(roleSkills).map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                    </SelectContent>
                </Select>
            </div>
            <div className='space-y-2'>
                <label className="text-sm font-medium">2. Enter Your Skills</label>
                <div className="flex gap-2">
                    <Input
                        placeholder="e.g., React"
                        value={currentSkill}
                        onChange={(e) => setCurrentSkill(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <Button onClick={addSkill}>Add</Button>
                </div>
            </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {userSkills.map(skill => (
            <Badge key={skill} variant="secondary" className="text-base">
              {skill}
              <button onClick={() => removeSkill(skill)} className="ml-2">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
        <div>
            <Button onClick={handleAnalyze} disabled={!role || userSkills.length === 0} className="w-full md:w-auto">3. Analyze</Button>
        </div>
        {analysis && (
            <div className="space-y-4 pt-4 border-t">
                <h3 className="font-semibold">Analysis Result</h3>
                <div className="space-y-2">
                    <div className="flex justify-between items-center mb-1">
                        <p className="text-sm font-medium">Readiness Score</p>
                        <p className="text-sm font-bold text-primary">{analysis.score}%</p>
                    </div>
                    <Progress value={analysis.score} />
                </div>
                <div>
                    <h4 className="font-medium text-sm mb-2">Missing Skills:</h4>
                    <div className="flex flex-wrap gap-2">
                        {analysis.missing.length > 0 ? (
                            analysis.missing.map(skill => (
                                <Badge key={skill} variant="destructive">{skill}</Badge>
                            ))
                        ) : (
                            <p className="text-sm text-green-600">You have all the required skills!</p>
                        )}
                    </div>
                </div>
                <Button onClick={handleGenerateRoadmap} disabled={isLoading} className="w-full md:w-auto">
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Generate Roadmap
                </Button>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
