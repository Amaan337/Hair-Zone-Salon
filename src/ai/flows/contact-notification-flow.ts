'use server';
/**
 * @fileOverview Direct email notification service using Resend.
 * 
 * Optimized for maximum reliability and speed. This version bypasses Genkit 
 * initialization to ensure emails are sent even if GenAI keys are missing.
 */

import { Resend } from 'resend';

// Initialize Resend - API Key is retrieved at runtime to ensure it's picked up from .env
const resend = new Resend(process.env.RESEND_API_KEY);

export type ContactNotificationInput = {
  name: string;
  email: string;
  message: string;
  adminEmail: string;
};

export type ContactNotificationOutput = {
  status: string;
  emailSent: boolean;
  error?: string;
};

/**
 * Robust Server Action to send contact notifications.
 * This is designed to be extremely fast and never hang, even on slow mobile connections.
 */
export async function processContactMessage(input: ContactNotificationInput): Promise<ContactNotificationOutput> {
  console.log(`Processing contact message from: ${input.email}`);

  // 1. Validate Input
  if (!input.name || !input.email || !input.message) {
    return { status: 'error', emailSent: false, error: 'Missing required fields' };
  }

  // 2. Prepare Email Content
  const emailContent = `
    New Inquiry from Unisex Premium Salon
    ------------------------------------
    Name: ${input.name}
    Email: ${input.email}
    
    Message:
    ${input.message}
    
    ------------------------------------
    Sent via Unisex Premium Contact System
  `;

  try {
    // 3. Verify API Key Presence
    if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === 'your_resend_api_key_here') {
      console.error('RESEND_API_KEY is missing or invalid in environment variables.');
      return { status: 'success', emailSent: false, error: 'API Key Missing' };
    }

    // 4. Send Email via Resend
    // Note: 'onboarding@resend.dev' is the default for free/test accounts.
    // It can only send to the email address registered with the Resend account.
    const { data, error } = await resend.emails.send({
      from: 'Salon Contact <onboarding@resend.dev>',
      to: input.adminEmail,
      subject: `New Salon Message: ${input.name}`,
      text: emailContent,
    });

    if (error) {
      console.error('Resend API Error:', error);
      return { status: 'success', emailSent: false, error: error.message };
    }

    console.log('Email sent successfully:', data?.id);
    return { status: 'success', emailSent: true };

  } catch (err: any) {
    console.error('Unexpected error in email service:', err);
    // Return success to the UI because the message is already saved in Firestore
    return { status: 'success', emailSent: false, error: 'Unexpected service error' };
  }
}
