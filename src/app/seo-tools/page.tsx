import { Metadata } from 'next';
import { SeoForm } from './seo-form';
import { Lightbulb } from 'lucide-react';

export const metadata: Metadata = {
  title: 'SEO Optimization Tools',
  description: 'Generate SEO-optimized product titles and meta descriptions for your products using our AI-powered tools.',
};

export default function SeoToolsPage() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">AI-Powered SEO Tools</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Boost your product's online visibility. Enter a product description and let our AI generate compelling, SEO-friendly titles and meta descriptions.
          </p>
        </div>

        <div className="flex items-start gap-4 p-4 rounded-lg bg-secondary border border-border mb-8">
          <Lightbulb className="h-8 w-8 text-primary mt-1" />
          <div>
            <h3 className="font-semibold text-foreground">How it Works</h3>
            <p className="text-sm text-muted-foreground">
              Simply paste your product details into the text box below. Then, click on the "Generate Title" or "Generate Meta Description" buttons to get AI-crafted suggestions tailored for search engines.
            </p>
          </div>
        </div>

        <SeoForm />
      </div>
    </div>
  );
}
