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
import { Rocket } from 'lucide-react';
import { initiateGoogleSignIn } from '@/firebase/non-blocking-login';
import { useAuth } from '@/firebase';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signInWithEmailAndPassword } from 'firebase/auth';
import { useEffect } from 'react';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const auth = useAuth();
  const router = useRouter();
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        router.push('/dashboard');
      }
    });
    return () => unsubscribe();
  }, [auth, router]);

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      // onAuthStateChanged will handle the redirect
    } catch (error: any) {
      if (error.code === 'auth/invalid-credential') {
        form.setError('email', { type: 'manual', message: ' ' });
        form.setError('password', {
          type: 'manual',
          message: 'Invalid email or password.',
        });
      } else {
        console.error("Login Error:", error);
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
            layout="fill"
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
        <div className="mx-auto grid w-[350px] gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl font-headline">Login</CardTitle>
              <CardDescription>
                Enter your email below to login to your account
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
                          <Input
                            placeholder="m@example.com"
                            {...field}
                          />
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
                         <div className="flex items-center">
                            <FormLabel>Password</FormLabel>
                            <Link href="#" className="ml-auto inline-block text-sm underline">
                                Forgot your password?
                            </Link>
                         </div>
                        <FormControl>
                          <Input type="password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
                    Login
                  </Button>
                </form>
              </Form>
              <Button variant="outline" className="w-full mt-4" onClick={handleGoogleSignIn}>
                Login with Google
              </Button>
              <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="underline">
                  Sign up
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
