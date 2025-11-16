"use client";

import { useFormState, useFormStatus } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { Copy, Sparkles, FileText } from "lucide-react";
import { generateTitleAction, generateDescriptionAction } from "./actions";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Label } from "@/components/ui/label";

const initialState = {
  title: "",
  metaDescription: "",
  error: "",
};

function SubmitButton({ action }: { action: "title" | "description" }) {
  const { pending } = useFormStatus();
  const Icon = action === 'title' ? Sparkles : FileText;
  const text = action === 'title' ? 'Generate Title' : 'Generate Meta Description';
  
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto bg-accent text-accent-foreground hover:bg-accent/90">
      <Icon className="mr-2 h-4 w-4" />
      {pending ? "Generating..." : text}
    </Button>
  );
}

export function SeoForm() {
  const { toast } = useToast();
  const [formKey, setFormKey] = useState(0); 

  const [titleState, titleFormAction] = useFormState(generateTitleAction, initialState);
  const [descriptionState, descriptionFormAction] = useFormState(generateDescriptionAction, initialState);

  const [generatedTitle, setGeneratedTitle] = useState("");
  const [generatedDescription, setGeneratedDescription] = useState("");

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (titleState?.title) {
      setGeneratedTitle(titleState.title);
      setFormKey(prev => prev + 1); // Reset form to clear pending state for the other button
    }
    if (titleState?.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: titleState.error,
      });
    }
  }, [titleState, toast]);

  useEffect(() => {
    if (descriptionState?.metaDescription) {
      setGeneratedDescription(descriptionState.metaDescription);
      setFormKey(prev => prev + 1); // Reset form to clear pending state
    }
    if (descriptionState?.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: descriptionState.error,
      });
    }
  }, [descriptionState, toast]);

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${type} Copied!`,
      description: "The text has been copied to your clipboard.",
    });
  };

  return (
    <div>
      <Card>
        <CardContent className="p-6">
          <div className="grid gap-4">
             <div className="space-y-2">
                <Label htmlFor="productDescription" className="text-base font-medium">Product Description</Label>
                <form action={titleFormAction} key={`title-form-${formKey}`} ref={formRef} className="space-y-4">
                  <Textarea
                    id="productDescription"
                    name="productDescription"
                    placeholder="e.g., A pack of 100 high-quality, eco-friendly 8oz paper coffee cups with lids. Perfect for hot beverages like coffee, tea, and hot chocolate. Made from sustainably sourced paper and are fully biodegradable."
                    className="min-h-[150px] text-base"
                    required
                  />
                  <div className="flex flex-col sm:flex-row gap-4 justify-end">
                    <SubmitButton action="title" />
                  </div>
                </form>
                <form action={descriptionFormAction} key={`desc-form-${formKey}`} className="space-y-4">
                  {/* Hidden textarea to carry over the value */}
                   <Textarea
                    name="productDescription"
                    className="hidden"
                    value={formRef.current ? (formRef.current.elements.namedItem('productDescription') as HTMLTextAreaElement)?.value : ''}
                    readOnly
                  />
                  <div className="flex flex-col sm:flex-row gap-4 justify-end">
                    <SubmitButton action="description" />
                  </div>
                </form>
              </div>
          </div>
        </CardContent>
      </Card>
      
      <div className="mt-8 grid gap-8 md:grid-cols-2">
        {generatedTitle && (
          <Card className="bg-secondary">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-headline">Generated SEO Title</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedTitle, "Title")}>
                <Copy className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">{generatedTitle}</p>
            </CardContent>
          </Card>
        )}
        {generatedDescription && (
          <Card className="bg-secondary">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="font-headline">Generated Meta Description</CardTitle>
              <Button variant="ghost" size="icon" onClick={() => handleCopy(generatedDescription, "Description")}>
                <Copy className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{generatedDescription}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
