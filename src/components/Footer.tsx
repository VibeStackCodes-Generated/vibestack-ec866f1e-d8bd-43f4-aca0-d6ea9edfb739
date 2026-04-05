import { Link } from "react-router-dom";
import { Globe, Instagram, Twitter, Youtube, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="w-6 h-6 text-accent" />
              <span className="font-serif text-2xl font-bold">Wanderlust</span>
            </div>
            <p className="text-background/60 max-w-md leading-relaxed">
              Stories from the road, written for the curious. We believe travel is not about
              ticking off landmarks — it's about the moments between them.
            </p>
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-background/40 hover:text-accent transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href="#" className="text-background/40 hover:text-accent transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="text-background/40 hover:text-accent transition-colors"><Youtube className="w-5 h-5" /></a>
              <a href="#" className="text-background/40 hover:text-accent transition-colors"><Mail className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Explore</h4>
            <div className="space-y-3">
              <Link to="/destinations" className="block text-background/60 hover:text-accent transition-colors">Destinations</Link>
              <Link to="/stories" className="block text-background/60 hover:text-accent transition-colors">Stories</Link>
              <Link to="/about" className="block text-background/60 hover:text-accent transition-colors">About Us</Link>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Continents</h4>
            <div className="space-y-3">
              <Link to="/stories?continent=Asia" className="block text-background/60 hover:text-accent transition-colors">Asia</Link>
              <Link to="/stories?continent=Europe" className="block text-background/60 hover:text-accent transition-colors">Europe</Link>
              <Link to="/stories?continent=Africa" className="block text-background/60 hover:text-accent transition-colors">Africa</Link>
              <Link to="/stories?continent=Americas" className="block text-background/60 hover:text-accent transition-colors">Americas</Link>
              <Link to="/stories?continent=Oceania" className="block text-background/60 hover:text-accent transition-colors">Oceania</Link>
            </div>
          </div>
        </div>

        <div className="border-t border-background/10 mt-12 pt-8 text-center text-background/40 text-sm">
          © 2026 Wanderlust. All rights reserved. Made with ❤️ and a carry-on.
        </div>
      </div>
    </footer>
  );
}
