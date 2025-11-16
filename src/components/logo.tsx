import Link from 'next/link';
import { Paperclip } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn(
        'flex items-center gap-2 text-xl font-bold font-headline group',
        className
      )}
    >
      <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
        <Paperclip className="h-5 w-5 text-primary group-hover:animate-pulse" />
      </div>
      <span>Kalika Papers</span>
    </Link>
  );
}
