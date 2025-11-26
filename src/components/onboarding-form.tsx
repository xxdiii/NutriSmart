'use client';

import { useState } from 'react';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Bike,
  ChevronLeft,
  ChevronRight,
  HeartPulse,
  Target,
  User as UserIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import type { UserProfile } from '@/lib/types';
import { cn } from '@/lib/utils';

const MealPlanInputSchema = z.object({
  age: z.coerce.number().min(1, 'Age is required'),
  sex: z.enum(['male', 'female']),
  weightKg: z.coerce.number().min(1, 'Weight is required'),
  heightCm: z.coerce.number().min(1, 'Height is required'),
  activityLevel: z.enum([
    'sedentary',
    'lightlyActive',
    'moderatelyActive',
    'veryActive',
    'extraActive',
  ]),
  region: z.string().min(1, 'Region is required'),
  allergies: z.string().optional().transform(val => val ? val.split(',').map(s => s.trim()).filter(Boolean) : []),
  intolerances: z.string().optional().transform(val => val ? val.split(',').map(s => s.trim()).filter(Boolean) : []),
  diagnosedConditions: z.string().optional().transform(val => val ? val.split(',').map(s => s.trim()).filter(Boolean) : []),
  medications: z.string().optional().transform(val => val ? val.split(',').map(s => s.trim()).filter(Boolean) : []),
  dietaryGoal: z.enum(['bulk', 'cut', 'maintain']),
  targetRateKgPerWeek: z.coerce.number(),
});

interface OnboardingFormProps {
  onSubmit: (data: UserProfile) => void;
  initialValues?: UserProfile;
  isEditing?: boolean;
}

const personalDetailsFields: (keyof UserProfile)[] = ['age', 'sex', 'weightKg', 'heightCm'];
const lifestyleFields: (keyof UserProfile)[] = ['activityLevel', 'region'];
const healthProfileFields: (keyof UserProfile)[] = ['allergies', 'intolerances', 'diagnosedConditions', 'medications'];
const goalsFields: (keyof UserProfile)[] = ['dietaryGoal', 'targetRateKgPerWeek'];

const stepFields = [
    personalDetailsFields,
    lifestyleFields,
    healthProfileFields,
    goalsFields,
]

export function OnboardingForm({ onSubmit, initialValues, isEditing = false }: OnboardingFormProps) {
  const [step, setStep] = useState(0);
  const form = useForm<UserProfile>({
    resolver: zodResolver(MealPlanInputSchema),
    defaultValues: initialValues || {
      age: 30,
      sex: 'male',
      weightKg: 70,
      heightCm: 175,
      activityLevel: 'moderatelyActive',
      region: 'USA',
      allergies: [],
      intolerances: [],
      diagnosedConditions: [],
      medications: [],
      dietaryGoal: 'maintain',
      targetRateKgPerWeek: 0.25,
    },
  });

  const steps = [
    { title: 'Personal Details', icon: UserIcon, component: PersonalDetailsStep },
    { title: 'Lifestyle', icon: Bike, component: LifestyleStep },
    { title: 'Health Profile', icon: HeartPulse, component: HealthProfileStep },
    { title: 'Your Goals', icon: Target, component: GoalsStep },
  ];

  const CurrentStepComponent = steps[step].component;

  const nextStep = async () => {
    const fieldsToValidate = stepFields[step];
    const isValid = await form.trigger(fieldsToValidate as any);
    if (isValid) {
      setStep(prev => Math.min(prev + 1, steps.length - 1));
    }
  };
  const prevStep = () => setStep(prev => Math.max(prev - 1, 0));

  const handleFinalSubmit = async (data: UserProfile) => {
    const isValid = await form.trigger();
    if(isValid) {
        onSubmit(data);
    }
  }

  return (
    <Card className="border-none shadow-none bg-transparent">
     {!isEditing && (
      <CardHeader>
        <div className="flex justify-center mb-4">
          {steps.map((s, index) => (
            <div key={s.title} className="flex items-center">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                    step >= index ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                  )}
                >
                  <s.icon className="w-5 h-5" />
                </div>
                <p
                  className={cn(
                    'text-xs mt-1 transition-colors',
                    step >= index ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  {s.title}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'w-16 h-0.5 transition-colors',
                    step > index ? 'bg-primary' : 'bg-muted'
                  )}
                />
              )}
            </div>
          ))}
        </div>
        <CardTitle className="text-center text-3xl font-headline">{steps[step].title}</CardTitle>
        <CardDescription className="text-center">
          Let's get to know you better to create your perfect plan.
        </CardDescription>
      </CardHeader>
     )}
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFinalSubmit)} className="space-y-8">
            {isEditing ? (
              <>
                <PersonalDetailsStep form={form} />
                <LifestyleStep form={form} />
                <HealthProfileStep form={form} />
                <GoalsStep form={form} />
              </>
            ) : (
              <CurrentStepComponent form={form} />
            )}
            
            {!isEditing && (
              <div className="flex justify-between">
                <Button type="button" variant="outline" onClick={prevStep} disabled={step === 0}>
                  <ChevronLeft /> Previous
                </Button>
                {step < steps.length - 1 ? (
                  <Button type="button" onClick={nextStep}>
                    Next <ChevronRight />
                  </Button>
                ) : (
                  <Button type="submit">Generate My Plan</Button>
                )}
              </div>
            )}
             {isEditing && (
                <div className="flex justify-end">
                    <Button type="submit">Update Profile</Button>
                </div>
            )}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}

