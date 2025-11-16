// products/page.tsx
"use client";

import Image from 'next/image';
import { Metadata } from 'next';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useStaggeredFadeIn } from '@/hooks/use-gsap-animation';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// We can't export metadata from a client component, but we can keep it for reference
// export const metadata: Metadata = {
//   title: 'Our Products',
//   description: 'Explore the full range of disposable products offered by Kalika Papers Hub, including plastic bags, paper plates, cups, and more.',
// };

export default function ProductsPage() {
  const placeholderImages = PlaceHolderImages;
  const productsGridRef = useStaggeredFadeIn<HTMLDivElement>();
  const pageHeaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pageHeaderRef.current) {
       gsap.fromTo(pageHeaderRef.current.children, 
        { opacity: 0, y: 30 }, 
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out' }
      );
    }
  }, []);

  const getImageUrl = (id: string) => {
    return placeholderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400';
  };

  const getImageHint = (id: string) => {
    return placeholderImages.find(img => img.id === id)?.imageHint || 'product';
  };

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-20">
        <div ref={pageHeaderRef} className="text-center mb-12">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-5xl">Our Product Catalog</h1>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground md:text-lg">
            Find all the disposable goods you need for your business or event.
          </p>
        </div>

        <div ref={productsGridRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden group flex flex-col hover:shadow-2xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 h-full">
              <CardHeader className="p-0">
                <div className="aspect-w-16 aspect-h-10 overflow-hidden">
                  <Image
                    src={getImageUrl(product.id)}
                    alt={product.name}
                    data-ai-hint={getImageHint(product.id)}
                    width={600}
                    height={400}
                    className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex flex-col flex-grow">
                <CardTitle className="font-headline text-lg mb-2 flex-grow">{product.name}</CardTitle>
                <p className="text-muted-foreground mt-1 text-sm">{product.description}</p>
                <div className="mt-4 flex justify-between items-center">
                  <p className="text-xl font-semibold text-primary">₹{product.price}</p>
                </div>
                 <Button asChild className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <a href="https://wa.me/c/917558369158" target="_blank" rel="noopener noreferrer">
                    Order Now
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
