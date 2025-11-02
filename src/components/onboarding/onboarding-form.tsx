'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { useFirestore, useUser } from '@/firebase';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import MaleCharacter from './male-character';
import FemaleCharacter from './female-character';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

const onboardingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z.string().optional(),
  gender: z.enum(['Male', 'Female']),
  tenthGrade: z.string().optional(),
  twelfthGrade: z.string().optional(),
  ugGrade: z.string().optional(),
  workExperience: z.string().optional(),
  internships: z.string().optional(),
  skillSets: z.string().optional(),
  positives: z.string().optional(),
  negatives: z.string().optional(),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

const steps = [
  { id: 'personal', fields: ['firstName', 'lastName', 'phoneNumber', 'gender'], title: "Let's start with the basics" },
  { id: 'education', fields: ['tenthGrade', 'twelfthGrade', 'ugGrade'], title: "Tell us about your education" },
  { id: 'experience', fields: ['workExperience', 'internships', 'skillSets'], title: "What's your professional background?" },
  { id: 'personality', fields: ['positives', 'negatives'], title: "A little about yourself" },
];

const positiveComments = [
  "Great start!", "Awesome!", "Keep it up!", "You're doing great!", 
  "Fantastic!", "Excellent!", "Wonderful!", "Perfect!"
];

export default function OnboardingForm() {
  const [currentStep, setCurrentStep] = useState(0);
  const [positiveComment, setPositiveComment] = useState('');
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  const form = useForm<OnboardingFormValues>({
    resolver: zodResolver(onboardingSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      phoneNumber: '',
      gender: 'Male',
      tenthGrade: '',
      twelfthGrade: '',
      ugGrade: '',
      workExperience: '',
      internships: '',
      skillSets: '',
      positives: '',
      negatives: '',
    },
  });

  const selectedGender = form.watch('gender');

  const processStep = async () => {
    const fieldsToValidate = steps[currentStep].fields;
    const isValid = await form.trigger(fieldsToValidate as any);

    if (isValid) {
      setPositiveComment(positiveComments[Math.floor(Math.random() * positiveComments.length)]);
      setTimeout(() => setPositiveComment(''), 2000);
      if (currentStep < steps.length - 1) {
        setCurrentStep(currentStep + 1);
      } else {
        await onSubmit(form.getValues());
      }
    }
  };

  const onSubmit = async (data: OnboardingFormValues) => {
    if (!user) return;
    const userRef = doc(firestore, 'users', user.uid);
    await setDocumentNonBlocking(userRef, {...data, onboardingCompleted: true}, { merge: true });
    router.push('/dashboard');
  };

  const Character = selectedGender === 'Male' ? FemaleCharacter : MaleCharacter;

  return (
    <Card className="max-w-4xl mx-auto">
      <CardContent className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <Progress value={((currentStep + 1) / steps.length) * 100} className="mb-6" />
            <h2 className="text-2xl font-semibold mb-6">{steps[currentStep].title}</h2>

            <Form {...form}>
              <form className="space-y-6">
                {currentStep === 0 && (
                  <>
                    <FormField control={form.control} name="firstName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl><Input {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField control={form.control} name="lastName" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl><Input {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Phone Number</FormLabel>
                          <FormControl><Input {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField control={form.control} name="gender" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select your gender" /></SelectTrigger></FormControl>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </>
                )}
                {currentStep === 1 && (
                  <>
                    <FormField control={form.control} name="tenthGrade" render={({ field }) => (
                      <FormItem>
                        <FormLabel>10th Grade (%)</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                    <FormField control={form.control} name="twelfthGrade" render={({ field }) => (
                      <FormItem>
                        <FormLabel>12th Grade (%)</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                    <FormField control={form.control} name="ugGrade" render={({ field }) => (
                      <FormItem>
                        <FormLabel>UG Grade (CGPA)</FormLabel>
                        <FormControl><Input {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                  </>
                )}
                {currentStep === 2 && (
                   <>
                    <FormField control={form.control} name="workExperience" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Work Experience</FormLabel>
                        <FormControl><Textarea placeholder="Describe your roles and responsibilities..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                     <FormField control={form.control} name="internships" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Internships</FormLabel>
                        <FormControl><Textarea placeholder="List any internships you've completed..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                     <FormField control={form.control} name="skillSets" render={({ field }) => (
                      <FormItem>
                        <FormLabel>Skill Sets</FormLabel>
                        <FormControl><Textarea placeholder="e.g., Python, React, Project Management..." {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                   </>
                )}
                 {currentStep === 3 && (
                   <>
                    <FormField control={form.control} name="positives" render={({ field }) => (
                      <FormItem>
                        <FormLabel>What are your biggest strengths?</FormLabel>
                        <FormControl><Textarea {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                     <FormField control={form.control} name="negatives" render={({ field }) => (
                      <FormItem>
                        <FormLabel>What are your biggest weaknesses?</FormLabel>
                        <FormControl><Textarea {...field} /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )}/>
                   </>
                )}
              </form>
            </Form>
          </div>
          <div className="relative flex flex-col items-center justify-center">
              <Character className="w-48 h-auto" />
              {positiveComment && (
                <div className="absolute top-1/2 -translate-y-full mt-4 bg-primary text-primary-foreground text-sm font-semibold py-1 px-3 rounded-full shadow-lg">
                  {positiveComment}
                </div>
              )}
          </div>
        </div>
        <div className="mt-8 flex justify-between">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(currentStep - 1)}
            disabled={currentStep === 0}
          >
            <ArrowLeft className="mr-2 h-4 w-4" /> Previous
          </Button>
          <Button onClick={processStep}>
            {currentStep === steps.length - 1 ? (
              <>Submit <Check className="ml-2 h-4 w-4" /></>
            ) : (
              <>Next <ArrowRight className="ml-2 h-4 w-4" /></>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
