'use client';
import { Star } from 'lucide-react';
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
import { useAuth, useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where, doc, deleteDoc, addDoc } from 'firebase/firestore';
import { Company } from '@/lib/types';
import { WithId } from '@/firebase/firestore/use-collection';

const getLogoUrl = (logoId: string) => {
  return PlaceHolderImages.find(img => img.id === logoId)?.imageUrl || '';
};

export default function CompanyRankings() {
  const firestore = useFirestore();
  const { user } = useAuth();
  
  const companiesQuery = useMemoFirebase(() => collection(firestore, 'companies'), [firestore]);
  const { data: companies, isLoading: companiesLoading } = useCollection<Company>(companiesQuery);

  const bookmarksQuery = useMemoFirebase(() => user ? query(collection(firestore, `users/${user.uid}/companyBookmarks`)) : null, [firestore, user]);
  const { data: bookmarks, isLoading: bookmarksLoading } = useCollection(bookmarksQuery);

  const bookmarkedCompanyIds = bookmarks?.map(b => b.companyId) || [];

  const toggleBookmark = (company: WithId<Company>) => {
    if (!user) return;
    const bookmarkRef = collection(firestore, `users/${user.uid}/companyBookmarks`);
    const existingBookmark = bookmarks?.find(b => b.companyId === company.id);

    if (existingBookmark) {
      const bookmarkDocRef = doc(firestore, `users/${user.uid}/companyBookmarks`, existingBookmark.id);
      deleteDoc(bookmarkDocRef);
    } else {
      addDoc(bookmarkRef, {
        userId: user.uid,
        companyId: company.id,
      });
    }
  };

  if (companiesLoading || bookmarksLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">
            Company Rankings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div>Loading companies...</div>
        </CardContent>
      </Card>
    );
  }
  
  const userIndustry = 'Technology'; // This could be dynamic based on user profile
  const filteredCompanies = companies?.filter(c => c.category === userIndustry) || [];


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
              <TableRow key={company.id}>
                <TableCell className="font-medium">{company.rank}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Image
                      src={getLogoUrl(company.logoUrl as string)}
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
                    onClick={() => toggleBookmark(company)}
                  >
                    <Star
                      className={`h-5 w-5 ${
                        bookmarkedCompanyIds.includes(company.id)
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
