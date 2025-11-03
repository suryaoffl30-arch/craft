'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useFirestore } from '@/firebase';
import { doc, writeBatch } from 'firebase/firestore';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import companySeedData from '@/lib/company-seed-data.json';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function DataManagementCard() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSeedData = async () => {
    setIsLoading(true);
    try {
      const batch = writeBatch(firestore);
      const companies = Array.isArray(companySeedData) 
        ? companySeedData 
        : (companySeedData as any).companies || [];

      if (!companies || companies.length === 0) {
        throw new Error("No company data found or the JSON format is incorrect.");
      }
      
      companies.forEach((company: any) => {
        const id = company.id || `${company.name.toLowerCase().replace(/\s+/g, '-')}-${company.Rank}`;
        const companyRef = doc(firestore, 'companies', id);
        batch.set(companyRef, { ...company, id });
      });
      await batch.commit();
      toast({
        title: 'Data Seeded',
        description: `${companies.length} companies have been uploaded to Firestore.`,
      });
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Error Seeding Data',
        description: error.message || 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Management</CardTitle>
        <CardDescription>
          Manage the application's data. This is a one-time operation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Alert>
          <AlertTitle>Warning!</AlertTitle>
          <AlertDescription>
            This will overwrite the existing companies data in Firestore with
            the data from `src/lib/company-seed-data.json`.
          </AlertDescription>
        </Alert>
        <Button onClick={handleSeedData} disabled={isLoading} className="mt-4">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          Seed Company Data
        </Button>
      </CardContent>
    </Card>
  );
}

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Settings</CardTitle>
          <CardDescription>Manage your application settings.</CardDescription>
        </CardHeader>
        <CardContent>
          {/* Future settings can be added here */}
        </CardContent>
      </Card>
      <DataManagementCard />
    </div>
  );
}
