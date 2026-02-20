
"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Search } from "lucide-react";

export function Gallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const galleryImages = PlaceHolderImages.filter(img => img.id.startsWith("gallery-"));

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
    <section id="gallery" ref={sectionRef} className="py-24 px-6 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">Portfolio</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-foreground">Our Style Gallery</h3>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Take a look at some of our recent transformations and find inspiration for your next visit.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((img, i) => (
            <div 
              key={i} 
              className="group relative h-[400px] overflow-hidden rounded-2xl reveal shadow-md"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <Image
                src={img.imageUrl}
                alt={img.description}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                data-ai-hint={img.imageHint}
              />
              {/* Overlay on Hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="text-center p-4">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center mx-auto mb-3 transform -translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <Search className="text-white w-6 h-6" />
                  </div>
                  <p className="text-white font-semibold text-lg">{img.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
