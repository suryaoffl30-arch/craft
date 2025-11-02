'use client';
import { Star } from 'lucide-react';
import { companies, Company } from '@/lib/data';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '../ui/button';
import { useState } from 'react';

const getLogoUrl = (logoId: string) => {
  return PlaceHolderImages.find(img => img.id === logoId)?.imageUrl || '';
};

export default function CompanyRankings() {
  const [bookmarked, setBookmarked] = useState<number[]>([]);

  const toggleBookmark = (rank: number) => {
    setBookmarked(prev =>
      prev.includes(rank)
        ? prev.filter(r => r !== rank)
        : [...prev, rank]
    );
  };

  // Filter for user's industry (e.g., Technology)
  const userIndustry: Company['category'] = 'Technology';
  const filteredCompanies = companies.filter(c => c.category === userIndustry);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          Company Rankings (Personalized for {userIndustry})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Rank</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Market Cap</TableHead>
              <TableHead>Workforce</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Bookmark</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCompanies.map(company => (
              <TableRow key={company.rank}>
                <TableCell className="font-medium">{company.rank}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      src={getLogoUrl(company.logo)}
                      alt={`${company.name} logo`}
                      width={32}
                      height={32}
                      className="rounded-full"
                      data-ai-hint="logo"
                    />
                    <span className="font-semibold">{company.name}</span>
                  </div>
                </TableCell>
                <TableCell>{company.marketCap}</TableCell>
                <TableCell>{company.workforce}</TableCell>
                <TableCell>{company.country}</TableCell>
                <TableCell>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => toggleBookmark(company.rank)}
                  >
                    <Star
                      className={`h-5 w-5 ${
                        bookmarked.includes(company.rank)
                          ? 'text-yellow-400 fill-current'
                          : 'text-muted-foreground'
                      }`}
                    />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
