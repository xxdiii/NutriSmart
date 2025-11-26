'use client';
import type { MealPlanOutput } from '@/ai/flows/meal-plan-generation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Printer } from 'lucide-react';
import { useState } from 'react';

interface ShoppingListProps {
  mealPlan: MealPlanOutput;
}

export function ShoppingList({ mealPlan }: ShoppingListProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const handleCheckChange = (item: string) => {
    setCheckedItems(prev => ({ ...prev, [item]: !prev[item] }));
  };
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <Card className="printable">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="font-headline text-2xl">Weekly Shopping List</CardTitle>
            <CardDescription>
              All the ingredients you need for your meal plan. Estimated cost: ${mealPlan.estimatedCost.toFixed(2)}
            </CardDescription>
          </div>
          <Button variant="outline" size="icon" onClick={handlePrint} className="no-print">
            <Printer className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-3 columns-1 sm:columns-2 md:columns-3 lg:columns-4">
          {mealPlan.shoppingList.map(item => (
            <li key={item} className="flex items-center gap-3">
              <Checkbox
                id={item}
                checked={checkedItems[item] || false}
                onCheckedChange={() => handleCheckChange(item)}
              />
              <label
                htmlFor={item}
                className={`text-sm font-medium leading-none ${
                  checkedItems[item] ? 'line-through text-muted-foreground' : ''
                }`}
              >
                {item}
              </label>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
