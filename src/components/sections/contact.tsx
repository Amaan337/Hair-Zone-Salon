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
                  <p className="text-muted-foreground">Akbari Jama Masjid Road, <br />Sector 22, Noida, UP 201301</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg">Phone</h5>
                  <p className="text-muted-foreground">+91 98765 43210 <br />+91 120 456 7890</p>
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
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2850.9615590094045!2d77.3074671!3d28.591929000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce48c9d102c1b%3A0xd247049122f58286!2zQWtiYXJpIEphbWEgTWFzamlkINis2KfZhdi5INmF2LPYrNivINin2qnYqNix24w!5e1!3m2!1sen!2sin!4v1771519026729!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[400px]"
            ></iframe>
            
            {/* Info Overlay */}
            <div className="absolute top-10 left-10 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border-l-4 border-primary max-w-xs z-10">
              <h6 className="font-bold mb-1">Visit Our Salon</h6>
              <p className="text-sm text-muted-foreground">We are located in Sector 22, near the landmark. Free parking available for clients.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
