'use server';

/**
 * @fileOverview AI agent for suggesting alternative food options for a meal plan, explaining the nutritional reasons behind the suggestions.
 *
 * - smartFoodSwap - A function that handles the process of suggesting alternative food options.
 * - SmartFoodSwapInput - The input type for the smartFoodSwap function.
 * - SmartFoodSwapOutput - The return type for the smartFoodSwap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartFoodSwapInputSchema = z.object({
  meal: z.string().describe('The name of the meal to replace (e.g., breakfast, lunch, dinner).'),
  originalFood: z.string().describe('The food item to replace in the meal.'),
  userPreferences: z.string().optional().describe('The user food preferences such as allergies, intolerances, and dietary goals.'),
  foodCompositionData: z.string().describe('The food composition data, including nutritional information.'),
  recipeDB: z.string().describe('The recipes in JSON format.'),
});

export type SmartFoodSwapInput = z.infer<typeof SmartFoodSwapInputSchema>;

const SmartFoodSwapOutputSchema = z.object({
  suggestedFoods: z.array(z.string()).describe('An array of suggested food alternatives.'),
  explanations: z.array(z.string()).describe('An array of explanations for each food alternative.'),
});

export type SmartFoodSwapOutput = z.infer<typeof SmartFoodSwapOutputSchema>;

export async function smartFoodSwap(input: SmartFoodSwapInput): Promise<SmartFoodSwapOutput> {
  return smartFoodSwapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartFoodSwapPrompt',
  input: {schema: SmartFoodSwapInputSchema},
  output: {schema: SmartFoodSwapOutputSchema},
  prompt: `You are a nutritional expert who suggests alternative food options for a given meal, considering user preferences and nutritional information.

  The user wants to replace {{{originalFood}}} in their {{{meal}}} plan.

  User Preferences: {{{userPreferences}}}
  Food Composition Data: {{{foodCompositionData}}}
  Recipe Database: {{{recipeDB}}}

  Suggest alternative foods that are similar in macro targets (calories, protein, fat, carbs) and respect the user's preferences and constraints.
  Explain the reasons why each suggested food is a good replacement, focusing on nutritional aspects and how it aligns with the user's needs.

  Format the output as a JSON object with two arrays: suggestedFoods and explanations. Each array should contain the same number of elements, with the explanation at index i corresponding to the food at index i in the suggestedFoods array.
  `,
});

const smartFoodSwapFlow = ai.defineFlow(
  {
    name: 'smartFoodSwapFlow',
    inputSchema: SmartFoodSwapInputSchema,
    outputSchema: SmartFoodSwapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
