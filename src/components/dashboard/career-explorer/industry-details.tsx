import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';

export function IndustryDetails({ industry, companies }: { industry: any, companies: any[] }) {
  if (!industry) return null;

  const industryCompanies = (companies || []).filter(c => c.category === industry.name);

  return (
    <div className="p-6">
      <CardTitle className="text-2xl font-headline mb-2">{industry.name}</CardTitle>
      <CardDescription className="mb-6">{industry.description}</CardDescription>
      
      <div className="space-y-4">
        <h3 className="font-semibold">Top Companies in {industry.name}</h3>
        {industryCompanies.map(company => (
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
  );
}
