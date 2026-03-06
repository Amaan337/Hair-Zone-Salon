'use client';

import React, { useState } from "react";
import { Scissors, Instagram, Facebook, Twitter, Youtube, CheckCircle2 } from "lucide-react";
import { useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import Link from "next/link";

export function Footer() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const db = useFirestore();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !db) return;

    setIsSubmitting(true);
    const subData = {
      email,
      subscribedAt: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, "newsletterSubscriptions"), subData);
      setIsSubscribed(true);
      setEmail("");
    } catch (error) {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: 'newsletterSubscriptions',
        operation: 'create',
        requestResourceData: subData,
      }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer className="bg-black text-white pt-20 pb-10 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg text-white">
                <Scissors className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-white uppercase">UNISEX PREMIUM</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Elevating the grooming experience since 2008. We combine artistry with precision to deliver world-class hair care services.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary hover:text-black transition-all text-gray-400">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xl font-bold mb-6 text-primary">Quick Links</h5>
            <ul className="space-y-4 text-gray-400">
              <li><Link href="/#home" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/#services" className="hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/#about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/#gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/#pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-bold mb-6 text-primary">Our Services</h5>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Hair Cutting</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Beard Shaping</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Hair Coloring</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facial Treatments</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Head Massage</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-bold mb-6 text-primary">Newsletter</h5>
            {isSubscribed ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-500">
                <div className="flex items-center gap-2 text-primary">
                  <CheckCircle2 className="w-6 h-6" />
                  <h6 className="text-lg font-bold">Subscribed!</h6>
                </div>
                <p className="text-gray-400">Thank you for joining our community. You'll receive our premium updates soon.</p>
              </div>
            ) : (
              <>
                <p className="text-gray-400 mb-6">Subscribe to get special offers and grooming tips directly to your inbox.</p>
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-3 outline-none focus:border-primary transition-colors text-white"
                  />
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary/90 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? "Subscribing..." : "Subscribe Now"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Unisex Premium Salon. All rights reserved.</p>
          <div className="flex gap-8">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
