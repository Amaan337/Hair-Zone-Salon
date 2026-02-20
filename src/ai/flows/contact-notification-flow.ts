'use server';
/**
 * @fileOverview Contact form notification flow.
 *
 * This flow processes contact messages and prepares them for the admin email.
 * To send real emails to an inbox, you must integrate an email provider like Resend.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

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
 * Server action to process contact messages.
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
    const { output } = await notificationPrompt(input);
    
    /**
     * NOTE FOR PRODUCTION:
     * To receive this notification in your real Gmail/Outlook inbox (khanamaan0287@gmail.com),
     * you need to use an email API. 
     * 
     * Example using Resend:
     * 1. Run: npm install resend
     * 2. Add RESEND_API_KEY to your .env
     * 3. Uncomment this code:
     * 
     * const resend = new (await import('resend')).Resend(process.env.RESEND_API_KEY);
     * await resend.emails.send({
     *   from: 'Salon Notifications <onboarding@resend.dev>',
     *   to: input.adminEmail,
     *   subject: `New Inquiry from ${input.name}`,
     *   text: output || 'New contact message received.',
     * });
     */

    console.log(`[Notification System] Notification prepared for: ${input.adminEmail}`);
    console.log(`[Summary for Admin]: ${output}`);

    return {
      status: 'success',
      formattedNotification: output || 'New contact message received.',
    };
  }
);
