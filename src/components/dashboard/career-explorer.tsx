'use client';
import { useState } from 'react';
import { careerRoles } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { companies } from '@/lib/data';

const CareerExplorer = () => {
  const [selectedRole, setSelectedRole] = useState(careerRoles[0]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      <Card className="md:col-span-1">
        <CardHeader>
          <CardTitle>Explore Roles</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {careerRoles.map(role => (
            <Button
              key={role.title}
              variant={selectedRole.title === role.title ? 'secondary' : 'ghost'}
              className="w-full justify-start"
              onClick={() => setSelectedRole(role)}
            >
              {role.title}
            </Button>
          ))}
        </CardContent>
      </Card>
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>{selectedRole.title}</CardTitle>
          <CardDescription>Average Salary: {selectedRole.salaryRange}</CardDescription>
        </CardHeader>
        <CardContent>
          <div>
            <h4 className="font-semibold mb-2">Top Skills Required:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedRole.topSkills.map(skill => (
                <Badge key={skill} variant="outline">{skill}</Badge>
              ))}
            </div>
          </div>
          <div className="mt-6">
            <h4 className="font-semibold mb-2">Companies Hiring:</h4>
            <div className="space-y-2">
              {selectedRole.trendingCompanies.map(companyName => {
                const company = companies.find(c => c.name === companyName);
                return company ? (
                    <div key={companyName} className="p-3 bg-secondary rounded-md">
                        <p className="font-semibold">{company.name}</p>
                        <p className="text-sm text-muted-foreground">{company.category} - {company.country}</p>
                    </div>
                ) : null;
              })}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CareerExplorer;
