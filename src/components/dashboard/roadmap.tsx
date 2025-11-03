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
import {
  generateRoadmap,
} from '@/ai/flows/personalized-roadmap-generation';
import {
  useAuth,
  useFirestore,
  useCollection,
  useMemoFirebase,
} from '@/firebase';
import {
  collection,
  doc,
  writeBatch,
  query,
  getDocs,
  updateDoc,
} from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';

type RoadmapItem = {
  id: string;
  week: number;
  skill: string;
  resourceLink: string;
  status: 'Pending' | 'In Progress' | 'Completed';
};

export default function Roadmap() {
  const [learningStyle, setLearningStyle] = useState('structured');
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const firestore = useFirestore();
  const { toast } = useToast();

  const roadmapQuery = useMemoFirebase(
    () => (user ? collection(firestore, `users/${user.uid}/roadmapItems`) : null),
    [firestore, user]
  );
  const { data: roadmap, isLoading: roadmapLoading } =
    useCollection<RoadmapItem>(roadmapQuery);

  const toggleStatus = async (item: RoadmapItem) => {
    if (!user) return;
    const newStatus =
      item.status === 'Pending'
        ? 'In Progress'
        : item.status === 'In Progress'
        ? 'Completed'
        : 'Pending';

    const itemRef = doc(
      firestore,
      `users/${user.uid}/roadmapItems`,
      item.id
    );
    await updateDoc(itemRef, { status: newStatus });
  };

  const handleRegenerate = async () => {
    // This should ideally get the desired role and skills from the user's profile
    const desiredRole = 'Frontend Developer';
    const userSkills = ['HTML', 'CSS'];

    if (!user) return;

    setIsLoading(true);
    try {
      const result = await generateRoadmap({
        desiredRole,
        userSkills,
        learningStyle,
      });

      const roadmapRef = collection(firestore, `users/${user.uid}/roadmapItems`);

      const existingItemsQuery = query(roadmapRef);
      const existingItemsSnapshot = await getDocs(existingItemsQuery);
      const deleteBatch = writeBatch(firestore);
      existingItemsSnapshot.forEach(doc => {
        deleteBatch.delete(doc.ref);
      });
      await deleteBatch.commit();

      const addBatch = writeBatch(firestore);
      result.roadmap.forEach(item => {
        const newItemRef = doc(roadmapRef);
        addBatch.set(newItemRef, {
          ...item,
          id: newItemRef.id,
          userId: user.uid,
        });
      });
      await addBatch.commit();

      toast({
        title: 'Roadmap Regenerated!',
        description: 'Your new personalized roadmap has been saved.',
      });
    } catch (error) {
      console.error('Failed to regenerate roadmap:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description:
          'Failed to regenerate or save the roadmap. Please try again.',
      });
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

  const sortedRoadmap = roadmap ? [...roadmap].sort((a, b) => a.week - b.week) : [];


  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="font-headline text-2xl flex items-center gap-2">
            <Rocket /> Personalized Roadmap
          </CardTitle>
          <CardDescription>Your AI-generated path to success.</CardDescription>
        </div>
        <div className="flex items-center gap-2">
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
          <Button
            variant="outline"
            size="icon"
            onClick={handleRegenerate}
            disabled={isLoading}
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <RotateCw className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {roadmapLoading ? (
            <div className='flex justify-center items-center h-40'>
                <Loader2 className='h-8 w-8 animate-spin text-primary' />
            </div>
        ) : (
            <div className="space-y-4">
            {sortedRoadmap.length > 0 ? (
                sortedRoadmap.map(item => (
                <div
                    key={item.id}
                    className={`p-4 rounded-lg flex items-center gap-4 transition-all ${
                    item.status === 'Completed'
                        ? 'bg-green-500/10'
                        : 'bg-secondary'
                    }`}
                >
                    <div className="font-bold text-primary">W{item.week}</div>
                    <div className="flex-1">
                    <p
                        className={`font-semibold ${
                        item.status === 'Completed'
                            ? 'line-through text-muted-foreground'
                            : ''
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
                    onClick={() => toggleStatus(item)}
                    >
                    {getStatusIcon(item.status)}
                    </Button>
                </div>
                ))
            ) : (
                <div className="text-center text-muted-foreground py-8">
                    <p>No roadmap generated yet.</p>
                    <p>Go to the Skill Analyzer to create one!</p>
                </div>
            )}
            </div>
        )}
      </CardContent>
    </Card>
  );
}
