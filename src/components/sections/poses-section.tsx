'use client';
import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';
import Image from 'next/image';
import {
  CheckCircle,
  Heart,
  Brain,
  Bone,
  Forward,
  Triangle,
  Mountain,
  Wind,
  Shield,
  Users,
  VenetianMask,
  Star,
  Waves,
  Sun,
  Moon,
  Zap,
  RefreshCw,
  Bird,
} from 'lucide-react';

// Icon mapping for body parts
const bodyPartIcon: Record<string, JSX.Element> = {
  Legs: <Bone className="h-6 w-6 text-primary" />,
  Core: <Heart className="h-6 w-6 text-primary" />,
  Mind: <Brain className="h-6 w-6 text-primary" />,
  Hips: <Bone className="h-6 w-6 text-primary" />,
  Shoulders: <Bone className="h-6 w-6 text-primary" />,
  Back: <Bone className="h-6 w-6 text-primary" />,
  Arms: <Bone className="h-6 w-6 text-primary" />,
  Spine: <Bone className="h-6 w-6 text-primary" />,
  Balance: <Brain className="h-6 w-6 text-primary" />,
};

type Pose = {
  name: string;
  icon: JSX.Element;
  image: string; // path in public/poses/
  description: string;
  benefits: string[];
  bodyParts: string[];
};

