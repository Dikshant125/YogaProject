import { Button } from '@/components/ui/button';
import { Particles } from '@/components/ui/particles';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function HeroSection() {
  const lotusImage = PlaceHolderImages.find(p => p.id === 'lotus-silhouette');

  return (
    <section className="relative flex h-screen min-h-[700px] w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0 bg-gradient-to-br from-background via-primary/10 to-background" />
      <Particles count={40} className="absolute inset-0 z-0" />
      
      {lotusImage && (
        <Image
          src={lotusImage.imageUrl}
          alt={lotusImage.description}
          data-ai-hint={lotusImage.imageHint}
          fill
          className="absolute inset-0 z-0 object-cover opacity-5 mix-blend-soft-light"
        />
      )}

      <div className="relative z-10 flex flex-col items-center text-center">
        <h1 className="animate-shimmer-in bg-[linear-gradient(110deg,hsl(var(--foreground)),45%,hsl(var(--primary)),55%,hsl(var(--foreground)))] bg-[length:250%_100%] bg-clip-text font-headline text-5xl font-bold tracking-tight text-transparent md:text-7xl lg:text-8xl">
          Awaken Your Inner Self
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-foreground/70 md:text-xl">
          A journey of mind, body, and spirit. Discover the transformative
          power of yoga and unlock a more balanced, peaceful you.
        </p>
        <div className="mt-8">
          <Button
            size="lg"
            className="group rounded-full border border-primary/50 bg-primary/20 text-primary-foreground shadow-lg backdrop-blur-sm transition-all hover:bg-primary/30 hover:shadow-primary/20 hover:glow-box-sm"
          >
            Begin Your Journey
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  );
}
