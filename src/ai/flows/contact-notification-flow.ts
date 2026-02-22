'use server';
/**
 * @fileOverview Direct email notification service using Resend.
 * 
 * This version is optimized for maximum reliability by bypassing 
 * all AI frameworks and using direct Resend SDK calls.
 */

import { Resend } from 'resend';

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
 * This is designed to be extremely fast and never hang.
 */
export async function processContactMessage(input: ContactNotificationInput): Promise<ContactNotificationOutput> {
  const apiKey = process.env.RESEND_API_KEY;

  // 1. Validate API Key Presence
  if (!apiKey || apiKey === 'your_resend_api_key_here' || apiKey.trim() === '') {
    console.error('CRITICAL: RESEND_API_KEY is missing from .env file.');
    return { status: 'error', emailSent: false, error: 'API Key Missing in .env' };
  }

  const resend = new Resend(apiKey);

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
    console.log(`Attempting to send email to: ${input.adminEmail}`);

    // 3. Send Email via Resend
    // Note: 'onboarding@resend.dev' is required for free/test accounts.
    const { data, error } = await resend.emails.send({
      from: 'Salon Contact <onboarding@resend.dev>',
      to: [input.adminEmail],
      subject: `New Salon Message: ${input.name}`,
      text: emailContent,
    });

    if (error) {
      console.error('Resend SDK Error:', error);
      return { status: 'error', emailSent: false, error: error.message };
    }

    console.log('Email sent successfully. ID:', data?.id);
    return { status: 'success', emailSent: true };

  } catch (err: any) {
    console.error('Unexpected Exception in email service:', err);
    return { status: 'error', emailSent: false, error: err.message || 'Unexpected server error' };
  }
}
