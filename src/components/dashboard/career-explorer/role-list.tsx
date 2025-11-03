'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export function RoleList({ roles, onSelectRole, selectedRole }: { roles: any[], onSelectRole: (role: any) => void, selectedRole: any | null }) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRoles = roles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <Input
          placeholder="Search roles..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="flex-1">
        {filteredRoles.map(role => (
          <Button
            key={role.id}
            variant={selectedRole?.id === role.id ? 'secondary' : 'ghost'}
            className="w-full h-auto justify-start p-4 border-b rounded-none"
            onClick={() => onSelectRole(role)}
          >
            <div>
                <p className="font-semibold text-left">{role.name}</p>
                <p className="text-xs text-muted-foreground text-left">{role.averageSalary}</p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
