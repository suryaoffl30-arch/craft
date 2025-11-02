import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { careerGuides } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export default function CareerGuides() {
    
  const getGuideImageUrl = (imageId: string) => {
    const image = PlaceHolderImages.find(img => img.id === imageId);
    return image ? { url: image.imageUrl, hint: image.imageHint } : { url: '', hint: ''};
  };

  return (
    <section id="guides" className="py-12 md:py-20 lg:py-24">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
            Career Guides & Resources
          </h2>
          <p className="mt-4 text-muted-foreground md:text-xl">
            Actionable advice to help you navigate your career path with
            confidence.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {careerGuides.map(guide => {
            const { url, hint } = getGuideImageUrl(guide.thumbnail);
            return (
                <Card key={guide.title} className="flex flex-col overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                {url && (
                    <Image
                        src={url}
                        alt={guide.title}
                        width={400}
                        height={300}
                        className="w-full h-48 object-cover"
                        data-ai-hint={hint}
                    />
                )}
                <CardHeader>
                    <CardTitle className="font-headline">{guide.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                    <CardDescription>{guide.intro}</CardDescription>
                </CardContent>
                <CardFooter>
                    <Button variant="link" asChild className="p-0 h-auto">
                        <Link href="#">
                            Read More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
                </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
