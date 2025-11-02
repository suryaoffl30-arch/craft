import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { careerRoles } from '@/lib/data';

export default function CareerExplorer() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Career Role Explorer</CardTitle>
        <CardDescription>Discover new career paths and opportunities.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {careerRoles.map(role => (
          <div key={role.title} className="p-4 rounded-lg bg-secondary group relative overflow-hidden">
            <div className="transition-transform duration-500 group-hover:-translate-y-[110%]">
              <h4 className="font-semibold">{role.title}</h4>
              <p className="text-sm text-primary">{role.salaryRange}</p>
            </div>
            <div className="absolute top-0 left-0 w-full h-full p-4 bg-secondary translate-y-full transition-transform duration-500 group-hover:translate-y-0 flex flex-col justify-between">
              <div>
                <h5 className="font-semibold text-sm">Top 5 Skills:</h5>
                <div className="flex flex-wrap gap-1 mt-1">
                  {role.topSkills.map(skill => (
                    <Badge key={skill} variant="outline" className="text-xs">{skill}</Badge>
                  ))}
                </div>
              </div>
              <Button size="sm" className="w-full mt-2">Analyze This Role</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
