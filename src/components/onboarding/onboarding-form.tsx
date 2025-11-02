'use client';
import { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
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
import { ArrowLeft, ArrowRight, Check, Plus } from 'lucide-react';

const experienceSchema = z.object({
  role: z.string().optional(),
  introduction: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

const internshipSchema = z.object({
  role: z.string().optional(),
  introduction: z.string().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
});

const onboardingSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phoneNumber: z.string().optional(),
  linkedinUrl: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
  gender: z.enum(['Male', 'Female'], { required_error: 'Gender is required.' }),
  tenthGrade: z.string().optional(),
  tenthGradeYear: z.string().optional(),
  twelfthGrade: z.string().optional(),
  twelfthGradeYear: z.string().optional(),
  ugGrade: z.string().optional(),
  ugGradeYear: z.string().optional(),
  pgCgpa: z.string().optional(),
  pgCgpaYear: z.string().optional(),
  workExperience: z.array(experienceSchema).optional(),
  currentlyDoing: z.string().optional(),
  internships: z.array(internshipSchema).optional(),
  skillSets: z.string().optional(),
  interests: z.string().optional(),
  positives: z.string().optional(),
  negatives: z.string().optional(),
});

type OnboardingFormValues = z.infer<typeof onboardingSchema>;

const steps = [
  { id: 'personal', fields: ['firstName', 'lastName', 'phoneNumber', 'linkedinUrl', 'gender'], title: "Let's start with the basics" },
  { id: 'education', fields: ['tenthGrade', 'tenthGradeYear', 'twelfthGrade', 'twelfthGradeYear', 'ugGrade', 'ugGradeYear', 'pgCgpa', 'pgCgpaYear'], title: "Tell us about your education" },
  { id: 'experience', fields: ['workExperience', 'currentlyDoing', 'internships', 'skillSets'], title: "What's your professional background?" },
  { id: 'personality', fields: ['interests', 'positives', 'negatives'], title: "A little about yourself" },
];

const positiveComments = [
  "Great start!", "Awesome!", "Keep it up!", "You're doing great!", 
  "Fantastic!", "Excellent!", "Wonderful!", "Perfect!"
];

const generateYearOptions = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear; year >= 1970; year--) {
        years.push(year.toString());
    }
    return years;
};

