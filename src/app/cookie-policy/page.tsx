'use client';

import React from 'react';
import { Navbar } from '@/components/ui/navbar';
import { Footer } from '@/components/sections/footer';

export default function CookiePolicy() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <header className="pt-32 pb-16 px-6 bg-secondary/20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-foreground">Cookie <span className="text-primary">Policy</span></h1>
        <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">Understanding how we use cookies on our website.</p>
      </header>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
          <h2 className="text-2xl font-bold mb-4">1. What are Cookies?</h2>
          <p className="mb-6 text-muted-foreground">Cookies are small text files that are stored on your device when you visit a website. They help the website remember your preferences and improve your browsing experience.</p>

          <h2 className="text-2xl font-bold mb-4">2. How We Use Cookies</h2>
          <p className="mb-6 text-muted-foreground">We use cookies to understand how you use our site, save your settings, and provide a personalized experience. This includes essential cookies for site functionality and analytical cookies to track usage patterns.</p>

          <h2 className="text-2xl font-bold mb-4">3. Types of Cookies We Use</h2>
          <ul className="list-disc pl-6 mb-6 text-muted-foreground">
            <li><strong>Essential Cookies:</strong> Required for the website to function properly.</li>
            <li><strong>Performance Cookies:</strong> Help us analyze site traffic and performance.</li>
            <li><strong>Functional Cookies:</strong> Remember your choices and preferences.</li>
          </ul>

          <h2 className="text-2xl font-bold mb-4">4. Managing Cookies</h2>
          <p className="mb-6 text-muted-foreground">Most web browsers allow you to control cookies through their settings. You can choose to block or delete cookies, but please note that this may affect the functionality of our website.</p>

          <h2 className="text-2xl font-bold mb-4">5. Updates to This Policy</h2>
          <p className="mb-6 text-muted-foreground">We may update our Cookie Policy from time to time. Any changes will be posted on this page with an updated effective date.</p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
