
"use client";

import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

const pricingData = [
  {
    category: "Haircuts",
    items: [
      { name: "Classic Men's Haircut", price: "$45" },
      { name: "Women's Signature Cut", price: "$65" },
      { name: "Children's Styling", price: "$30" },
      { name: "Buzz Cut & Fade", price: "$40" },
    ]
  },
  {
    category: "Coloring",
    items: [
      { name: "Full Head Color", price: "$120+" },
      { name: "Root Touch-Up", price: "$85" },
      { name: "Balayage / Highlights", price: "$150+" },
      { name: "Gloss Treatment", price: "$50" },
    ]
  },
  {
    category: "Grooming & Extras",
    items: [
      { name: "Luxury Beard Trim", price: "$35" },
      { name: "Hot Towel Shave", price: "$45" },
      { name: "Express Facial", price: "$50" },
      { name: "Scalp Massage", price: "$25" },
    ]
  }
];

export function Pricing() {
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
    <section id="pricing" ref={sectionRef} className="py-24 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">Price List</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground">Transparent Pricing</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Premium quality shouldn't be a mystery. Here are our standard starting prices.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {pricingData.map((category, idx) => (
            <div key={idx} className="reveal space-y-8" style={{ transitionDelay: `${idx * 150}ms` }}>
              <div className="pb-4 border-b-2 border-primary/20">
                <h4 className="text-2xl font-bold text-foreground uppercase tracking-tight">{category.category}</h4>
              </div>
              <ul className="space-y-6">
                {category.items.map((item, i) => (
                  <li key={i} className="group flex justify-between items-end gap-4">
                    <div className="flex-1 space-y-1">
                      <span className="text-lg font-medium group-hover:text-primary transition-colors text-foreground">{item.name}</span>
                      <div className="border-b border-dotted border-border w-full mb-1" />
                    </div>
                    <span className="text-xl font-bold text-primary">{item.price}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
