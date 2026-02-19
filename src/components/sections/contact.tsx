"use client";

import { useEffect, useRef } from "react";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-black">Contact & Location</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Info & Form */}
          <div className="space-y-12 reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Address</h5>
                  <p className="text-muted-foreground">123 Style Avenue, <br />Fashion District, NY 10001</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Phone</h5>
                  <p className="text-muted-foreground">+1 (555) 123-4567 <br />+1 (555) 987-6543</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Email</h5>
                  <p className="text-muted-foreground">info@hairzone.com <br />bookings@hairzone.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Working Hours</h5>
                  <p className="text-muted-foreground">Mon-Sat: 9am - 8pm <br />Sun: 10am - 4pm</p>
                </div>
              </div>
            </div>

            <form className="space-y-6 bg-white p-8 rounded-3xl shadow-xl border border-primary/10">
              <h4 className="text-2xl font-bold mb-6">Send Us A Message</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Input placeholder="Full Name" className="h-12 border-secondary bg-secondary/20" />
                <Input placeholder="Email Address" type="email" className="h-12 border-secondary bg-secondary/20" />
              </div>
              <Input placeholder="Subject" className="h-12 border-secondary bg-secondary/20" />
              <Textarea placeholder="How can we help you?" className="min-h-[150px] border-secondary bg-secondary/20" />
              <Button size="lg" className="w-full gold-glow h-14 text-lg">Send Message</Button>
            </form>
          </div>

          {/* Map Container */}
          <div className="reveal h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white bg-gray-100">
            {/* 
                Aap apna Google Maps iframe code yahan paste kar sakte hain. 
                Abhi ke liye main ek placeholder video/image ki tarah space chhod raha hoon.
            */}
            <div className="w-full h-full min-h-[400px] flex items-center justify-center">
               <div className="text-center space-y-4">
                <MapPin className="w-16 h-16 text-primary mx-auto opacity-50" />
                <p className="text-muted-foreground font-medium px-10">Google Map will be embedded here. Please provide the iframe code.</p>
              </div>
            </div>
            
            {/* Info Overlay */}
            <div className="absolute top-10 left-10 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border-l-4 border-primary max-w-xs z-10">
              <h6 className="font-bold mb-1">Visit Our Salon</h6>
              <p className="text-sm text-muted-foreground">We are located in the heart of the Fashion District. Free parking available for clients.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