const poses: Pose[] = [
  {
    name: 'Warrior Pose',
    icon: <Forward className="h-10 w-10" />,
    image: '/warrior pose.png',
    description: 'A powerful standing pose that builds strength and confidence.',
    benefits: ['Strengthens legs and core', 'Improves balance and focus', 'Opens hips and chest'],
    bodyParts: ['Legs', 'Core', 'Shoulders'],
  },
  {
    name: 'Tree Pose',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22v-4M15 15l-3-3-3 3M12 12V2M7 7l-3 3 3 3M17 7l3 3-3 3"/>
      </svg>
    ),
    image: '/tree pose.jpg',
    description: 'A balancing pose that cultivates focus and grounding.',
    benefits: ['Enhances concentration', 'Strengthens standing leg', 'Improves posture'],
    bodyParts: ['Balance', 'Legs', 'Core'],
  },
  {
    name: 'Lotus Pose',
    icon: <Star className="h-10 w-10" />,
    image: '/lotus pose.png',
    description: 'A meditative seated posture symbolizing inner peace.',
    benefits: ['Opens hips', 'Calms the mind', 'Encourages deep breathing'],
    bodyParts: ['Hips', 'Spine', 'Mind'],
  },
  {
    name: 'Downward Dog',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 13.37L3.1 12l1.32.51L6.5 10l2.12 4.19.88 1.81 2.38-2.38 2.38 2.38.88-1.81L17.5 10l2.08 2.51L20.9 12l1.1 1.37"/>
      </svg>
    ),
    image: '/downward dog.png',
    description: 'A foundational inversion that lengthens the spine and energizes the body.',
    benefits: ['Stretches hamstrings and calves', 'Strengthens shoulders', 'Improves circulation'],
    bodyParts: ['Legs', 'Shoulders', 'Back'],
  },
  {
    name: 'Triangle Pose',
    icon: <Triangle className="h-10 w-10" />,
    image: '/traingle pose.jpg',
    description: 'A lateral stretch that opens the hips and side body.',
    benefits: ['Improves spinal mobility', 'Strengthens legs', 'Enhances balance'],
    bodyParts: ['Legs', 'Spine', 'Hips'],
  },
  {
    name: 'Mountain Pose',
    icon: <Mountain className="h-10 w-10" />,
    image: '/mountain pose.png',
    description: 'A grounding standing posture that refines alignment and awareness.',
    benefits: ['Improves posture', 'Builds stability', 'Cultivates mindful breathing'],
    bodyParts: ['Balance', 'Spine', 'Core'],
  },
  {
    name: 'Bridge Pose',
    icon: <Waves className="h-10 w-10" />,
    image: '/bridge pose.png',
    description: 'A gentle backbend that opens the chest and strengthens the posterior chain.',
    benefits: ['Strengthens glutes and back', 'Opens chest', 'Energizes the body'],
    bodyParts: ['Back', 'Core', 'Legs'],
  },
  {
    name: 'Cobra Pose',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.5 8.5L8 12l2.5 3.5"/>
        <path d="M16 8.5c-2.5 0-5 3.5-5 3.5s2.5 3.5 5 3.5"/>
        <path d="M2 12h6"/><path d="M22 12h-6"/>
      </svg>
    ),
    image: '/cobra pose.png',
    description: 'A heart-opening backbend that strengthens the spine.',
    benefits: ['Strengthens back', 'Opens chest and shoulders', 'Improves posture'],
    bodyParts: ['Back', 'Shoulders', 'Spine'],
  },
  {
    name: "Child's Pose",
    icon: <Users className="h-10 w-10" />,
    image: '/child pose.png',
    description: 'A restorative pose that releases the lower back and calms the nervous system.',
    benefits: ['Relaxes body and mind', 'Gently stretches hips', 'Soothes lower back'],
    bodyParts: ['Hips', 'Back', 'Mind'],
  },
  {
    name: 'Cat-Cow Pose',
    icon: <RefreshCw className="h-10 w-10" />,
    image: '/cow cat pose.png',
    description: 'A spinal articulation flow that warms up and mobilizes the back.',
    benefits: ['Improves spinal flexibility', 'Relieves tension', 'Coordinates breath and movement'],
    bodyParts: ['Spine', 'Back', 'Core'],
  },
  {
    name: 'Plank Pose',
    icon: <Zap className="h-10 w-10" />,
    image: '/plank pose.png',
    description: 'A core-strengthening posture that builds stability.',
    benefits: ['Strengthens core and arms', 'Improves endurance', 'Stabilizes shoulders'],
    bodyParts: ['Core', 'Arms', 'Shoulders'],
  },
  {
    name: 'Upward-Facing Dog',
    icon: <Sun className="h-10 w-10" />,
    image: '/upward facing dog.png',
    description: 'A strong backbend that opens the chest and engages the core.',
    benefits: ['Opens chest', 'Strengthens arms and wrists', 'Lengthens spine'],
    bodyParts: ['Back', 'Arms', 'Spine'],
  },
  {
    name: 'Half Moon Pose',
    icon: <Moon className="h-10 w-10" />,
    image: '/half moon pose.png',
    description: 'A balancing back-body opener that challenges stability.',
    benefits: ['Improves balance', 'Strengthens legs', 'Opens hips and chest'],
    bodyParts: ['Balance', 'Legs', 'Hips'],
  },
  {
    name: 'Crow Pose',
    icon: <Bird className="h-10 w-10" />,
    image: '/crow pose.png',
    description: 'An arm balance that builds focus and upper-body strength.',
    benefits: ['Strengthens arms and core', 'Enhances focus', 'Improves balance'],
    bodyParts: ['Arms', 'Core', 'Mind'],
  },
  {
    name: 'Pigeon Pose',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h2"/>
        <path d="M18 16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/>
        <path d="M12 12H4"/><path d="M20 12h-4"/>
      </svg>
    ),
    image: '/pigeon pose.png',
    description: 'A deep hip opener that releases tension and improves mobility.',
    benefits: ['Opens outer hips', 'Stretches hip flexors', 'Relieves lower back tightness'],
    bodyParts: ['Hips', 'Back', 'Spine'],
  },
  {
    name: 'Garland Pose',
    icon: <VenetianMask className="h-10 w-10" />,
    image: '/garland pose.png',
    description: 'A deep squat that mobilizes the ankles, knees, and hips.',
    benefits: ['Improves ankle mobility', 'Opens hips', 'Strengthens legs'],
    bodyParts: ['Hips', 'Legs', 'Spine'],
  },
  {
    name: 'Eagle Pose',
    icon: <Shield className="h-10 w-10" />,
    image: '/eagle pose.png',
    description: 'A twisting balance that wraps limbs to create focus and stability.',
    benefits: ['Strengthens legs', 'Improves balance', 'Opens shoulders'],
    bodyParts: ['Legs', 'Balance', 'Shoulders'],
  },
  {
    name: 'Corpse Pose',
    icon: <Wind className="h-10 w-10" />,
    image: '/corpse pose.png',
    description: 'A full-body relaxation that integrates practice and calms the mind.',
    benefits: ['Deep relaxation', 'Reduces stress', 'Improves awareness'],
    bodyParts: ['Mind', 'Spine', 'Balance'],
  },
  {
    name: 'Seated Forward Bend',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 18l-6-6 6-6"/><path d="M8 12h10"/>
      </svg>
    ),
    image: '/seated forward bend.png',
    description: 'A calming fold that lengthens hamstrings and the back body.',
    benefits: ['Stretches hamstrings', 'Lengthens spine', 'Soothes the mind'],
    bodyParts: ['Legs', 'Spine', 'Mind'],
  },
  // {
  //   name: 'Fish Pose',
  //   icon: (
  //     <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" viewBox="0 0 24 24" fill="none"
  //       stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
  //       <circle cx="12" cy="12" r="10"/>
  //       <circle cx="12" cy="12" r="6"/>
  //       <circle cx="12" cy="12" r="2"/>
  //     </svg>
  //   ),
  //   image: '/poses/pose-fish.jpg',
  //   description: 'A reclining chest opener that encourages expansive breathing.',
  //   benefits: ['Opens chest and throat', 'Strengthens upper back', 'Improves respiration'],
  //   bodyParts: ['Chest', 'Back', 'Spine'],
  // },
  // {
  //   name: 'Boat Pose',
  //   icon: <Zap className="h-10 w-10" />,
  //   image: '/poses/pose-boat.jpg',
  //   description: 'A core-focused balance that builds abdominal strength.',
  //   benefits: ['Strengthens abs and hip flexors', 'Improves balance', 'Builds endurance'],
  //   bodyParts: ['Core', 'Hips', 'Balance'],
  // },
  // {
  //   name: 'Camel Pose',
  //   icon: <Mountain className="h-10 w-10" />,
  //   image: '/poses/pose-camel.jpg',
  //   description: 'A deep backbend that expands the front body.',
  //   benefits: ['Opens chest and shoulders', 'Strengthens back', 'Improves posture'],
  //   bodyParts: ['Back', 'Shoulders', 'Spine'],
  // },
  // {
  //   name: 'Chair Pose',
  //   icon: <Shield className="h-10 w-10" />,
  //   image: '/poses/pose-chair.jpg',
  //   description: 'A strong standing squat that fires up the legs and core.',
  //   benefits: ['Strengthens quads and glutes', 'Engages core', 'Improves endurance'],
  //   bodyParts: ['Legs', 'Core', 'Back'],
  // },
  {
    name: 'Triangle Reverse',
    icon: <Triangle className="h-10 w-10" />,
    image: '/reverse triangle.png',
    description: 'A lateral back-body opener that enhances spinal rotation.',
    benefits: ['Improves mobility', 'Stretches obliques', 'Strengthens legs'],
    bodyParts: ['Spine', 'Legs', 'Hips'],
  },
];

