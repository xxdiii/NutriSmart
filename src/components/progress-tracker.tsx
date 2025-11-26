'use client';
import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import type { WeightEntry } from '@/lib/types';
import { Plus, Trash2 } from 'lucide-react';

const weightSchema = z.object({
  weight: z.coerce.number().min(1, 'Weight is required'),
});

const initialData: WeightEntry[] = [
    { date: '2024-07-01', weight: 80 },
    { date: '2024-07-08', weight: 79.5 },
    { date: '2024-07-15', weight: 79 },
];

export function ProgressTracker() {
  const [data, setData] = useState<WeightEntry[]>(initialData);

  const form = useForm({
    resolver: zodResolver(weightSchema),
    defaultValues: {
      weight: '' as any,
    },
  });

  const onSubmit = (values: z.infer<typeof weightSchema>) => {
    const newEntry: WeightEntry = {
      date: format(new Date(), 'yyyy-MM-dd'),
      weight: values.weight,
    };
    setData([...data, newEntry]);
    form.reset();
  };
  
  const removeEntry = (index: number) => {
    setData(data.filter((_, i) => i !== index));
  }

  const sortedData = useMemo(() => data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()), [data]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Log Your Weight</CardTitle>
          <CardDescription>Add a new weight entry to track your progress.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-end gap-4">
              <FormField
                control={form.control}
                name="weight"
                render={({ field }) => (
                  <FormItem className="flex-grow">
                    <FormLabel>Current Weight (kg)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.1" placeholder="e.g., 70.5" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">
                <Plus className="mr-2 h-4 w-4" /> Add Entry
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Weight Progress</CardTitle>
          <CardDescription>Here's how your weight has changed over time.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <LineChart data={sortedData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  tickFormatter={(str) => format(new Date(str), 'MMM d')}
                  stroke="hsl(var(--muted-foreground))"
                />
                <YAxis 
                  domain={['dataMin - 2', 'dataMax + 2']} 
                  tickFormatter={(val) => `${val}kg`}
                  stroke="hsl(var(--muted-foreground))"
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    borderColor: 'hsl(var(--border))',
                  }}
                />
                <Line type="monotone" dataKey="weight" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ fill: 'hsl(var(--primary))' }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-2xl">Weight Log</CardTitle>
            <CardDescription>A list of all your recorded weight entries.</CardDescription>
        </CardHeader>
        <CardContent>
            <ul className="space-y-2">
                {sortedData.map((entry, index) => (
                    <li key={index} className="flex justify-between items-center p-2 rounded-md hover:bg-secondary">
                        <span>{format(new Date(entry.date), 'MMMM d, yyyy')}: <span className="font-bold">{entry.weight} kg</span></span>
                        <Button variant="ghost" size="icon" onClick={() => removeEntry(index)}>
                            <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                    </li>
                ))}
            </ul>
        </CardContent>
      </Card>

    </div>
  );
}
