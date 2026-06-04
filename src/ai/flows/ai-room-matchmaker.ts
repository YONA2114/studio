'use server';
/**
 * @fileOverview An AI-powered tool that suggests matching furniture and mattresses
 * from Green Wood Furniture's catalog based on a user-provided room photo and style.
 *
 * - aiRoomMatchmaker - A function that handles the AI room matching process.
 * - AIRoomMatchmakerInput - The input type for the aiRoomMatchmaker function.
 * - AIRoomMatchmakerOutput - The return type for the aiRoomMatchmaker function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIRoomMatchmakerInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of the user's room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AIRoomMatchmakerInput = z.infer<typeof AIRoomMatchmakerInputSchema>;

const AIRoomMatchmakerOutputSchema = z.object({
  suggestedFurniture: z.array(
    z.object({
      name: z.string().describe('The name of the suggested furniture piece.'),
      type: z
        .string()
        .describe('The type of furniture (e.g., "Sofa", "Mattress", "Wardrobe").'),
      reasonForMatch: z
        .string()
        .describe(
          "A brief explanation of why this furniture piece matches the room's style and existing decor."
        ),
      // In a real application, this would be a URL to an actual product image.
      // For this simulation, the AI will generate a descriptive placeholder.
      imageUrl: z.string().url().optional().describe('An optional URL to an image of the suggested furniture.'),
    })
  ).describe('A list of suggested furniture pieces that match the room.'),
  overallRecommendation: z.string().describe('An overall recommendation or summary of the room analysis.'),
});
export type AIRoomMatchmakerOutput = z.infer<typeof AIRoomMatchmakerOutputSchema>;

export async function aiRoomMatchmaker(input: AIRoomMatchmakerInput): Promise<AIRoomMatchmakerOutput> {
  return aiRoomMatchmakerFlow(input);
}

const aiRoomMatchmakerPrompt = ai.definePrompt({
  name: 'aiRoomMatchmakerPrompt',
  input: { schema: AIRoomMatchmakerInputSchema },
  output: { schema: AIRoomMatchmakerOutputSchema },
  prompt: `You are an expert interior designer and furniture consultant for Green Wood Furniture, a luxury modern furniture showroom.
Your task is to analyze a photo of a customer's room and suggest suitable furniture and mattresses from Green Wood Furniture's catalog that seamlessly match the room's style and existing decor.

Green Wood Furniture offers premium mattresses, wardrobes, shoe racks, curtains, sofas, custom furniture, double beds, office furniture, and dining tables. We specialize in a modern dark luxury UI aesthetic, with a warm wooden color palette including matte black, walnut brown, cream, and beige.

Analyze the provided room photo carefully. Identify the existing decor style, color palette, furniture types, and overall ambiance. Then, based on Green Wood Furniture's offerings, suggest specific furniture pieces that would complement the room. For each suggestion, provide a clear reason for why it's a good match.

Photo of the user's room: {{media url=photoDataUri}}

Provide your suggestions in a structured JSON format, including the name, type, and reason for the match for each suggested item. Also, provide an overall recommendation and summary of your analysis. If you can imagine a URL for a generated image of the furniture, include it.
`,
});

const aiRoomMatchmakerFlow = ai.defineFlow(
  {
    name: 'aiRoomMatchmakerFlow',
    inputSchema: AIRoomMatchmakerInputSchema,
    outputSchema: AIRoomMatchmakerOutputSchema,
  },
  async (input) => {
    const { output } = await aiRoomMatchmakerPrompt(input);
    return output!;
  }
);
