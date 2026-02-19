
import { Scissors, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white text-foreground pt-20 pb-10 px-6 border-t border-primary/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-primary rounded-lg text-white">
                <Scissors className="h-6 w-6" />
              </div>
              <span className="text-2xl font-bold tracking-tighter text-black">HAIR ZONE</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Elevating the grooming experience since 2008. We combine artistry with precision to deliver world-class hair care services.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 bg-secondary/50 rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all text-muted-foreground">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5 className="text-xl font-bold mb-6 text-primary">Quick Links</h5>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-primary transition-colors">About Us</a></li>
              <li><a href="#gallery" className="hover:text-primary transition-colors">Gallery</a></li>
              <li><a href="#pricing" className="hover:text-primary transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-bold mb-6 text-primary">Our Services</h5>
            <ul className="space-y-4 text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Hair Cutting</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Beard Shaping</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Hair Coloring</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facial Treatments</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Head Massage</a></li>
            </ul>
          </div>

          <div>
            <h5 className="text-xl font-bold mb-6 text-primary">Newsletter</h5>
            <p className="text-muted-foreground mb-6">Subscribe to get special offers and grooming tips directly to your inbox.</p>
            <form className="space-y-3">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-secondary/30 border border-primary/10 rounded-lg p-3 outline-none focus:border-primary transition-colors"
              />
              <button className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-primary/90 transition-all">
                Subscribe Now
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/10 flex flex-col md:flex-row justify-between items-center gap-4 text-muted-foreground text-sm">
          <p>© {new Date().getFullYear()} Hair Zone Salon. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
