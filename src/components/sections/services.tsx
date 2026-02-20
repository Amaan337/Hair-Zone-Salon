
"use client";

import React, { useEffect, useRef } from "react";
import { Scissors, Palette, Sparkles, User, Bath } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const services = [
  {
    title: "Premium Haircut",
    desc: "Personalized consultations and precision cutting tailored to your lifestyle.",
    icon: Scissors,
  },
  {
    title: "Hair Styling",
    desc: "From elegant updos to modern waves, look your best for any occasion.",
    icon: Sparkles,
  },
  {
    title: "Master Coloring",
    desc: "Vibrant hues and subtle highlights using premium ammonia-free products.",
    icon: Palette,
  },
  {
    title: "Beard Grooming",
    desc: "Traditional hot towel shaves and expert beard shaping services.",
    icon: User,
  },
  {
    title: "Facial Care",
    desc: "Rejuvenating skin treatments designed specifically for your skin type.",
    icon: Bath,
  },
  {
    title: "Scalp Therapy",
    desc: "Indulgent scalp massages and treatments for healthy hair growth.",
    icon: Sparkles,
  }
];

export function Services() {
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
    <section id="services" ref={sectionRef} className="py-24 px-6 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">Experience Excellence</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground">Our Premium Services</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We provide a wide range of premium grooming services designed to make you look and feel your absolute best.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <Card key={i} className="reveal border-none shadow-lg hover:shadow-2xl transition-all duration-500 group overflow-hidden bg-card rounded-2xl">
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <service.icon className="w-24 h-24 text-primary" />
              </div>
              <CardHeader className="p-8 space-y-4 relative z-10">
                <div className="w-14 h-14 bg-accent flex items-center justify-center rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                  <service.icon className="w-7 h-7" />
                </div>
                <CardTitle className="text-2xl font-bold text-foreground">{service.title}</CardTitle>
                <CardDescription className="text-base text-muted-foreground leading-relaxed">
                  {service.desc}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
