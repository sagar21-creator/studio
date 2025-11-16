import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShoppingCart, Zap, Package } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { products } from '@/lib/products';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProducts = products.slice(0, 3);
  const placeholderImages = PlaceHolderImages;

  const getImageUrl = (id: string) => {
    return placeholderImages.find(img => img.id === id)?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400';
  };

  const getImageHint = (id: string) => {
    return placeholderImages.find(img => img.id === id)?.imageHint || 'product';
  };

  return (
    <div className="flex flex-col">
      <section className="relative w-full py-20 md:py-32 lg:py-40 animated-gradient">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto animate-in fade-in slide-in-from-top-12 duration-1000">
            <h1 className="text-4xl font-headline font-bold tracking-tighter text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Kalika Papers Hub
            </h1>
            <p className="mt-4 text-lg text-foreground/80 md:text-xl">
              Your trusted partner for quality disposable paper and plastic goods.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button asChild size="lg" className="group bg-accent text-accent-foreground hover:bg-accent/90 transition-transform duration-300 ease-in-out hover:scale-105">
                <Link href="/products">
                  View Products
                  <ShoppingCart className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="group transition-transform duration-300 ease-in-out hover:scale-105">
                <Link href="/contact">
                  Contact Us
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-top-12 duration-1000">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Why Choose Us?</h2>
            <p className="mt-3 max-w-2xl mx-auto text-muted-foreground md:text-lg">
              We provide top-notch products with unbeatable service.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000" style={{ animationDelay: `100ms` }}>
              <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary-foreground">
                    <Package className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Wide Variety</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">From plastic bags to paper dishes, we have a comprehensive range of disposable products.</p>
                </CardContent>
              </Card>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000" style={{ animationDelay: `200ms` }}>
              <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary-foreground">
                    <Zap className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Quick Service</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Fast and reliable delivery for all your urgent needs in and around Sinnar.</p>
                </CardContent>
              </Card>
            </div>
            <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000" style={{ animationDelay: `300ms` }}>
              <Card className="text-center bg-card/50 backdrop-blur-sm border-border/50 hover:shadow-lg transition-shadow h-full">
                <CardHeader>
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary-foreground">
                    <ShoppingCart className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="font-headline mt-4">Easy Ordering</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">Order easily via Phone, Email, or directly through our WhatsApp catalog.</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-secondary">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12 animate-in fade-in slide-in-from-top-12 duration-1000">
            <h2 className="text-3xl font-headline font-bold tracking-tighter sm:text-4xl">Featured Products</h2>
            <p className="mt-3 max-w-2xl mx-auto text-muted-foreground md:text-lg">
              Check out some of our most popular items.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, i) => (
              <div key={product.id} className="animate-in fade-in slide-in-from-bottom-12 duration-1000" style={{ animationDelay: `${i * 150}ms` }}>
                <Card className="overflow-hidden group hover:shadow-xl transition-all duration-300 ease-in-out transform hover:-translate-y-2 h-full">
                  <CardHeader className="p-0">
                    <div className="aspect-w-16 aspect-h-9 overflow-hidden">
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
                  <CardContent className="p-6 flex flex-col">
                    <CardTitle className="font-headline text-xl mb-2 flex-grow">{product.name}</CardTitle>
                    <p className="text-lg font-semibold text-primary">₹{product.price}</p>
                    <p className="text-muted-foreground mt-2 text-sm">{product.description}</p>
                     <Button asChild className="mt-4 w-full bg-accent text-accent-foreground hover:bg-accent/90">
                      <a href="https://wa.me/c/917558369158" target="_blank" rel="noopener noreferrer">
                        Order Now
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild size="lg" variant="link" className="text-accent text-lg">
              <Link href="/products">
                See All Products <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
