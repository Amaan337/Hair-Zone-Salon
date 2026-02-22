"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useFirestore } from "@/firebase";
import { collection, serverTimestamp } from "firebase/firestore";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useToast } from "@/hooks/use-toast";
import { processContactMessage } from "@/ai/flows/contact-notification-flow";

export function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();
  const db = useFirestore();
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        variant: "destructive",
        title: "Information Required",
        description: "Please fill in all fields before sending."
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Save to Firestore (Database backup)
      const messageData = {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        createdAt: serverTimestamp(),
      };
      
      if (db) {
        addDocumentNonBlocking(collection(db, "contactMessages"), messageData);
      }

      // 2. Call Server Action for Email
      const response = await processContactMessage({
        ...formData,
        adminEmail: "khanamaan0287@gmail.com"
      });

      if (response.status === 'success') {
        setIsSubmitted(true);
        setFormData({ name: "", email: "", message: "" });
        toast({
          title: "Message Sent",
          description: "Your message has been delivered to our inbox.",
        });
      } else {
        // If email fails, we show the actual error so the user can debug their Resend setup
        console.error("Email delivery failed:", response.error);
        toast({
          variant: "destructive",
          title: "Email Notification Failed",
          description: response.error || "Please check your Resend API Key in .env",
        });
        // Still save backup but keep user on form if it's a critical error
      }

    } catch (error: any) {
      console.error("Form Submission Error:", error);
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6 bg-secondary/10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">Get In Touch</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground">Contact & Location</h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12 reveal">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-card rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0 border border-primary/10">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground">Address</h5>
                  <p className="text-muted-foreground">Akbari Jama Masjid Road, <br />Sector 22, Noida, UP 201301</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-card rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0 border border-primary/10">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground">Phone</h5>
                  <p className="text-muted-foreground">+91 98765 43210 <br />+91 120 456 7890</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-card rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0 border border-primary/10">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground">Email</h5>
                  <p className="text-muted-foreground">info@unisexpremium.com <br />bookings@unisexpremium.com</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-card rounded-xl shadow-md flex items-center justify-center text-primary flex-shrink-0 border border-primary/10">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-bold text-lg text-foreground">Working Hours</h5>
                  <p className="text-muted-foreground">Mon-Sat: 9am - 8pm <br />Sun: 10am - 4pm</p>
                </div>
              </div>
            </div>

            {isSubmitted ? (
              <div className="bg-card p-12 rounded-3xl shadow-xl border border-primary/20 text-center space-y-6 animate-in fade-in zoom-in duration-500">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-3xl font-bold text-foreground">Thank You!</h4>
                  <p className="text-muted-foreground text-lg">Your message has been received successfully. We will get back to you as soon as possible.</p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 border-primary text-primary hover:bg-primary hover:text-white"
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-3xl shadow-xl border border-primary/10">
                <h4 className="text-2xl font-bold mb-2 text-foreground">Send Us A Message</h4>
                <p className="text-muted-foreground text-sm mb-6">Fill the form below and we will get back to you shortly.</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <Input 
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full Name *" 
                      className="h-12 border-secondary bg-secondary/20 dark:bg-secondary/5 focus:border-primary" 
                      required
                    />
                  </div>
                  <div className="space-y-1">
                    <Input 
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email Address *" 
                      className="h-12 border-secondary bg-secondary/20 dark:bg-secondary/5 focus:border-primary" 
                      required
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <Textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Your Message *" 
                    className="min-h-[150px] border-secondary bg-secondary/20 dark:bg-secondary/5 focus:border-primary" 
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full bg-primary text-white font-bold h-14 rounded-xl hover:bg-primary/90 transition-all gold-glow gap-2 disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>

          <div className="reveal h-[500px] lg:h-auto rounded-3xl overflow-hidden shadow-2xl relative border-4 border-white dark:border-card bg-gray-100">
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
          </div>
        </div>
      </div>
    </section>
  );
}
