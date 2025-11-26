'use client';

import { useState } from 'react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { SmartSwapDialog } from '@/components/smart-swap-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import type { UserProfile } from '@/lib/types';
import { Apple, Croissant, Pizza, Soup, Shuffle } from 'lucide-react';

interface MealCardProps {
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Snacks';
  description: string;
  userProfile: UserProfile;
}

const mealIcons: Record<MealCardProps['mealType'], React.ReactNode> = {
  Breakfast: <Croissant className="w-6 h-6 text-accent" />,
  Lunch: <Soup className="w-6 h-6 text-accent" />,
  Dinner: <Pizza className="w-6 h-6 text-accent" />,
  Snacks: <Apple className="w-6 h-6 text-accent" />,
};

export function MealCard({ mealType, description, userProfile }: MealCardProps) {
  const [isSwapDialogOpen, setIsSwapDialogOpen] = useState(false);
  const placeholderImage = PlaceHolderImages.find(img => img.id === 'meal-card-placeholder');

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-headline text-2xl">{mealType}</CardTitle>
            {mealIcons[mealType]}
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          {placeholderImage && (
            <div className="relative h-40 w-full mb-4 rounded-md overflow-hidden">
              <Image
                src={placeholderImage.imageUrl}
                alt={placeholderImage.description}
                fill
                className="object-cover"
                data-ai-hint={placeholderImage.imageHint}
              />
            </div>
          )}
          <CardDescription>{description}</CardDescription>
        </CardContent>
        <CardFooter>
          <Button variant="outline" className="w-full" onClick={() => setIsSwapDialogOpen(true)}>
            <Shuffle className="mr-2 h-4 w-4" />
            Smart Swap
          </Button>
        </CardFooter>
      </Card>
      <SmartSwapDialog
        isOpen={isSwapDialogOpen}
        setIsOpen={setIsSwapDialogOpen}
        meal={mealType}
        originalFood={description}
        userProfile={userProfile}
      />
    </>
  );
}
