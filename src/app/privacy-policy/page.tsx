'use client';

import React from 'react';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/sections/footer';

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <header className="pt-32 pb-16 px-6 bg-secondary/20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground">Privacy <span className="text-primary">Policy</span></h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">How we handle and protect your personal information.</p>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
          <h2 className="text-2xl font-bold mb-4">1. Information We Collect</h2>
          <p className="mb-6 text-muted-foreground">We collect information you provide directly to us when you book an appointment, subscribe to our newsletter, or contact us. This may include your name, email address, phone number, and any other details relevant to your salon services.</p>

          <h2 className="text-2xl font-bold mb-4">2. How We Use Your Information</h2>
          <p className="mb-6 text-muted-foreground">We use the information we collect to provide, maintain, and improve our services, including to process bookings, send confirmations, and communicate with you about special offers or updates.</p>

          <h2 className="text-2xl font-bold mb-4">3. Data Security</h2>
          <p className="mb-6 text-muted-foreground">We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.</p>

          <h2 className="text-2xl font-bold mb-4">4. Sharing of Information</h2>
          <p className="mb-6 text-muted-foreground">We do not share your personal information with third parties except as described in this policy or as required by law. We may use service providers to process data on our behalf (e.g., booking systems).</p>

          <h2 className="text-2xl font-bold mb-4">5. Your Choices</h2>
          <p className="mb-6 text-muted-foreground">You may update or correct your information at any time by contacting us. You can also opt-out of receiving promotional communications from us by following the instructions in those messages.</p>

          <h2 className="text-2xl font-bold mb-4">6. Contact Us</h2>
          <p className="mb-6 text-muted-foreground">If you have any questions about this Privacy Policy, please contact us at info@unisexpremium.com.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
