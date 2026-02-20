
"use client";

import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useEffect, useRef } from "react";

export function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  // Safe lookup with fallback
  const aboutImg = PlaceHolderImages?.find(img => img.id === "about-salon") || {
    imageUrl: "https://picsum.photos/seed/stylist/800/600",
    description: "Expert stylist working on a client's hair",
    imageHint: "hair stylist"
  };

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
    <section id="about" ref={sectionRef} className="py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Image Side */}
        <div className="relative reveal">
          <div className="relative h-[400px] md:h-[600px] rounded-3xl overflow-hidden gold-glow z-10">
            <Image
              src={aboutImg.imageUrl}
              alt={aboutImg.description}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              data-ai-hint={aboutImg.imageHint}
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -right-10 w-60 h-60 bg-accent rounded-full -z-0" />
          
          <div className="absolute -bottom-6 -left-6 bg-white dark:bg-card p-6 rounded-2xl shadow-xl z-20 hidden md:block border-l-4 border-primary">
            <p className="text-4xl font-bold text-primary">15+</p>
            <p className="text-sm text-muted-foreground font-medium">Years of Excellence</p>
          </div>
        </div>

        {/* Content Side */}
        <div className="space-y-8 reveal">
          <div className="space-y-4">
            <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">About Unisex Premium</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">Mastering The Art Of <span className="text-primary">Grooming</span> Since 2008</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              At Unisex Premium Salon, we believe that every individual has a unique style waiting to be discovered. Our mission is to provide an unparalleled experience that combines modern techniques with classic hospitality.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              "Highly Trained Professionals",
              "Premium Hair Products",
              "Comfortable Luxury Setting",
              "Personalized Styling Plans",
              "Award Winning Service",
              "Clean & Safe Environment"
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="text-primary h-5 w-5 flex-shrink-0" />
                <span className="font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <p className="italic text-muted-foreground border-l-2 border-primary pl-4 py-2">
              "We don't just transform your hair; we transform how you see yourself."
              <br />
              <span className="font-bold text-foreground not-italic mt-2 block">— Marco Rossi, Founder</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
