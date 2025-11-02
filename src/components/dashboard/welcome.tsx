import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export default function Welcome() {
  const readinessScore = 70;
  const motivationalTips = [
    "The secret of getting ahead is getting started.",
    "Believe you can and you're halfway there.",
    "The future belongs to those who believe in the beauty of their dreams.",
  ];
  const tip = motivationalTips[Math.floor(Math.random() * motivationalTips.length)];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Hi, Alex 👋 Here’s your current readiness snapshot.
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center mb-2">
                <p className="text-sm font-medium">Readiness Score</p>
                <p className="text-sm font-bold text-primary">{readinessScore}%</p>
            </div>
            <Progress value={readinessScore} />
          </div>
          <p className="text-sm text-muted-foreground italic">
            "{tip}"
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
