'use client';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Rocket } from 'lucide-react';
import Link from 'next/link';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.4 3.3 4.4s-1.4 1.4-3.3 1.4c-1.4 0-2.8-.5-4.2-1.2.7 1.2 1.5 3.3 1.5 3.3s-1.2 1.1-2.8 1.1c-1.1 0-2.2-.5-3.1-.9.7.8 1.5 2.2 1.5 2.2s-1.5 1.1-3.3 1.1c-1.3 0-2.5-.5-3.6-1 .5.7 1.3 2 1.3 2s-1.9 1.1-4.2 1.1c-1.3 0-2.5-.5-3.3-1 .5.6 1.2 1.8 1.2 1.8s-2.1 1.1-4.7 1.1c-1.4 0-2.8-.5-3.9-1.2.6.7 1.4 2.2 1.4 2.2s-2.4 1.1-5.2 1.1c-1.4 0-2.8-.5-3.9-1.2.7.7 1.5 2.3 1.5 2.3s-2.7 1.1-5.8 1.1c-1.3 0-2.5-.5-3.6-1.1.7.7 1.5 2.3 1.5 2.3s-3 .9-6.3.9c-1.2 0-2.3-.4-3.3-1 .7.6 1.5 2.1 1.5 2.1s-3.3.9-6.9.9c-1.1 0-2.2-.4-3.1-.9.7.6 1.5 2 1.5 2s-3.6.9-7.5.9c-1 0-2-.4-2.8-.8.8.4 1.7.8 2.8.8 3.9 0 7.5-.9 7.5-.9s-.8-1.4-1.5-2c.9.5 2 .9 3.1.9 3.6 0 6.9-.9 6.9-.9s-.8-1.6-1.5-2.3c1.1.7 2.3 1.1 3.6 1.1 2.5 0 4.7-.9 4.7-.9s-.8-1.2-1.3-1.8c1.1.5 2.3 1 3.6 1 3.1 0 5.8-1.1 5.8-1.1s-.8-1.6-1.5-2.3c1.1.6 2.4 1.1 3.9 1.1 2.5 0 4.7-1.1 4.7-1.1s-.8-1.3-1.2-1.8c1.1.5 2.2 1 3.3 1 1.6 0 2.8-1.1 2.8-1.1s-1.7-3-3.3-4.4c1.3-1.3 2-3.4 2-3.4z" />
  </svg>
);


export default function Footer() {
  return (
    <footer className="border-t bg-background/50">
      <div className="container py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2">
              <Rocket className="h-6 w-6 text-primary" />
              <span className="font-bold font-headline text-lg">
                CareerCraft AI
              </span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Plan Smarter. Learn Faster. Get Career-Ready.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <TwitterIcon className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <InstagramIcon className="h-5 w-5" />
                </Link>
              </Button>
              <Button variant="ghost" size="icon" asChild>
                <Link href="#">
                  <LinkedinIcon className="h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">Home</Link></li>
              <li><Link href="#guides" className="text-muted-foreground hover:text-foreground">Career Guides</Link></li>
              <li><Link href="/login" className="text-muted-foreground hover:text-foreground">Login</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Blog</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Help Center</Link></li>
              <li><Link href="#" className="text-muted-foreground hover:text-foreground">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 font-headline">Newsletter</h4>
            <p className="text-sm text-muted-foreground mb-4">
              Stay updated with the latest career insights.
            </p>
            <form className="flex gap-2">
              <Input type="email" placeholder="Enter your email" className="flex-1" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} CareerCraft AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
