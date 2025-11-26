'use client';

import { useState } from 'react';
import type { MealPlanOutput } from '@/ai/flows/meal-plan-generation';
import { Dashboard } from '@/components/dashboard';
import { OnboardingPage } from '@/components/onboarding-page';
import type { UserProfile } from '@/lib/types';

export default function Home() {
  const [mealPlan, setMealPlan] = useState<MealPlanOutput | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleOnboardingComplete = (profile: UserProfile, plan: MealPlanOutput) => {
    setUserProfile(profile);
    setMealPlan(plan);
    setIsGenerating(false);
  };

  const handleGenerating = () => {
    setIsGenerating(true);
  };

  return (
    <div className="min-h-screen">
      {mealPlan && userProfile ? (
        <Dashboard userProfile={userProfile} mealPlan={mealPlan} />
      ) : (
        <OnboardingPage
          onGenerating={handleGenerating}
          onComplete={handleOnboardingComplete}
          isGenerating={isGenerating}
        />
      )}
    </div>
  );
}
