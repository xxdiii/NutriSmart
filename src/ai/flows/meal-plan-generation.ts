'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating personalized meal plans based on user input.
 *
 * It includes:
 * - `generateMealPlan`: The main function to generate a meal plan.
 * - `MealPlanInput`: The input type for the meal plan generation, including user profile data, dietary goals, and constraints.
 * - `MealPlanOutput`: The output type representing the generated meal plan, including daily meals, shopping list, and estimated cost.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

// Define Zod schemas for input and output types
const MealPlanInputSchema = z.object({
  age: z.number().describe('User age.'),
  sex: z.enum(['male', 'female']).describe('User sex.'),
  weightKg: z.number().describe('User weight in kilograms.'),
  heightCm: z.number().describe('User height in centimeters.'),
  activityLevel: z
    .enum(['sedentary', 'lightlyActive', 'moderatelyActive', 'veryActive', 'extraActive'])
    .describe('User activity level.'),
  region: z.string().describe('User region or location.'),
  allergies: z.array(z.string()).describe('List of user allergies.'),
  intolerances: z.array(z.string()).describe('List of user intolerances.'),
  diagnosedConditions: z.array(z.string()).describe('List of diagnosed medical conditions.'),
  medications: z.array(z.string()).describe('List of medications the user is taking.'),
  dietaryGoal: z.enum(['bulk', 'cut', 'maintain']).describe('User dietary goal (bulk, cut, or maintain).'),
  targetRateKgPerWeek: z
    .number()
    .describe('Target rate of weight change in kilograms per week (e.g., 0.25 kg/week).'),
});
export type MealPlanInput = z.infer<typeof MealPlanInputSchema>;

const DailyMealSchema = z.object({
  breakfast: z.string().describe('Breakfast description.'),
  lunch: z.string().describe('Lunch description.'),
  snacks: z.string().describe('Snacks description.'),
  dinner: z.string().describe('Dinner description.'),
});

const MealPlanOutputSchema = z.object({
  dailyPlan: z.array(DailyMealSchema).describe('Daily meal plan (breakfast, lunch, snacks, dinner).'),
  shoppingList: z.array(z.string()).describe('Shopping list for the week.'),
  estimatedCost: z.number().describe('Estimated cost of the shopping list for the week.'),
});
export type MealPlanOutput = z.infer<typeof MealPlanOutputSchema>;

// Exported function to generate meal plan
export async function generateMealPlan(input: MealPlanInput): Promise<MealPlanOutput> {
  return mealPlanFlow(input);
}

