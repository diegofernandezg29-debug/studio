'use server';

/**
 * @fileOverview Explains the algorithm used for calculating the average property price per square meter.
 *
 * - explainAveragePriceAlgorithm - A function that explains the algorithm.
 * - ExplainAveragePriceAlgorithmInput - The input type for the explainAveragePriceAlgorithm function.
 * - ExplainAveragePriceAlgorithmOutput - The return type for the explainAveragePriceAlgorithm function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainAveragePriceAlgorithmInputSchema = z.object({
  filterRadius: z.number().describe('The radius in meters to filter properties within.'),
  propertyType: z.string().describe('The type of property to filter by.'),
});
export type ExplainAveragePriceAlgorithmInput = z.infer<
  typeof ExplainAveragePriceAlgorithmInputSchema
>;

const ExplainAveragePriceAlgorithmOutputSchema = z.object({
  explanation: z
    .string()
    .describe(
      'A detailed explanation of the algorithm used to calculate the average property price per square meter within the specified filter radius, including how outliers are handled and the weighting of different property characteristics.'
    ),
});
export type ExplainAveragePriceAlgorithmOutput = z.infer<
  typeof ExplainAveragePriceAlgorithmOutputSchema
>;

export async function explainAveragePriceAlgorithm(
  input: ExplainAveragePriceAlgorithmInput
): Promise<ExplainAveragePriceAlgorithmOutput> {
  return explainAveragePriceAlgorithmFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainAveragePriceAlgorithmPrompt',
  input: {schema: ExplainAveragePriceAlgorithmInputSchema},
  output: {schema: ExplainAveragePriceAlgorithmOutputSchema},
  prompt: `You are an expert in property valuation and statistical analysis. A user has requested an explanation of the algorithm used to calculate the average property price per square meter (USD/m²) within a specific radius and for a specific property type. Provide a clear, detailed, and easy-to-understand explanation of the algorithm. Include the following:

  1.  How the average price per square meter is calculated from the raw data.
  2.  How the system filters properties based on the specified radius ({{{filterRadius}}} meters) and property type ({{{propertyType}}}).
  3.  How outliers are handled in the calculation to prevent skewed results.
  4.  Whether any weighting is applied to different property characteristics (e.g., age, condition, location within the radius) and, if so, how this weighting is determined and applied.
  5.  Any assumptions made by the algorithm.

  The explanation should be suitable for someone with a general understanding of property valuation concepts but not necessarily a background in statistics.
`,
});

const explainAveragePriceAlgorithmFlow = ai.defineFlow(
  {
    name: 'explainAveragePriceAlgorithmFlow',
    inputSchema: ExplainAveragePriceAlgorithmInputSchema,
    outputSchema: ExplainAveragePriceAlgorithmOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
