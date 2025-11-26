'use client';

import type { MealPlanOutput } from '@/ai/flows/meal-plan-generation';
import { MealCard } from '@/components/meal-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { UserProfile } from '@/lib/types';
import { addDays, format } from 'date-fns';

interface MealPlanProps {
  mealPlan: MealPlanOutput;
  userProfile: UserProfile;
}

export function MealPlan({ mealPlan, userProfile }: MealPlanProps) {
  const today = new Date();

  return (
    <Tabs defaultValue="day-0" className="w-full">
      <TabsList className="grid w-full grid-cols-3 sm:grid-cols-7 mb-4">
        {mealPlan.dailyPlan.map((_, index) => {
          const day = addDays(today, index);
          return (
            <TabsTrigger key={index} value={`day-${index}`}>
              <div className="flex flex-col items-center">
                <span className="text-xs">{format(day, 'EEE')}</span>
                <span className="font-bold">{format(day, 'd')}</span>
              </div>
            </TabsTrigger>
          );
        })}
      </TabsList>
      {mealPlan.dailyPlan.map((day, index) => (
        <TabsContent key={index} value={`day-${index}`}>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <MealCard
              mealType="Breakfast"
              description={day.breakfast}
              userProfile={userProfile}
            />
            <MealCard mealType="Lunch" description={day.lunch} userProfile={userProfile} />
            <MealCard mealType="Dinner" description={day.dinner} userProfile={userProfile} />
            <MealCard mealType="Snacks" description={day.snacks} userProfile={userProfile} />
          </div>
        </TabsContent>
      ))}
    </Tabs>
  );
}
