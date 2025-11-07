import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { GitBranch, BrainCircuit, Leaf } from 'lucide-react';

const benefits = [
  {
    icon: <GitBranch className="h-10 w-10" />,
    title: 'Boosts Flexibility',
    description: 'Gracefully lengthen your muscles and increase your range of motion.',
    animation: 'animate-float',
  },
  {
    icon: <BrainCircuit className="h-10 w-10" />,
    title: 'Improves Focus',
    description: 'Cultivate mental clarity and a state of calm awareness.',
    animation: 'animate-float [animation-delay:-2s]',
  },
  {
    icon: <Leaf className="h-10 w-10" />,
    title: 'Relieves Stress',
    description: 'Release tension from your body and mind, finding your inner peace.',
    animation: 'animate-float [animation-delay:-4s]',
  },
];

export function BenefitsSection() {
  return (
    <section id="benefits" className="w-full bg-background/80 py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl glow-text">
            A Flow of Golden Benefits
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Yoga is more than just a practice; it's a path to a more vibrant
            life.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {benefits.map((benefit) => (
            <Card
              key={benefit.title}
              className={`glassmorphic-card text-center ${benefit.animation}`}
            >
              <CardHeader className="items-center">
                <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/20 text-primary glow-box-sm">
                  {benefit.icon}
                </div>
                <CardTitle className="font-headline text-2xl">
                  {benefit.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-foreground/70">{benefit.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
