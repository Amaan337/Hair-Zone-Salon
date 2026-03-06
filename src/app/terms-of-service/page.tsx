'use client';

import React from 'react';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/sections/footer';

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <header className="pt-32 pb-16 px-6 bg-secondary/20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground">Terms of <span className="text-primary">Service</span></h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">The rules and guidelines for using our salon services.</p>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
          <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
          <p className="mb-6 text-muted-foreground">By accessing or using the services of Unisex Premium Salon, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>

          <h2 className="text-2xl font-bold mb-4">2. Appointment Policy</h2>
          <p className="mb-6 text-muted-foreground">Appointments are subject to availability. We recommend booking in advance. Please arrive 10 minutes before your scheduled time. Late arrivals may result in a shortened service or rescheduling.</p>

          <h2 className="text-2xl font-bold mb-4">3. Cancellation Policy</h2>
          <p className="mb-6 text-muted-foreground">We require at least 24 hours' notice for cancellations. Failure to provide notice may result in a cancellation fee or requirement of a deposit for future bookings.</p>

          <h2 className="text-2xl font-bold mb-4">4. Pricing and Payments</h2>
          <p className="mb-6 text-muted-foreground">Prices for services are subject to change. Final pricing will be confirmed at the time of service based on the complexity and requirements of the treatment. We accept major credit cards and cash.</p>

          <h2 className="text-2xl font-bold mb-4">5. Liability</h2>
          <p className="mb-6 text-muted-foreground">Unisex Premium Salon is not responsible for any personal belongings lost or damaged on our premises. Please inform your stylist of any allergies or medical conditions prior to treatment.</p>

          <h2 className="text-2xl font-bold mb-4">6. Governing Law</h2>
          <p className="mb-6 text-muted-foreground">These terms are governed by the laws of the jurisdiction in which the salon operates.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
