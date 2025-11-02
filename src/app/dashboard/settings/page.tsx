'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useUser, useFirestore, useMemoFirebase } from '@/firebase';
import { doc, writeBatch, updateDoc } from 'firebase/firestore';
import { useDocumentData } from 'react-firebase-hooks/firestore';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { Loader2 } from 'lucide-react';
import companySeedData from '@/lib/company-seed-data.json';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Textarea } from '@/components/ui/textarea';

const experienceSchema = z.object({
  companyName: z.string().optional(),
  role: z.string().optional(),
  introduction: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

const internshipSchema = z.object({
  companyName: z.string().optional(),
  role: z.string().optional(),
  introduction: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

const numericString = (schema: z.ZodString) =>
  schema.regex(/^\d*\.?\d*$/, 'Please enter a valid number.');

const profileSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email(),
  phoneNumber: z.string().optional(),
  linkedinUrl: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  gender: z.enum(['Male', 'Female']).optional(),
  tenthGrade: numericString(z.string()).optional().or(z.literal('')),
  tenthGradeYear: z.string().optional(),
  twelfthGrade: numericString(z.string()).optional().or(z.literal('')),
  twelfthGradeYear: z.string().optional(),
  ugGrade: numericString(z.string()).optional().or(z.literal('')),
  ugGradeYear: z.string().optional(),
  pgCgpa: numericString(z.string()).optional().or(z.literal('')),
  pgCgpaYear: z.string().optional(),
  workExperience: z.array(experienceSchema).optional(),
  currentlyDoing: z.string().optional(),
  internships: z.array(internshipSchema).optional(),
  skillSets: z.string().optional(),
  interests: z.string().optional(),
  positives: z.string().optional(),
  negatives: z.string().optional(),
  educationLevel: z.string().optional(),
  careerGoal: z.string().optional(),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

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
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const userRef = useMemoFirebase(() => (user ? doc(firestore, 'users', user.uid) : null), [user, firestore]);
  const [userData, loading] = useDocumentData(userRef);

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phoneNumber: '',
      linkedinUrl: '',
      gender: undefined,
      educationLevel: '',
      careerGoal: '',
      tenthGrade: '',
      twelfthGrade: '',
      ugGrade: '',
      pgCgpa: '',
      workExperience: [],
      internships: [],
      currentlyDoing: '',
      skillSets: '',
      interests: '',
      positives: '',
      negatives: '',
    },
  });

  useEffect(() => {
    if (userData) {
      form.reset({
        ...userData,
        linkedinUrl: userData.linkedinUrl || '',
      });
    }
  }, [userData, form]);

  const { fields: workFields, append: appendWork, remove: removeWork } = useFieldArray({
    control: form.control,
    name: "workExperience",
  });

  const { fields: internFields, append: appendIntern, remove: removeIntern } = useFieldArray({
    control: form.control,
    name: "internships",
  });


  const onSubmit = (data: ProfileFormValues) => {
    if (userRef) {
      updateDoc(userRef, data)
        .then(() => {
          toast({
            title: 'Profile Updated',
            description: 'Your information has been saved.',
          });
        })
        .catch(error => {
          errorEmitter.emit(
            'permission-error',
            new FirestorePermissionError({
              path: userRef.path,
              operation: 'update',
              requestResourceData: data,
            })
          );
        });
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Profile Settings</CardTitle>
          <CardDescription>Update your personal and professional information.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Personal Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="firstName" render={({ field }) => (
                    <FormItem><FormLabel>First Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="lastName" render={({ field }) => (
                    <FormItem><FormLabel>Last Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="email" render={({ field }) => (
                    <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" disabled {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                    <FormItem><FormLabel>Phone Number</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="linkedinUrl" render={({ field }) => (
                    <FormItem><FormLabel>LinkedIn Profile</FormLabel><FormControl><Input placeholder="https://linkedin.com/in/yourprofile" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="gender" render={({ field }) => (
                    <FormItem><FormLabel>Gender</FormLabel>
                      <Select onValueChange={field.onChange} value={field.value}><FormControl><SelectTrigger><SelectValue placeholder="Select your gender" /></SelectTrigger></FormControl>
                        <SelectContent><SelectItem value="Male">Male</SelectItem><SelectItem value="Female">Female</SelectItem></SelectContent>
                      </Select><FormMessage />
                    </FormItem>
                  )} />
                </div>
              </div>

              {/* Career Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Career & Aspirations</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="careerGoal" render={({ field }) => (
                    <FormItem><FormLabel>Career Goal</FormLabel><FormControl><Input placeholder="e.g., Senior Software Engineer" {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                   <FormField control={form.control} name="currentlyDoing" render={({ field }) => (
                    <FormItem><FormLabel>What are you currently doing?</FormLabel><FormControl><Input placeholder="e.g., Working, Studying..." {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              </div>

              {/* Education */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Education</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                   <FormField control={form.control} name="tenthGrade" render={({ field }) => (
                      <FormItem><FormLabel>10th Grade (%)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                   <FormField control={form.control} name="twelfthGrade" render={({ field }) => (
                      <FormItem><FormLabel>12th Grade (%)</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name="ugGrade" render={({ field }) => (
                      <FormItem><FormLabel>Undergraduate CGPA</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name="pgCgpa" render={({ field }) => (
                      <FormItem><FormLabel>Postgraduate CGPA</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                </div>
              </div>

              {/* Work Experience */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Work Experience</h3>
                {workFields.map((field, index) => (
                  <div key={field.id} className="p-4 border rounded-md space-y-2 relative">
                    <FormField control={form.control} name={`workExperience.${index}.companyName`} render={({ field }) => (
                      <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name={`workExperience.${index}.role`} render={({ field }) => (
                      <FormItem><FormLabel>Role</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name={`workExperience.${index}.introduction`} render={({ field }) => (
                      <FormItem><FormLabel>Introduction</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                    )} />
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeWork(index)} className="absolute top-2 right-2">Remove</Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendWork({companyName: '', role: '', introduction: ''})}>Add Work Experience</Button>
              </div>

              {/* Internships */}
               <div className="space-y-4">
                <h3 className="text-lg font-medium">Internships</h3>
                {internFields.map((field, index) => (
                  <div key={field.id} className="p-4 border rounded-md space-y-2 relative">
                     <FormField control={form.control} name={`internships.${index}.companyName`} render={({ field }) => (
                      <FormItem><FormLabel>Company Name</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name={`internships.${index}.role`} render={({ field }) => (
                      <FormItem><FormLabel>Role</FormLabel><FormControl><Input {...field} /></FormControl></FormItem>
                    )} />
                    <FormField control={form.control} name={`internships.${index}.introduction`} render={({ field }) => (
                      <FormItem><FormLabel>Introduction</FormLabel><FormControl><Textarea {...field} /></FormControl></FormItem>
                    )} />
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeIntern(index)} className="absolute top-2 right-2">Remove</Button>
                  </div>
                ))}
                <Button type="button" variant="outline" size="sm" onClick={() => appendIntern({companyName: '', role: '', introduction: ''})}>Add Internship</Button>
              </div>

              {/* Skills & Personality */}
              <div className="space-y-4">
                <h3 className="text-lg font-medium">Skills & Personality</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField control={form.control} name="skillSets" render={({ field }) => (
                    <FormItem><FormLabel>Skill Sets</FormLabel><FormControl><Textarea placeholder="e.g., Python, React..." {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                  <FormField control={form.control} name="interests" render={({ field }) => (
                    <FormItem><FormLabel>Interests</FormLabel><FormControl><Textarea placeholder="e.g., AI, Web Development..." {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                   <FormField control={form.control} name="positives" render={({ field }) => (
                    <FormItem><FormLabel>Strengths</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                   <FormField control={form.control} name="negatives" render={({ field }) => (
                    <FormItem><FormLabel>Weaknesses</FormLabel><FormControl><Textarea {...field} /></FormControl><FormMessage /></FormItem>
                  )} />
                </div>
              </div>

              <Button type="submit" disabled={form.formState.isSubmitting}>
                 {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Save Changes
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      <DataManagementCard />
    </div>
  );
}
