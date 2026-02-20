'use server';
/**
 * @fileOverview Contact form notification flow with Resend integration.
 *
 * This flow processes contact messages. It attempts to format them using AI
 * (if a Gemini key is available) and sends them to the admin via Resend.
 * If AI fails, it sends the original raw message.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { Resend } from 'resend';

// Initialize Resend with the API Key from environment variables
const resend = new Resend(process.env.RESEND_API_KEY);

const ContactNotificationInputSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  message: z.string(),
  adminEmail: z.string().email(),
});
export type ContactNotificationInput = z.infer<typeof ContactNotificationInputSchema>;

const ContactNotificationOutputSchema = z.object({
  status: z.string(),
  formattedNotification: z.string(),
  emailSent: z.boolean(),
});
export type ContactNotificationOutput = z.infer<typeof ContactNotificationOutputSchema>;

const notificationPrompt = ai.definePrompt({
  name: 'contactNotificationPrompt',
  input: { schema: ContactNotificationInputSchema },
  output: { schema: z.string() },
  prompt: `You are an assistant for Unisex Premium Salon.
  
A new contact form has been submitted by a customer. Please format a professional, concise summary for the salon administrator ({{{adminEmail}}}).

Customer Details:
Name: {{{name}}}
Email: {{{email}}}
Message: {{{message}}}

Instructions:
1. Summarize the customer's request clearly.
2. Suggest the best next step for the admin (e.g., call back, email back, etc.).
3. Keep the tone professional and helpful.`,
});

/**
 * Server action to process contact messages and send email.
 */
export async function processContactMessage(input: ContactNotificationInput): Promise<ContactNotificationOutput> {
  return contactNotificationFlow(input);
}

const contactNotificationFlow = ai.defineFlow(
  {
    name: 'contactNotificationFlow',
    inputSchema: ContactNotificationInputSchema,
    outputSchema: ContactNotificationOutputSchema,
  },
  async (input) => {
    // 1. Prepare fallback text in case AI fails (e.g. no API key)
    let formattedText = `New customer inquiry received:\n\nName: ${input.name}\nEmail: ${input.email}\nMessage: ${input.message}`;
    
    // 2. Try to generate formatted notification using Gemini
    try {
      const { output } = await notificationPrompt(input);
      if (output) {
        formattedText = output;
      }
    } catch (e) {
      // AI formatting failed (likely due to missing Gemini key). 
      // We proceed with the fallback text.
    }

    // 3. Send email via Resend
    let emailSent = false;
    try {
      if (!process.env.RESEND_API_KEY) {
        // Log locally but don't crash the flow
      } else {
        const { data, error } = await resend.emails.send({
          from: 'onboarding@resend.dev',
          to: input.adminEmail,
          subject: `New Customer Inquiry: ${input.name}`,
          text: formattedText,
        });

        if (!error) {
          emailSent = true;
        }
      }
    } catch (error) {
      // Handle unexpected errors silently to keep UI smooth
    }

    return {
      status: 'success',
      formattedNotification: formattedText,
      emailSent,
    };
  }
);
