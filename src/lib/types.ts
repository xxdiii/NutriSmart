import type { MealPlanInput } from '@/ai/flows/meal-plan-generation';

export type UserProfile = MealPlanInput;

export type WeightEntry = {
  date: string;
  weight: number;
};
