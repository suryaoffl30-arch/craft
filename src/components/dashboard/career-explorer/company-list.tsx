'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import Image from 'next/image';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ArrowUp, ArrowDown } from 'lucide-react';

export function CompanyList({ companies, onSelectCompany, selectedCompany }: { companies: any[], onSelectCompany: (company: any) => void, selectedCompany: any | null }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [countryFilter, setCountryFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' }>({ key: 'valuation', direction: 'desc' });

  const uniqueCountries = ['All', ...Array.from(new Set((companies || []).map(c => c.country)))];

  const sortedAndFilteredCompanies = (companies || [])
    .filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCountry = countryFilter === 'All' || company.country === countryFilter;
      return matchesSearch && matchesCountry;
    })
    .sort((a, b) => {
      let aValue = a[sortConfig.key];
      let bValue = b[sortConfig.key];

      if (typeof aValue === 'string' && sortConfig.key !== 'name') {
        aValue = Number(aValue.replace(/[^0-9.-]+/g, ''));
        bValue = Number(bValue.replace(/[^0-9.-]+/g, ''));
      }

      if (aValue < bValue) {
        return sortConfig.direction === 'asc' ? -1 : 1;
      }
      if (aValue > bValue) {
        return sortConfig.direction === 'asc' ? 1 : -1;
      }
      return 0;
    });
    
  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const SortButton = ({ sortKey, label }: { sortKey: string, label: string }) => (
    <Button variant="ghost" size="sm" onClick={() => handleSort(sortKey)}>
        {label}
        {sortConfig.key === sortKey && (
            sortConfig.direction === 'asc' ? <ArrowUp className="h-3 w-3 ml-1" /> : <ArrowDown className="h-3 w-3 ml-1" />
        )}
    </Button>
  );

  return (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <Input
          placeholder="Search companies..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <div className="flex gap-2 mt-2">
            <Select value={countryFilter} onValueChange={setCountryFilter}>
                <SelectTrigger className="w-full">
                    <SelectValue placeholder="Country" />
                </SelectTrigger>
                <SelectContent>
                    {uniqueCountries.map(country => <SelectItem key={country} value={country}>{country}</SelectItem>)}
                </SelectContent>
            </Select>
        </div>
         <div className="flex justify-between text-xs mt-2">
            <SortButton sortKey="name" label="Name" />
            <SortButton sortKey="marketCap" label="Valuation" />
            <SortButton sortKey="workforce" label="Employees" />
        </div>
      </div>
      <div className="flex-1">
        {sortedAndFilteredCompanies.map(company => (
          <Button
            key={company.id}
            variant={selectedCompany?.id === company.id ? 'secondary' : 'ghost'}
            className="w-full h-auto justify-start p-4 border-b rounded-none"
            onClick={() => onSelectCompany(company)}
          >
            <Image
              src={company.logoUrl}
              alt={`${company.name} logo`}
              width={40}
              height={40}
              className="rounded-full mr-4"
            />
            <div>
              <p className="font-semibold text-left">{company.name}</p>
              <p className="text-xs text-muted-foreground text-left">{company.category}</p>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
}
