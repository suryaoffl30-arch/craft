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
import { useState, useEffect } from 'react';
import { Eye, EyeOff, Rocket } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { initiateEmailSignUp, initiateGoogleSignIn } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { setDoc, doc } from 'firebase/firestore';
import { useFirestore } from '@/firebase';
import { setDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { getAuth, onAuthStateChanged, User, createUserWithEmailAndPassword, AuthError } from "firebase/auth";

const signupSchema = z
  .object({
    email: z.string().email('Invalid email address'),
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

    useEffect(() => {
        if(password) calculateStrength(password);
    }, [password])
    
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
      password: '',
      confirmPassword: '',
    },
  });
  const passwordValue = form.watch('password');

  const handleUserCreation = (user: User | null) => {
    if (user && user.email && !user.metadata.creationTime) { // Check if it's a new user
      const userRef = doc(firestore, 'users', user.uid);
      const userData = {
        id: user.uid,
        email: user.email,
        firstName: user.displayName?.split(' ')[0] || '',
        lastName: user.displayName?.split(' ')[1] || '',
        onboardingCompleted: false
      };
      setDocumentNonBlocking(userRef, userData, { merge: true });
    }
     if (user) {
      router.push('/dashboard');
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, handleUserCreation);
    return () => unsubscribe();
  }, [auth, firestore, router]);


  const onSubmit = async (data: SignupFormValues) => {
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      // onAuthStateChanged will handle the redirect
    } catch (error: any) {
      if (error.code === 'auth/email-already-in-use') {
        form.setError('email', {
          type: 'manual',
          message: 'This email is already in use. Please log in.',
        });
      } else {
        console.error("Signup Error:", error);
      }
    }
  };

  const handleGoogleSignIn = () => {
    initiateGoogleSignIn(auth);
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
                </form>
              </Form>
              <Button variant="outline" className="w-full mt-4" onClick={handleGoogleSignIn}>
                Sign up with Google
              </Button>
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
