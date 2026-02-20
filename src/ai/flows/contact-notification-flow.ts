'use server';
/**
 * @fileOverview Contact form notification flow.
 *
 * This flow processes contact messages and prepares them for the admin email.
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
  
A new contact form has been submitted. Please format a professional notification message for the admin ({{{adminEmail}}}).

Details:
From: {{{name}}} ({{{email}}})
Message: {{{message}}}

Please summarize the request and provide a clear action item for the admin.`,
});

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
    
    // In a production environment with an email provider (like Resend), 
    // you would call their API here to send the actual email to khanamaan0287@gmail.com.
    console.log(`[Notification System] Email queued for ${input.adminEmail}`);
    console.log(`[Content]: ${output}`);

    return {
      status: 'success',
      formattedNotification: output || 'New contact message received.',
    };
  }
);
