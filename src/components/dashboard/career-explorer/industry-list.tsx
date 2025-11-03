'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';

export function IndustryList({ industries, onSelectIndustry, selectedIndustry }: { industries: any[], onSelectIndustry: (industry: any) => void, selectedIndustry: any | null }) {
  return (
    <div className="p-4">
      <h3 className="font-semibold text-lg mb-2 px-2">Industries</h3>
      <div className="space-y-1">
        {industries.map(industry => (
          <Button
            key={industry.id}
            variant={selectedIndustry?.id === industry.id ? 'secondary' : 'ghost'}
            className="w-full justify-start"
            onClick={() => onSelectIndustry(industry)}
          >
            {industry.name}
          </Button>
        ))}
      </div>
    </div>
  );
}
