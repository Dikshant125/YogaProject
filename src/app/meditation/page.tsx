'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  personalizedPoseRecommendations,
  PersonalizedPoseRecommendationsOutput,
} from '@/ai/flows/personalized-pose-recommendations';
import { Loader2, Wand2, Star } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function MeditationPage() {
  const [experienceLevel, setExperienceLevel] = useState('beginner');
  const [goals, setGoals] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] =
    useState<PersonalizedPoseRecommendationsOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setRecommendations(null);

    try {
      const result = await personalizedPoseRecommendations({
        experienceLevel: experienceLevel as 'beginner' | 'intermediate' | 'advanced',
        goals,
        historicalInteractionData: 'User is new.', // Placeholder
      });
      setRecommendations(result);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      // Optionally, set an error state to show in the UI
    } finally {
      setLoading(false);
    }
  };
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'pose-lotus');

  return (
    <div className="bg-background text-foreground">
      <section className="relative h-[50vh] min-h-[400px] w-full flex items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-primary/10 to-background" />
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                data-ai-hint={heroImage.imageHint}
                fill
                className="absolute inset-0 z-0 object-cover opacity-10 mix-blend-soft-light"
                priority
            />
        )}
        <div className="relative z-10 p-4">
            <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground md:text-7xl">
                Personalized Meditation
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/70 md:text-xl">
                Find your inner peace with AI-powered yoga pose recommendations tailored just for you.
            </p>
        </div>
      </section>

      <main className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <div className="space-y-8">
            <h2 className="font-headline text-3xl font-bold">
              Craft Your Practice
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <Card className="glassmorphic-card">
                <CardHeader>
                  <CardTitle>Your Information</CardTitle>
                  <CardDescription>
                    Tell us about yourself to get personalized recommendations.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="experience">Yoga Experience Level</Label>
                    <Select
                      value={experienceLevel}
                      onValueChange={setExperienceLevel}
                    >
                      <SelectTrigger id="experience">
                        <SelectValue placeholder="Select your experience" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goals">
                      What are your goals for today's practice?
                    </Label>
                    <Textarea
                      id="goals"
                      placeholder="e.g., reduce stress, improve flexibility, build core strength..."
                      value={goals}
                      onChange={(e) => setGoals(e.target.value)}
                      rows={4}
                    />
                  </div>
                </CardContent>
                <CardFooter>
                  <Button
                    type="submit"
                    disabled={loading || !goals}
                    className="w-full group"
                  >
                    {loading ? (
                      <Loader2 className="animate-spin" />
                    ) : (
                      <>
                        <Wand2 className="mr-2 h-5 w-5 transition-transform group-hover:rotate-12" />
                        Get Recommendations
                      </>
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </div>

          <div className="space-y-8">
             <h2 className="font-headline text-3xl font-bold">
              Your Guided Flow
            </h2>
            {loading && (
              <Card className="glassmorphic-card animate-pulse">
                <CardHeader>
                    <div className="h-6 bg-muted rounded w-3/4"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-5/6"></div>
                    <div className="h-4 bg-muted rounded w-full"></div>
                    <div className="h-4 bg-muted rounded w-3/4"></div>
                </CardContent>
              </Card>
            )}
            {recommendations && (
              <Card className="glassmorphic-card glow-box-sm">
                <CardHeader>
                  <CardTitle>Your Personalized Flow</CardTitle>
                   <CardDescription>{recommendations.reasoning}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {recommendations.recommendedPoses.map((pose, index) => (
                      <AccordionItem value={`item-${index}`} key={pose.name}>
                        <AccordionTrigger className="font-semibold text-lg hover:no-underline">
                          <div className="flex items-center gap-3">
                            <Star className="h-5 w-5 text-primary" />
                            {pose.name}
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="prose prose-sm dark:prose-invert text-foreground/80 pl-8 pr-2">
                           <p className="whitespace-pre-line">{pose.instructions}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            )}
            {!loading && !recommendations && (
                <div className="flex flex-col items-center justify-center text-center text-foreground/60 h-full rounded-lg border-2 border-dashed border-primary/20 p-8">
                    <Wand2 className="h-12 w-12 mb-4" />
                    <p className="font-medium">Your personalized yoga flow will appear here.</p>
                    <p className="text-sm">Fill out the form and let our AI guide you.</p>
                </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