function PersonalDetailsStep({ form }: { form: UseFormReturn<UserProfile> }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <FormField
        control={form.control}
        name="age"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Age</FormLabel>
            <FormControl>
              <Input type="number" placeholder="e.g., 30" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="sex"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Sex</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select your sex" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="male">Male</SelectItem>
                <SelectItem value="female">Female</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="weightKg"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Weight (kg)</FormLabel>
            <FormControl>
              <Input type="number" placeholder="e.g., 70" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="heightCm"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Height (cm)</FormLabel>
            <FormControl>
              <Input type="number" placeholder="e.g., 175" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

function LifestyleStep({ form }: { form: UseFormReturn<UserProfile> }) {
  return (
    <div className="grid md:grid-cols-1 gap-6">
      <FormField
        control={form.control}
        name="activityLevel"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Activity Level</FormLabel>
            <Select onValueChange={field.onChange} defaultValue={field.value}>
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="Select your activity level" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="sedentary">Sedentary (little or no exercise)</SelectItem>
                <SelectItem value="lightlyActive">Lightly Active (light exercise/sports 1-3 days/week)</SelectItem>
                <SelectItem value="moderatelyActive">Moderately Active (moderate exercise/sports 3-5 days/week)</SelectItem>
                <SelectItem value="veryActive">Very Active (hard exercise/sports 6-7 days a week)</SelectItem>
                <SelectItem value="extraActive">Extra Active (very hard exercise/sports & physical job)</SelectItem>
              </SelectContent>
            </Select>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="region"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Region/Country</FormLabel>
            <FormControl>
              <Input placeholder="e.g., USA, India" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

function HealthProfileStep({ form }: { form: UseFormReturn<UserProfile> }) {
    const transformArrayToString = (field: any) => ({
        ...field,
        value: Array.isArray(field.value) ? field.value.join(', ') : field.value,
    });
  return (
    <div className="space-y-6">
      <FormField
        control={form.control}
        name="allergies"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Allergies</FormLabel>
            <FormControl>
              <Textarea placeholder="e.g., Peanuts, Shellfish (comma-separated)" {...transformArrayToString(field)} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="intolerances"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Intolerances</FormLabel>
            <FormControl>
              <Textarea placeholder="e.g., Lactose, Gluten (comma-separated)" {...transformArrayToString(field)} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="diagnosedConditions"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Diagnosed Conditions</FormLabel>
            <FormControl>
              <Textarea placeholder="e.g., PCOS, Anemia (comma-separated)" {...transformArrayToString(field)} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
       <FormField
        control={form.control}
        name="medications"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Medications</FormLabel>
            <FormControl>
              <Textarea placeholder="e.g., Metformin (comma-separated)" {...transformArrayToString(field)} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}

function GoalsStep({ form }: { form: UseFormReturn<UserProfile> }) {
  return (
    <div className="space-y-6">
      <FormField
        control={form.control}
        name="dietaryGoal"
        render={({ field }) => (
          <FormItem>
            <FormLabel>What is your primary dietary goal?</FormLabel>
            <FormControl>
              <RadioGroup
                onValueChange={field.onChange}
                defaultValue={field.value}
                className="flex flex-col md:flex-row gap-4 pt-2"
              >
                <FormItem className="flex-1">
                  <FormControl>
                    <RadioGroupItem value="cut" className="sr-only" />
                  </FormControl>
                  <FormLabel
                    className={cn(
                      "flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer",
                      field.value === 'cut' && "border-primary"
                    )}
                  >
                    Lose Weight (Cut)
                  </FormLabel>
                </FormItem>
                <FormItem className="flex-1">
                  <FormControl>
                    <RadioGroupItem value="maintain" className="sr-only" />
                  </FormControl>
                  <FormLabel
                    className={cn(
                      "flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer",
                       field.value === 'maintain' && "border-primary"
                    )}
                  >
                    Maintain Weight
                  </FormLabel>
                </FormItem>
                <FormItem className="flex-1">
                  <FormControl>
                    <RadioGroupItem value="bulk" className="sr-only" />
                  </FormControl>
                  <FormLabel
                    className={cn(
                      "flex flex-col items-center justify-center rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer",
                       field.value === 'bulk' && "border-primary"
                    )}
                  >
                   Gain Weight (Bulk)
                  </FormLabel>
                </FormItem>
              </RadioGroup>
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
      <FormField
        control={form.control}
        name="targetRateKgPerWeek"
        render={({ field }) => (
          <FormItem>
            <FormLabel>Target Rate (kg/week)</FormLabel>
            <FormControl>
              <Input type="number" step="0.1" placeholder="e.g., 0.5" {...field} />
            </FormControl>
            <FormMessage />
          </FormItem>
        )}
      />
    </div>
  );
}
