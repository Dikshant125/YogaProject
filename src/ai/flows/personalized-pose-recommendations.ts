'use server';

/**
 * @fileOverview A personalized yoga pose recommendation AI agent.
 *
 * - personalizedPoseRecommendations - A function that handles the pose recommendation process.
 * - PersonalizedPoseRecommendationsInput - The input type for the personalizedPoseRecommendations function.
 * - PersonalizedPoseRecommendationsOutput - The return type for the personalizedPoseRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedPoseRecommendationsInputSchema = z.object({
  experienceLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe("The user's yoga experience level."),
  goals: z
    .string()
    .describe(
      "The user's goals for their yoga practice, such as improving flexibility, reducing stress, or building strength."
    ),
  historicalInteractionData: z
    .string()
    .describe(
      'Historical data of user interactions with yoga poses, including frequency, duration, and ratings.'
    ),
});
export type PersonalizedPoseRecommendationsInput = z.infer<
  typeof PersonalizedPoseRecommendationsInputSchema
>;

const PersonalizedPoseRecommendationsOutputSchema = z.object({
  recommendedPoses: z
    .array(
      z.object({
        name: z.string().describe('The name of the yoga pose.'),
        instructions: z
          .string()
          .describe('Step-by-step instructions on how to perform the pose.'),
      })
    )
    .describe(
      'A list of personalized yoga pose recommendations, each with a name and instructions.'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why these poses are recommended based on the input data.'
    ),
});
export type PersonalizedPoseRecommendationsOutput = z.infer<
  typeof PersonalizedPoseRecommendationsOutputSchema
>;

export async function personalizedPoseRecommendations(
  input: PersonalizedPoseRecommendationsInput
): Promise<PersonalizedPoseRecommendationsOutput> {
  return personalizedPoseRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedPoseRecommendationsPrompt',
  input: {schema: PersonalizedPoseRecommendationsInputSchema},
  output: {schema: PersonalizedPoseRecommendationsOutputSchema},
  prompt: `You are an AI yoga instructor that provides personalized yoga pose recommendations based on user's experience level, goals, and historical interaction data.

  You can recommend poses from the following list:
  - Mountain Pose (Tadasana)
  - Downward-Facing Dog (Adho Mukha Svanasana)
  - Warrior I (Virabhadrasana I)
  - Warrior II (Virabhadrasana II)
  - Triangle Pose (Trikonasana)
  - Tree Pose (Vrksasana)
  - Bridge Pose (Setu Bandhasana)
  - Cat-Cow Stretch (Marjaryasana-Bitilasana)
  - Cobra Pose (Bhujangasana)
  - Child's Pose (Balasana)
  - Seated Forward Bend (Paschimottanasana)
  - Corpse Pose (Savasana)
  - Plank Pose (Phalakasana)
  - Four-Limbed Staff Pose (Chaturanga Dandasana)
  - Upward-Facing Dog (Urdhva Mukha Svanasana)
  - Half Moon Pose (Ardha Chandrasana)
  - Crow Pose (Bakasana)
  - Headstand (Sirsasana)
  - Shoulder Stand (Salamba Sarvangasana)
  - Wheel Pose (Urdhva Dhanurasana)
  - Pigeon Pose (Eka Pada Rajakapotasana)
  - Garland Pose (Malasana)
  - Eagle Pose (Garudasana)

  Experience Level: {{{experienceLevel}}}
  Goals: {{{goals}}}
  Historical Interaction Data: {{{historicalInteractionData}}}

  Provide a list of recommended poses, each with a name and detailed step-by-step instructions on how to perform it. Also provide a reasoning for the recommendations.
  Format the output as a JSON object with 'recommendedPoses' (an array of objects with 'name' and 'instructions') and 'reasoning' fields.
  `,
});

const personalizedPoseRecommendationsFlow = ai.defineFlow(
  {
    name: 'personalizedPoseRecommendationsFlow',
    inputSchema: PersonalizedPoseRecommendationsInputSchema,
    outputSchema: PersonalizedPoseRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
