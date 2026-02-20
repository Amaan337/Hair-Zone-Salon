'use server';
/**
 * @fileOverview Contact form notification flow with Resend integration.
 *
 * This flow handles email notifications for new contact form submissions.
 * It is optimized for speed by directly sending the raw user information
 * via Resend, ensuring reliability across all devices including mobile.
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
    // Use a direct format to ensure maximum speed and prevent timeouts on mobile
    const formattedText = `New inquiry received from Unisex Premium Salon:\n\n` +
                          `Customer Details:\n` +
                          `Name: ${input.name}\n` +
                          `Email: ${input.email}\n\n` +
                          `Message Content:\n` +
                          `"${input.message}"\n\n` +
                          `--- Notification generated automatically ---`;
    
    let emailSent = false;
    
    try {
      // Only attempt to send if the API key is present
      if (process.env.RESEND_API_KEY) {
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
    }

    return {
      status: 'success',
      formattedNotification: formattedText,
      emailSent,
    };
  }
);
