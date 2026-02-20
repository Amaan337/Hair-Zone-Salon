
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  // Safe lookup with fallback
  const heroImage = PlaceHolderImages?.find(img => img.id === "hero-bg") || {
    imageUrl: "https://picsum.photos/seed/salon/1920/1080",
    imageHint: "luxury salon"
  };

  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage.imageUrl}
          alt="Unisex Premium Salon"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto space-y-8">
        <div className="space-y-4 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <h2 className="text-primary font-medium tracking-[0.2em] uppercase text-sm md:text-lg">
            Where Style Meets Precision
          </h2>
          <h1 className="text-5xl md:text-8xl text-white font-bold leading-tight">
            Elevate Your <span className="text-primary">Grooming</span>
          </h1>
          <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            Experience the art of premium hair care in the heart of the city. We don't just cut hair; we craft identities.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300">
          <Link href="#contact">
            <Button size="lg" className="px-10 h-14 text-lg gold-glow hover:bg-primary/90 transition-all rounded-full">
              Book Appointment
            </Button>
          </Link>
          <Link href="#services">
            <Button size="lg" variant="outline" className="px-10 h-14 text-lg text-white border-white/30 hover:bg-white/10 rounded-full bg-transparent">
              Our Services
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-[1px] h-16 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
}
