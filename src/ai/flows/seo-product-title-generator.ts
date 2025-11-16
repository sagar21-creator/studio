'use server';

/**
 * @fileOverview A flow to generate SEO-optimized product titles based on a product description.
 *
 * - generateSeoProductTitle - A function that generates SEO-optimized titles for products.
 * - SeoProductTitleInput - The input type for the generateSeoProductTitle function.
 * - SeoProductTitleOutput - The return type for the generateSeoProductTitle function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SeoProductTitleInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product for which to generate an SEO-optimized title.'),
});
export type SeoProductTitleInput = z.infer<typeof SeoProductTitleInputSchema>;

const SeoProductTitleOutputSchema = z.object({
  seoTitle: z.string().describe('The SEO-optimized title for the product.'),
});
export type SeoProductTitleOutput = z.infer<typeof SeoProductTitleOutputSchema>;

export async function generateSeoProductTitle(input: SeoProductTitleInput): Promise<SeoProductTitleOutput> {
  return seoProductTitleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'seoProductTitlePrompt',
  input: {schema: SeoProductTitleInputSchema},
  output: {schema: SeoProductTitleOutputSchema},
  prompt: `You are an SEO expert specializing in creating optimized product titles.

  Generate an SEO-optimized title for the following product description:
  {{{productDescription}}}
  
  The title should be concise, include relevant keywords, and be attractive to potential customers.
  Keep the title under 60 characters. Focus on the product features and its benefits.
  Do not start the title with "Product". Make it conversational.
  Avoid buzzwords like "Best", "Amazing", "Fantastic" etc.
  Return only the title of the product.
  `, config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const seoProductTitleFlow = ai.defineFlow(
  {
    name: 'seoProductTitleFlow',
    inputSchema: SeoProductTitleInputSchema,
    outputSchema: SeoProductTitleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
