import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { blogPosts, categories, continents } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/PostCard";
import NewsletterSection from "@/components/NewsletterSection";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Stories() {
  const [searchParams] = useSearchParams();
  const initialContinent = searchParams.get("continent") || "All";
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeContinent, setActiveContinent] = useState(initialContinent);

  const filteredPosts = blogPosts.filter(post => {
    const matchCategory = activeCategory === "All" || post.category === activeCategory;
    const matchContinent = activeContinent === "All" || post.continent === activeContinent;
    return matchCategory && matchContinent;
  });

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="relative h-[40vh] min-h-[300px] mt-16">
        <img
          src="https://img.vibestack.site/s/travel%20journal%20map%20compass/1600/600"
          alt="Travel stories"
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-3">All Stories</h1>
            <p className="text-white/80 text-lg">Adventures from every corner of the globe</p>
          </motion.div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">Category</span>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className={activeCategory === cat ? "bg-primary" : ""}
                >
                  {cat}
                </Button>
              ))}
            </div>
          </div>
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2 block">Continent</span>
            <div className="flex flex-wrap gap-2">
              {continents.map(cont => (
                <Button
                  key={cont}
                  variant={activeContinent === cont ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveContinent(cont)}
                  className={activeContinent === cont ? "bg-primary" : ""}
                >
                  {cont}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">No stories found for this filter. Try a different combination!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, i) => (
              <PostCard key={post.id} post={post} variant="large" index={i} />
            ))}
          </div>
        )}
      </div>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
