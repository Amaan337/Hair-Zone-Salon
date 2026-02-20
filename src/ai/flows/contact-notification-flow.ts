'use server';
/**
 * @fileOverview Contact form notification flow with Resend integration.
 * 
 * This flow is optimized for maximum speed and reliability, especially 
 * for mobile devices. It formats user data into a clean notification 
 * and sends it directly via Resend to avoid timeouts on slow connections.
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

/**
 * Server action to process contact messages and send email.
 * Optimized for mobile speed by avoiding heavy AI processing.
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
    // 1. Direct formatting for speed (No AI processing to avoid mobile timeouts)
    const formattedText = `New inquiry received from Unisex Premium Salon:\n\n` +
                          `Customer Details:\n` +
                          `Name: ${input.name}\n` +
                          `Email: ${input.email}\n\n` +
                          `Message Content:\n` +
                          `"${input.message}"\n\n` +
                          `--- Notification generated automatically ---`;
    
    let emailSent = false;
    
    try {
      // 2. Only attempt to send if the API key is present
      if (process.env.RESEND_API_KEY) {
        // Use Resend to send the email to the admin
        const { error } = await resend.emails.send({
          from: 'onboarding@resend.dev',
          to: input.adminEmail,
          subject: `Contact Inquiry: ${input.name}`,
          text: formattedText,
        });

        if (!error) {
          emailSent = true;
        }
      }
    } catch (error) {
      // Fail silently to ensure the UI still shows success as the DB is already updated
      // Logging skipped for central handling
    }

    return {
      status: 'success',
      formattedNotification: formattedText,
      emailSent,
    };
  }
);
