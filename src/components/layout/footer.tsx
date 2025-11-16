import Link from 'next/link';
import { Phone, Mail, MessageSquare } from 'lucide-react';
import Logo from '@/components/logo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm">
              Your premier supplier for disposable paper and plastic products in Sinnar.
            </p>
          </div>
          <div className="grid gap-4">
            <h3 className="font-semibold font-headline">Quick Links</h3>
            <Link href="/" className="text-sm hover:text-primary transition-colors">Home</Link>
            <Link href="/products" className="text-sm hover:text-primary transition-colors">Products</Link>
            <Link href="/contact" className="text-sm hover:text-primary transition-colors">Contact</Link>
            <Link href="/seo-tools" className="text-sm hover:text-primary transition-colors">SEO Tools</Link>
          </div>
          <div className="grid gap-4">
            <h3 className="font-semibold font-headline">Contact Us</h3>
            <a href="tel:+917558369158" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
              <Phone className="h-4 w-4" />
              <span>+91 75583 69158</span>
            </a>
            <a href="mailto:rajdhonnar@gmail.com" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
              <Mail className="h-4 w-4" />
              <span>rajdhonnar@gmail.com</span>
            </a>
            <a href="https://wa.me/917558369158" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm hover:text-primary transition-colors">
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
             <p className="text-sm">Gala No. 4, Near Navjeevan Day School, Dubere Naka, Sinnar</p>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>&copy; {currentYear} Kalika Papers Hub. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
