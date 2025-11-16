"use server";

import { generateSeoProductTitle } from "@/ai/flows/seo-product-title-generator";
import { generateSeoDescription } from "@/ai/flows/seo-meta-description-generator";
import { z } from "zod";

const formSchema = z.object({
  productDescription: z.string().min(10, "Please enter a description of at least 10 characters."),
});

interface FormState {
  title?: string;
  metaDescription?: string;
  error?: string;
}

export async function generateTitleAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    productDescription: formData.get('productDescription'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.productDescription?.[0],
    };
  }

  try {
    const result = await generateSeoProductTitle({
      productDescription: validatedFields.data.productDescription,
    });
    return { title: result.seoTitle };
  } catch (e: any) {
    return { error: e.message || "Failed to generate title." };
  }
}

export async function generateDescriptionAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    productDescription: formData.get('productDescription'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.productDescription?.[0],
    };
  }

  try {
    const result = await generateSeoDescription({
      productDescription: validatedFields.data.productDescription,
    });
    return { metaDescription: result.metaDescription };
  } catch (e: any) {
    return { error: e.message || "Failed to generate meta description." };
  }
}
