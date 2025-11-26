'use client';

import { useState } from 'react';
import { smartFoodSwap, type SmartFoodSwapOutput } from '@/ai/flows/smart-food-swap';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import type { UserProfile } from '@/lib/types';
import { ArrowRight, Lightbulb, Loader2 } from 'lucide-react';

interface SmartSwapDialogProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  meal: string;
  originalFood: string;
  userProfile: UserProfile;
}

export function SmartSwapDialog({
  isOpen,
  setIsOpen,
  meal,
  originalFood,
  userProfile,
}: SmartSwapDialogProps) {
  const [suggestions, setSuggestions] = useState<SmartFoodSwapOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setSuggestions(null);
    try {
      const userPreferences = `
        Allergies: ${userProfile.allergies.join(', ') || 'None'}
        Intolerances: ${userProfile.intolerances.join(', ') || 'None'}
        Diagnosed Conditions: ${userProfile.diagnosedConditions.join(', ') || 'None'}
        Dietary Goal: ${userProfile.dietaryGoal}
      `;
      const result = await smartFoodSwap({
        meal,
        originalFood,
        userPreferences,
        foodCompositionData: 'Not available. Base suggestions on general nutritional knowledge.',
        recipeDB: 'Not available. Base suggestions on general nutritional knowledge.',
      });
      setSuggestions(result);
    } catch (error) {
      console.error('Failed to get food swap suggestions:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not fetch suggestions. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Smart Food Swap</DialogTitle>
          <DialogDescription>
            Looking for an alternative for your {meal.toLowerCase()}? Let's find a healthy and
            tasty substitute.
          </DialogDescription>
        </DialogHeader>

        <div className="my-4 p-4 bg-secondary/50 rounded-md border">
          <p className="font-semibold text-secondary-foreground">Original Meal:</p>
          <p className="text-muted-foreground">{originalFood}</p>
        </div>

        <Button onClick={handleGetSuggestions} disabled={isLoading} className="w-full">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <ArrowRight className="mr-2 h-4 w-4" />
          )}
          Get Suggestions
        </Button>

        <div className="mt-6 space-y-4">
          {isLoading && (
            <>
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </>
          )}
          {suggestions && (
            <div>
              <h3 className="font-semibold mb-2">Here are some suggestions:</h3>
              <div className="space-y-4">
                {suggestions.suggestedFoods.map((food, index) => (
                  <div key={index} className="p-4 border rounded-lg bg-background">
                    <p className="font-bold text-primary">{food}</p>
                    <Separator className="my-2" />
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Lightbulb className="h-4 w-4 mt-0.5 shrink-0" />
                      <p>{suggestions.explanations[index]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