const generateYearOptionsWithPresent = () => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear + 5; year >= 1970; year--) {
        years.push(year.toString());
    }
    return ["Present", ...years];
}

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
      linkedinUrl: '',
      gender: undefined,
      tenthGrade: '',
      tenthGradeYear: '',
      twelfthGrade: '',
      twelfthGradeYear: '',
      ugGrade: '',
      ugGradeYear: '',
      pgCgpa: '',
      pgCgpaYear: '',
      workExperience: [{ role: '', introduction: '', startDate: '', endDate: '' }],
      currentlyDoing: '',
      internships: [{ role: '', introduction: '', startDate: '', endDate: '' }],
      skillSets: '',
      interests: '',
      positives: '',
      negatives: '',
    },
  });

  const { fields: workFields, append: appendWork } = useFieldArray({
    control: form.control,
    name: 'workExperience',
  });

  const { fields: internFields, append: appendIntern } = useFieldArray({
    control: form.control,
    name: 'internships',
  });


  const selectedGender = form.watch('gender');
  const yearOptions = generateYearOptions();
  const yearOptionsWithPresent = generateYearOptionsWithPresent();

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

  const Character = selectedGender === 'Male' ? MaleCharacter : FemaleCharacter;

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
                     <FormField control={form.control} name="linkedinUrl" render={({ field }) => (
                        <FormItem>
                          <FormLabel>LinkedIn Profile URL</FormLabel>
                          <FormControl><Input placeholder="https://linkedin.com/in/yourprofile" {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField control={form.control} name="gender" render={({ field }) => (
                        <FormItem>
                          <FormLabel>Gender</FormLabel>
                          <Select onValueChange={field.onChange} value={field.value}>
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
                    <FormItem>
                        <FormLabel>10th Grade Percentage/CGPA</FormLabel>
                        <div className="flex gap-4">
                            <FormField control={form.control} name="tenthGrade" render={({ field }) => (
                                <FormControl><Input placeholder="e.g., 85% or 9.2" {...field} /></FormControl>
                            )}/>
                            <FormField control={form.control} name="tenthGradeYear" render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger></FormControl>
                                    <SelectContent>{yearOptions.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                            )}/>
                        </div>
                         <FormMessage />
                    </FormItem>
                    <FormItem>
                        <FormLabel>12th Grade Percentage/CGPA</FormLabel>
                        <div className="flex gap-4">
                            <FormField control={form.control} name="twelfthGrade" render={({ field }) => (
                                <FormControl><Input placeholder="e.g., 88% or 9.5" {...field} /></FormControl>
                            )}/>
                             <FormField control={form.control} name="twelfthGradeYear" render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger></FormControl>
                                    <SelectContent>{yearOptions.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                            )}/>
                        </div>
                        <FormMessage />
                    </FormItem>
                    <FormItem>
                        <FormLabel>Undergraduate Grade/CGPA</FormLabel>
                        <div className="flex gap-4">
                            <FormField control={form.control} name="ugGrade" render={({ field }) => (
                                <FormControl><Input placeholder="e.g., 76% or 8.1" {...field} /></FormControl>
                            )}/>
                             <FormField control={form.control} name="ugGradeYear" render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger></FormControl>
                                    <SelectContent>{yearOptions.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                            )}/>
                        </div>
                        <FormMessage />
                    </FormItem>
                    <FormItem>
                        <FormLabel>Postgraduate CGPA (if applicable)</FormLabel>
                        <div className="flex gap-4">
                            <FormField control={form.control} name="pgCgpa" render={({ field }) => (
                                <FormControl><Input placeholder="e.g., 8.5" {...field} /></FormControl>
                            )}/>
                             <FormField control={form.control} name="pgCgpaYear" render={({ field }) => (
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger></FormControl>
                                    <SelectContent>{yearOptions.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                            )}/>
                        </div>
                         <FormMessage />
                    </FormItem>
                  </>
                )}
                {currentStep === 2 && (
                   <>
                    <FormField control={form.control} name="currentlyDoing" render={({ field }) => (
                        <FormItem>
                          <FormLabel>What are you currently doing?</FormLabel>
                          <FormControl><Input placeholder="e.g., Working as a Software Engineer, Studying, etc." {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="space-y-4">
                      <FormLabel>Work Experience</FormLabel>
                      {workFields.map((field, index) => (
                        <div key={field.id} className="p-4 border rounded-md space-y-2">
                           <FormField control={form.control} name={`workExperience.${index}.role`} render={({ field }) => (
                            <FormItem>
                              <FormLabel>Role</FormLabel>
                              <FormControl><Input placeholder="e.g., Software Engineer" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}/>
                          <FormField control={form.control} name={`workExperience.${index}.introduction`} render={({ field }) => (
                            <FormItem>
                              <FormLabel>Introduction</FormLabel>
                              <FormControl><Textarea placeholder="Describe your role and responsibilities..." {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}/>
                          <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name={`workExperience.${index}.startDate`} render={({ field }) => (
                              <FormItem>
                                <FormLabel>Start Date</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl><SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger></FormControl>
                                  <SelectContent>{yearOptions.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}/>
                            <FormField control={form.control} name={`workExperience.${index}.endDate`} render={({ field }) => (
                              <FormItem>
                                <FormLabel>End Date</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl><SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger></FormControl>
                                  <SelectContent>{yearOptionsWithPresent.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}/>
                          </div>
                        </div>
                      ))}
                      <Button type="button" variant="outline" size="sm" onClick={() => appendWork({ role: '', introduction:'', startDate: '', endDate: '' })}>
                        <Plus className="mr-2 h-4 w-4" /> Add Experience
                      </Button>
                    </div>

                     <div className="space-y-4">
                      <FormLabel>Internships</FormLabel>
                       {internFields.map((field, index) => (
                         <div key={field.id} className="p-4 border rounded-md space-y-2">
                            <FormField control={form.control} name={`internships.${index}.role`} render={({ field }) => (
                            <FormItem>
                              <FormLabel>Role</FormLabel>
                              <FormControl><Input placeholder="e.g., Frontend Developer Intern" {...field} /></FormControl>
                              <FormMessage />
                            </FormItem>
                          )}/>
                           <FormField control={form.control} name={`internships.${index}.introduction`} render={({ field }) => (
                             <FormItem>
                               <FormLabel>Introduction</FormLabel>
                               <FormControl><Textarea placeholder="Describe your internship role..." {...field} /></FormControl>
                               <FormMessage />
                             </FormItem>
                           )}/>
                           <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name={`internships.${index}.startDate`} render={({ field }) => (
                              <FormItem>
                                <FormLabel>Start Date</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl><SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger></FormControl>
                                  <SelectContent>{yearOptions.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}/>
                            <FormField control={form.control} name={`internships.${index}.endDate`} render={({ field }) => (
                              <FormItem>
                                <FormLabel>End Date</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                  <FormControl><SelectTrigger><SelectValue placeholder="Select year" /></SelectTrigger></FormControl>
                                  <SelectContent>{yearOptionsWithPresent.map(y => <SelectItem key={y} value={y}>{y}</SelectItem>)}</SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}/>
                          </div>
                         </div>
                       ))}
                       <Button type="button" variant="outline" size="sm" onClick={() => appendIntern({ role: '', introduction:'', startDate: '', endDate: '' })}>
                         <Plus className="mr-2 h-4 w-4" /> Add Internship
                       </Button>
                     </div>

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
                    <FormField control={form.control} name="interests" render={({ field }) => (
                        <FormItem>
                          <FormLabel>What are your interests?</FormLabel>
                          <FormControl><Textarea placeholder="e.g., AI, Web Development, Mobile Apps..." {...field} /></FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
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
              {selectedGender && <Character className="w-48 h-auto" />}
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
