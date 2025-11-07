import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { MandalaBg } from '../icons/mandala-bg';

export function AboutSection() {
  const aboutImage = PlaceHolderImages.find((p) => p.id === 'about-yogi');

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-background py-20 md:py-32"
    >
      <MandalaBg className="absolute -left-1/4 -top-1/4 z-0 h-[800px] w-[800px] text-primary opacity-5" />
      <MandalaBg className="absolute -right-1/4 -bottom-1/4 z-0 h-[800px] w-[800px] text-primary opacity-5" />

      <div className="container relative z-10 mx-auto grid grid-cols-1 items-center gap-12 px-4 md:grid-cols-2 md:px-6 lg:gap-20">
        <div className="relative flex items-center justify-center">
          {aboutImage && (
            <div className="relative h-[400px] w-[300px] md:h-[500px] md:w-[400px]">
              <div className="absolute inset-0 animate-[pulse-glow_5s_ease-in-out_infinite] rounded-full bg-primary/10 blur-2xl" />
              <Image
                src={aboutImage.imageUrl}
                alt={aboutImage.description}
                data-ai-hint={aboutImage.imageHint}
                fill
                className="z-10 object-contain"
              />
            </div>
          )}
        </div>
        <div className="space-y-6">
          <h2 className="font-headline text-4xl font-bold text-foreground md:text-5xl">
            The Light Within
          </h2>
          <blockquote className="border-l-4 border-primary pl-6 italic">
            <p className="text-xl font-medium text-foreground/80 md:text-2xl">
              "Yoga is not just movement — it is a light that, once lit, will
              never dim. The better your practice, the brighter the flame."
            </p>
          </blockquote>
          <p className="text-lg text-foreground/70">
            At GoldenFlow, we believe yoga is a sacred journey to reconnect with
            your true self. It's a practice that harmonizes the mind, body, and
            spirit, leading to profound peace and self-awareness. Our mission is
            to provide a serene, supportive space for you to explore this path.
          </p>
        </div>
      </div>
    </section>
  );
}
