'use server';

/**
 * @fileOverview Generates SEO-optimized meta descriptions for products.
 *
 * - generateSeoDescription - A function that generates an SEO-optimized meta description for a product.
 * - SEOMetaDescriptionInput - The input type for the generateSeoDescription function.
 * - SEOMetaDescriptionOutput - The return type for the generateSeoDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SEOMetaDescriptionInputSchema = z.object({
  productDescription: z
    .string()
    .describe('The description of the product for which to generate a meta description.'),
});
export type SEOMetaDescriptionInput = z.infer<typeof SEOMetaDescriptionInputSchema>;

const SEOMetaDescriptionOutputSchema = z.object({
  metaDescription: z
    .string()
    .describe('The SEO-optimized meta description for the product.'),
});
export type SEOMetaDescriptionOutput = z.infer<typeof SEOMetaDescriptionOutputSchema>;

export async function generateSeoDescription(
  input: SEOMetaDescriptionInput
): Promise<SEOMetaDescriptionOutput> {
  return seoMetaDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'seoMetaDescriptionPrompt',
  input: {schema: SEOMetaDescriptionInputSchema},
  output: {schema: SEOMetaDescriptionOutputSchema},
  prompt: `You are an SEO expert. Generate a compelling and concise meta description for the following product description, optimized to attract customers and improve search engine ranking. The meta description should be no more than 160 characters.

Product Description: {{{productDescription}}}`,
});

const seoMetaDescriptionFlow = ai.defineFlow(
  {
    name: 'seoMetaDescriptionFlow',
    inputSchema: SEOMetaDescriptionInputSchema,
    outputSchema: SEOMetaDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