export function PosesSection() {
  const [selectedPose, setSelectedPose] = useState<Pose | null>(null);

  return (
    <section id="poses" className="w-full py-20 md:py-32 wavy-gradient-bg">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl glow-text">
            Explore the Sacred Poses
          </h2>
          <p className="mt-4 text-lg text-foreground/70">
            Each pose is a gateway to inner peace and physical well-being. Click to discover their secrets.
          </p>
        </div>

        <Dialog>
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-5">
            {poses.map((pose) => (
              <DialogTrigger
                key={pose.name}
                asChild
                onClick={() => setSelectedPose(pose)}
              >
                <Card className="group glassmorphic-card cursor-pointer overflow-hidden text-center transition-all duration-300 hover:-translate-y-2 hover:glow-box-md">
                  <CardContent className="flex flex-col items-center justify-center p-6 md:p-8">
                    <div className="text-primary transition-transform duration-300 group-hover:scale-110">
                      {pose.icon}
                    </div>
                    <h3 className="mt-4 font-headline text-lg md:text-xl font-semibold text-foreground">
                      {pose.name}
                    </h3>
                  </CardContent>
                </Card>
              </DialogTrigger>
            ))}
          </div>

          {selectedPose && (
            <DialogContent className="max-w-4xl glassmorphic-card p-0" onInteractOutside={() => setSelectedPose(null)}>
              <div className="grid md:grid-cols-2">
                <div className="relative h-64 md:h-auto">
                  <Image
                    src={selectedPose.image}
                    alt={selectedPose.name}
                    fill
                    className="object-cover rounded-l-lg"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
                </div>
                <div className="p-8">
                  <DialogHeader>
                    <DialogTitle className="font-headline text-3xl text-foreground">
                      {selectedPose.name}
                    </DialogTitle>
                    <DialogDescription className="text-foreground/70 pt-2">
                      {selectedPose.description}
                    </DialogDescription>
                  </DialogHeader>

                  <div className="mt-6 space-y-6">
                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Benefits</h4>
                      <ul className="space-y-2 text-foreground/80">
                        {selectedPose.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle className="h-5 w-5 text-primary mt-0.5 shrink-0" /> {b}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-foreground mb-3">Major body parts involved</h4>
                      <div className="flex flex-wrap gap-4 text-foreground/80">
                        {selectedPose.bodyParts.map((part) => (
                          <div key={part} className="flex flex-col items-center gap-1">
                            {bodyPartIcon[part] ?? <Bone className="h-6 w-6 text-primary" />}
                            <span className="text-xs">{part}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </div>
    </section>
  );
}