// Define the prompt for meal plan generation
const mealPlanPrompt = ai.definePrompt({
  name: 'mealPlanPrompt',
  input: {schema: MealPlanInputSchema},
  output: {schema: MealPlanOutputSchema},
  prompt: `You are a registered dietitian tasked with creating personalized meal plans for users based on their specific needs and preferences. Consider the following user profile and generate a 7-day meal plan, a shopping list, and the meal plan's estimated cost.

User Profile:
Age: {{{age}}}
Sex: {{{sex}}}
Weight: {{{weightKg}}} kg
Height: {{{heightCm}}} cm
Activity Level: {{{activityLevel}}}
Region: {{{region}}}
Allergies: {{#if allergies}}{{{allergies}}}{{else}}None{{/if}}
Intolerances: {{#if intolerances}}{{{intolerances}}}{{else}}None{{/if}}
Diagnosed Conditions: {{#if diagnosedConditions}}{{{diagnosedConditions}}}{{else}}None{{/if}}
Medications: {{#if medications}}{{{medications}}}{{else}}None{{/if}}
Dietary Goal: {{{dietaryGoal}}}
Target Rate: {{{targetRateKgPerWeek}}} kg/week

Instructions:
1.  The meal plan should span 7 days, including breakfast, lunch, snacks, and dinner for each day.
2.  Each meal should list all of the food items that make up the meal.
3.  The meal plan should meet the user's specified dietary goal (bulk, cut, or maintain).
4.  Consider the user's allergies, intolerances, and diagnosed conditions when generating the meal plan. Ensure that all meals are safe and appropriate for the user.
5.  Create a shopping list including all of the ingredients needed for the 7-day meal plan.
6.  Estimate the total cost of the shopping list based on average prices in the user's specified region.
7.  Ensure the food options are appropriate for the specified region.

Output:
Provide the meal plan, shopping list, and estimated cost in the JSON format specified by the MealPlanOutputSchema. The shopping list should be an array of strings, with each string representing a food item to be purchased.

Example of the output is:
{
  "dailyPlan": [
    {
      "breakfast": "Oatmeal with berries and nuts",
      "lunch": "Chicken salad sandwich on whole wheat bread",
      "snacks": "Apple slices with peanut butter",
      "dinner": "Baked salmon with roasted vegetables"
    },
    {
      "breakfast": "Scrambled eggs with spinach and whole wheat toast",
      "lunch": "Leftover baked salmon and roasted vegetables",
      "snacks": "Greek yogurt with honey",
      "dinner": "Lentil soup with a side salad"
    },
    {
      "breakfast": "Smoothie with banana, spinach, and protein powder",
      "lunch": "Turkey and avocado wrap",
      "snacks": "Handful of almonds",
      "dinner": "Chicken stir-fry with brown rice"
    },
    {
      "breakfast": "Whole wheat pancakes with fruit and syrup",
      "lunch": "Leftover chicken stir-fry",
      "snacks": "Cottage cheese with pineapple",
      "dinner": "Vegetarian chili with cornbread"
    },
    {
      "breakfast": "Breakfast burrito with eggs, beans, and salsa",
      "lunch": "Tuna salad on whole wheat crackers",
      "snacks": "Orange",
      "dinner": "Spaghetti with meat sauce and a side salad"
    },
    {
      "breakfast": "Yogurt parfait with granola and fruit",
      "lunch": "Leftover spaghetti with meat sauce",
      "snacks": "Trail mix",
      "dinner": "Chicken fajitas with all the fixings"
    },
    {
      "breakfast": "Toast with avocado and everything bagel seasoning",
      "lunch": "Quinoa salad with chickpeas and vegetables",
      "snacks": "Rice cakes with almond butter",
      "dinner": "Homemade pizza on whole wheat crust"
    }
  ],
  "shoppingList": [
    "Oatmeal",
    "Berries",
    "Nuts",
    "Chicken breast",
    "Whole wheat bread",
    "Apple",
    "Peanut butter",
    "Salmon",
    "Broccoli",
    "Bell peppers",
    "Eggs",
    "Spinach",
    "Whole wheat toast",
    "Greek yogurt",
    "Honey",
    "Lentils",
    "Mixed greens",
    "Banana",
    "Protein powder",
    "Turkey breast",
    "Avocado",
    "Almonds",
    "Brown rice",
    "Whole wheat pancakes",
    "Fruit",
    "Syrup",
    "Cottage cheese",
    "Pineapple",
    "Vegetarian chili ingredients",
    "Cornbread mix",
    "Burrito tortillas",
    "Black beans",
    "Salsa",
    "Tuna",
    "Whole wheat crackers",
    "Orange",
    "Spaghetti",
    "Ground beef",
    "Marinara sauce",
    "Granola",
    "Trail mix",
    "Fajita ingredients",
    "Avocado",
    "Everything bagel seasoning",
    "Quinoa",
    "Chickpeas",
    "Mixed vegetables",
    "Rice cakes",
    "Almond butter",
    "Pizza dough",
    "Pizza sauce",
    "Cheese",
    "Pizza toppings"
  ],
  "estimatedCost": 75
}
`,
});

// Define the Genkit flow
const mealPlanFlow = ai.defineFlow(
  {
    name: 'mealPlanFlow',
    inputSchema: MealPlanInputSchema,
    outputSchema: MealPlanOutputSchema,
  },
  async input => {
    const {output} = await mealPlanPrompt(input);
    return output!;
  }
);
