import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success("Welcome aboard! Check your inbox for a confirmation.");
      setEmail("");
    }
  };

  return (
    <section className="relative py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://img.vibestack.site/s/airplane%20window%20clouds%20sunset/1600/600"
          alt="View from airplane window at sunset"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
      </div>
      <div className="relative z-10 max-w-2xl mx-auto px-4 text-center">
        <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
          Stories Delivered to Your Inbox
        </h2>
        <p className="text-white/80 mb-8 leading-relaxed">
          Join 12,000+ travelers who get our best stories, destination guides, and photography
          tips every week. No spam, just wanderlust.
        </p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-white/20 border-white/30 text-white placeholder:text-white/50 focus:bg-white/30"
            required
          />
          <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground gap-2 shrink-0">
            Subscribe <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    </section>
  );
}
