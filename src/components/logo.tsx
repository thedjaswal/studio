import { HeartPulse } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2", className)}>
      <HeartPulse className="h-8 w-8 text-primary" />
      <span className="text-xl font-bold text-foreground font-headline">
        LIFECAREST<br/><span className="text-xs font-normal tracking-widest text-primary">HEALTHCARE SERVICES</span>
      </span>
    </Link>
  );
}
