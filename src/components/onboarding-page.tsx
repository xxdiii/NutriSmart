'use client';

import { generateMealPlan, type MealPlanOutput } from '@/ai/flows/meal-plan-generation';
import { Icons } from '@/components/icons';
import { OnboardingForm } from '@/components/onboarding-form';
import type { UserProfile } from '@/lib/types';
import { Loader2 } from 'lucide-react';

interface OnboardingPageProps {
  onGenerating: () => void;
  onComplete: (profile: UserProfile, plan: MealPlanOutput) => void;
  isGenerating: boolean;
}

export function OnboardingPage({ onGenerating, onComplete, isGenerating }: OnboardingPageProps) {
  const handleFormSubmit = async (data: UserProfile) => {
    onGenerating();
    try {
      const mealPlan = await generateMealPlan(data);
      onComplete(data, mealPlan);
    } catch (error) {
      console.error('Failed to generate meal plan:', error);
      // Handle error display to user, e.g., with a toast notification
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4">
      {isGenerating && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center z-10">
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
          <p className="mt-4 text-lg font-semibold text-primary">
            Crafting your personalized plan...
          </p>
          <p className="text-muted-foreground">This may take a moment.</p>
        </div>
      )}
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Icons.Logo className="h-10 w-10 text-primary" />
            <h1 className="font-headline text-5xl font-bold text-primary">NutriSmart</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your journey to a healthier lifestyle starts here. Let's create a personalized diet plan just for
            you.
          </p>
        </div>
        <OnboardingForm onSubmit={handleFormSubmit} />
      </div>
    </div>
  );
}
