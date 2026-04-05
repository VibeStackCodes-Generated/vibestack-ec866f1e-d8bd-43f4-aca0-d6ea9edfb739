import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex items-center justify-center pt-16">
        <div className="text-center px-4">
          <Compass className="w-16 h-16 text-primary mx-auto mb-6 animate-spin" style={{ animationDuration: '8s' }} />
          <h1 className="font-serif text-6xl md:text-8xl font-bold text-primary mb-4">404</h1>
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4">Lost in Translation</h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
            This page seems to have wandered off the beaten path. 
            Let's get you back to familiar territory.
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/">
              <Button size="lg" className="bg-primary">Back to Home</Button>
            </Link>
            <Link to="/stories">
              <Button size="lg" variant="outline">Browse Stories</Button>
            </Link>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
