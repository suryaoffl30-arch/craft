'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import Image from 'next/image';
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
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useState } from 'react';
import { Eye, EyeOff, Rocket } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { setDoc, doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { getAuth, onAuthStateChanged } from "firebase/auth";

const signupSchema = z
  .object({
    firstName: z.string().min(1, 'First name is required'),
    lastName: z.string().min(1, 'Last name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Phone number must be at least 10 digits'),
    password: z
      .string()
      .min(8, 'Password must be at least 8 characters long')
      .regex(/[A-Z]/, 'Password must contain an uppercase letter')
      .regex(/[0-9]/, 'Password must contain a number')
      .regex(/[^A-Za-z0-9]/, 'Password must contain a special character'),
    confirmPassword: z.string(),
  })
  .refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

type SignupFormValues = z.infer<typeof signupSchema>;

const PasswordStrength = ({ password }: { password?: string }) => {
    const [strength, setStrength] = useState({ value: 0, color: '', label: '' });

    const calculateStrength = (pass: string) => {
        let score = 0;
        if (pass.length > 7) score++;
        if (pass.match(/[A-Z]/)) score++;
        if (pass.match(/[0-9]/)) score++;
        if (pass.match(/[^A-Za-z0-9]/)) score++;

        let color = '';
        let label = '';
        switch(score) {
            case 1:
                color = 'bg-red-500';
                label = 'Weak';
                break;
            case 2:
                color = 'bg-yellow-500';
                label = 'Fair';
                break;
            case 3:
                color = 'bg-blue-500';
                label = 'Good';
                break;
            case 4:
                color = 'bg-green-500';
                label = 'Strong';
                break;
            default:
                color = 'bg-gray-300 dark:bg-gray-700';
                label = 'Very Weak'
        }
        setStrength({ value: (score / 4) * 100, color, label });
    };

    useState(() => {
        if(password) calculateStrength(password);
    })
    
    return (
        <div className='space-y-2'>
            <Progress value={strength.value} className="h-2" />
            <p className="text-xs">{strength.label}</p>
        </div>
    );
};

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    mode: 'onChange',
    defaultValues: {
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
      firstName: '',
      lastName: '',
    },
  });
  const passwordValue = form.watch('password');

  const onSubmit = (data: SignupFormValues) => {
    initiateEmailSignUp(auth, data.email, data.password);
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
            const userRef = doc(firestore, 'users', user.uid);
            const userData = {
                id: user.uid,
                email: data.email,
                phoneNumber: data.phone,
                firstName: data.firstName,
                lastName: data.lastName,
            };
            setDocumentNonBlocking(userRef, userData, { merge: true });
            router.push('/dashboard');
            unsubscribe();
        }
    });
  };

  const authBgImage = PlaceHolderImages.find(
    img => img.id === 'auth-background'
  );

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2">
       <div className="relative hidden bg-muted lg:block">
        {authBgImage && (
          <Image
            src={authBgImage.imageUrl}
            alt="Motivational background"
            fill
            objectFit="cover"
            data-ai-hint={authBgImage.imageHint}
          />
        )}
        <div className="relative z-10 flex flex-col justify-between h-full p-10 bg-black/50 text-white">
            <Link href="/" className="flex items-center gap-2">
                <Rocket className="h-6 w-6 text-primary-foreground" />
                <span className="font-bold font-headline text-lg text-primary-foreground">
                    CareerCraft AI
                </span>
            </Link>
            <div className="mt-auto">
                <h2 className="text-4xl font-bold font-headline">Your dream job starts here.</h2>
                <p className="mt-2 text-lg text-gray-300">
                    Join us to unlock your career potential.
                </p>
            </div>
        </div>
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[400px] gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-headline">Sign Up</CardTitle>
              <CardDescription>
                Create your account to start your personalized career journey.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form
                  onSubmit={form.handleSubmit(onSubmit)}
                  className="space-y-4"
                >
                  <div className="grid grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>First Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Last Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <Input placeholder="m@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input placeholder="123-456-7890" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input
                              type={showPassword ? 'text' : 'password'}
                              {...field}
                            />
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                              onClick={() => setShowPassword(!showPassword)}
                            >
                              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </Button>
                          </div>
                        </FormControl>
                        <FormMessage />
                        {passwordValue && <PasswordStrength password={passwordValue} />}
                      </FormItem>
                    )}
                  />
                   <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Confirm Password</FormLabel>
                        <FormControl>
                           <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full">
                    Create an account
                  </Button>
                  <Button variant="outline" className="w-full">
                    Sign up with Google
                  </Button>
                </form>
              </Form>
              <div className="mt-4 text-center text-sm">
                Already have an account?{' '}
                <Link href="/login" className="underline">
                  Login
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
