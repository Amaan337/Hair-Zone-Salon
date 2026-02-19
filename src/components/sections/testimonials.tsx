
"use client";

import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const reviews = [
  {
    name: "James Wilson",
    role: "Regular Customer",
    content: "The best haircut I've ever had. The attention to detail is incredible and the environment is so relaxing. Truly a premium experience.",
    rating: 5,
    initials: "JW"
  },
  {
    name: "Sarah Parker",
    role: "New Client",
    content: "Found my forever salon! The coloring expert understood exactly what I wanted and the result surpassed my expectations.",
    rating: 5,
    initials: "SP"
  },
  {
    name: "Robert Chen",
    role: "Grooming Fanatic",
    content: "Hair Zone is consistently great. Their beard grooming is second to none in the city. Professional, clean, and stylish.",
    rating: 5,
    initials: "RC"
  }
];

export function Testimonials() {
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
    <section className="py-24 px-6 bg-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 space-y-4 reveal">
          <h2 className="text-primary font-semibold tracking-widest uppercase text-sm">Testimonials</h2>
          <h3 className="text-4xl md:text-5xl font-bold">What Our Clients Say</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="reveal bg-white/5 border border-white/10 p-10 rounded-3xl relative backdrop-blur-sm hover:bg-white/10 transition-colors duration-500">
              <Quote className="absolute top-6 right-8 w-12 h-12 text-primary/20" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 italic">
                "{review.content}"
              </p>

              <div className="flex items-center gap-4">
                <Avatar className="h-14 w-14 border-2 border-primary/50">
                  <AvatarImage src={`https://picsum.photos/seed/${review.name}/100`} />
                  <AvatarFallback className="bg-primary text-black font-bold">{review.initials}</AvatarFallback>
                </Avatar>
                <div>
                  <h5 className="font-bold text-lg">{review.name}</h5>
                  <p className="text-sm text-primary font-medium">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
