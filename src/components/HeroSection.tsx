import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/data";
import { motion } from "framer-motion";

export default function HeroSection() {
  const heroPost = blogPosts[0];

  return (
    <section className="relative h-[90vh] min-h-[600px] overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroPost.coverImage}
          alt={heroPost.title}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
      </div>

      <div className="relative z-10 h-full flex items-end">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 md:pb-24 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <span className="inline-block px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wider rounded-full mb-4">
              Featured Story
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
              {heroPost.title}
            </h1>
            <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
              {heroPost.excerpt}
            </p>
            <div className="flex items-center gap-4">
              <Link to={`/post/${heroPost.slug}`}>
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white gap-2">
                  Read Story <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <span className="text-white/60 text-sm">{heroPost.readTime}</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
