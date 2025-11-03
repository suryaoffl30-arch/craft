import { Badge } from '@/components/ui/badge';
import { CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

export function RoleDetails({ role, companies }: { role: any, companies: any[] }) {
  if (!role) return null;

  const hiringCompanies = (companies || []).filter(c => c.topRoles?.includes(role.name));

  return (
    <div className="p-6">
      <CardTitle className="text-2xl font-headline mb-2">{role.name}</CardTitle>
      <CardDescription className="mb-4">Average Salary: {role.averageSalary}</CardDescription>
      <p className="text-sm text-muted-foreground mb-6">{role.description}</p>
      
      <div className="space-y-4">
        <div>
          <h3 className="font-semibold mb-2">Top Skills Required</h3>
          <div className="flex flex-wrap gap-2">
            {role.skills.map((skill: string) => (
              <Badge key={skill} variant="outline">{skill}</Badge>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Companies Hiring for this Role</h3>
          <div className="space-y-2">
            {hiringCompanies.map(company => (
              <div key={company.id} className="flex items-center gap-4 p-3 bg-secondary rounded-lg">
                <Image
                  src={company.logoUrl}
                  alt={`${company.name} logo`}
                  width={40}
                  height={40}
                  className="rounded-full"
                />
                <div>
                  <p className="font-semibold">{company.name}</p>
                  <p className="text-sm text-muted-foreground">{company.country}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
