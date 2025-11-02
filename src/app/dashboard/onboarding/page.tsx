import OnboardingForm from '@/components/onboarding/onboarding-form';

export default function OnboardingPage() {
  return (
    <div className="container mx-auto py-12">
      <h1 className="text-3xl font-bold text-center mb-2 font-headline">
        Welcome to CareerCraft!
      </h1>
      <p className="text-center text-muted-foreground mb-8">
        Let's get your profile set up to personalize your experience.
      </p>
      <OnboardingForm />
    </div>
  );
}
    