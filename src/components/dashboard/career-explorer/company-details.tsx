import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export function CompanyDetails({ company, roles }: { company: any, roles: any[] }) {
  if (!company) return null;

  const relevantRoles = roles.filter(role => company.topRoles?.includes(role.name));

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <Image
          src={company.logoUrl}
          alt={`${company.name} logo`}
          width={64}
          height={64}
          className="rounded-full"
        />
        <div>
          <CardTitle className="text-2xl font-headline">{company.name}</CardTitle>
          <p className="text-sm text-muted-foreground">{company.category} - {company.country}</p>
        </div>
      </div>

      <div className="space-y-6">
        <div>
          <h3 className="font-semibold mb-2">About</h3>
          <p className="text-sm text-muted-foreground">{company.description}</p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground">Market Cap</p>
                <p className="font-semibold">{company.marketCap}</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground">Annual Revenue</p>
                <p className="font-semibold">{company.price}</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground">Workforce</p>
                <p className="font-semibold">{company.workforce}</p>
            </div>
            <div className="p-3 bg-secondary rounded-lg">
                <p className="text-xs text-muted-foreground">Countries</p>
                <p className="font-semibold">{company.countryPresence || 1}</p>
            </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Top Roles</h3>
          <div className="space-y-2">
            {relevantRoles.map((role: any) => (
              <div key={role.name} className="p-3 bg-secondary rounded-lg">
                <p className="font-semibold">{role.name}</p>
                <p className="text-xs text-primary">{role.averageSalary}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Required Skills</h3>
          <div className="flex flex-wrap gap-2">
            {company.requiredSkills?.map((skill: string) => (
              <Badge key={skill} variant="outline">{skill}</Badge>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
