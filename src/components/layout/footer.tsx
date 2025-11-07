import Link from 'next/link';
import { Twitter, Instagram, Youtube } from 'lucide-react';
import { LotusIcon } from '../icons/lotus-icon';

export function Footer() {
  return (
    <footer className="w-full bg-background/50 py-8">
      <div className="container mx-auto flex flex-col items-center gap-6 px-4 md:px-6">
        <div className="h-px w-full max-w-md bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="flex flex-col items-center gap-4">
          <LotusIcon className="h-10 w-10 text-primary opacity-80" />
          <p className="text-center text-sm text-foreground/70">
            Made with ✨ and Peace for Your Wellness
          </p>
        </div>
        <div className="flex items-center gap-6">
          <Link
            href="#"
            className="text-foreground/60 transition-colors hover:text-primary"
            aria-label="Twitter"
          >
            <Twitter className="h-5 w-5" />
          </Link>
          <Link
            href="#"
            className="text-foreground/60 transition-colors hover:text-primary"
            aria-label="Instagram"
          >
            <Instagram className="h-5 w-5" />
          </Link>
          <Link
            href="#"
            className="text-foreground/60 transition-colors hover:text-primary"
            aria-label="YouTube"
          >
            <Youtube className="h-5 w-5" />
          </Link>
        </div>
        <p className="text-xs text-foreground/50">
          © {new Date().getFullYear()} GoldenFlow Yoga. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
