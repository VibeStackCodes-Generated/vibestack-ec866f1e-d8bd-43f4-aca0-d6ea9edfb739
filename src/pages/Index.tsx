import { Link } from "react-router-dom";
import { ArrowRight, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { blogPosts, destinations } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import PostCard from "@/components/PostCard";
import DestinationCard from "@/components/DestinationCard";
import NewsletterSection from "@/components/NewsletterSection";
import { motion } from "framer-motion";

export default function Index() {
  const featuredPosts = blogPosts.filter(p => p.featured);
  const recentPosts = blogPosts.slice(3, 8);

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />

      {/* Featured Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary text-sm font-semibold uppercase tracking-wider"
            >
              Featured
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl md:text-4xl font-bold mt-1"
            >
              Editor's Picks
            </motion.h2>
          </div>
          <Link to="/stories">
            <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80">
              All Stories <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post, i) => (
            <PostCard key={post.id} post={post} variant="large" index={i} />
          ))}
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="bg-secondary/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-2 mb-2"
            >
              <Compass className="w-5 h-5 text-primary" />
              <span className="text-primary text-sm font-semibold uppercase tracking-wider">Destinations</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-serif text-3xl md:text-4xl font-bold"
            >
              Where Will You Go Next?
            </motion.h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest.slug} destination={dest} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Photo Strip */}
      <section className="py-4 overflow-hidden">
        <div className="flex gap-4 animate-none">
          {[
            "https://img.vibestack.site/s/tropical%20beach%20palm%20trees/400/300",
            "https://img.vibestack.site/s/mountain%20peak%20snow/400/300",
            "https://img.vibestack.site/s/venice%20canal%20gondola/400/300",
            "https://img.vibestack.site/s/african%20safari%20elephant/400/300",
            "https://img.vibestack.site/s/cherry%20blossom%20japan/400/300",
            "https://img.vibestack.site/s/northern%20lights%20aurora/400/300",
            "https://img.vibestack.site/s/machu%20picchu%20ruins/400/300",
            "https://img.vibestack.site/s/maldives%20overwater%20bungalow/400/300",
          ].map((src, i) => (
            <div key={i} className="flex-shrink-0 w-64 h-44 rounded-lg overflow-hidden">
              <img src={src} alt="Travel photography" loading="lazy" className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
            </div>
          ))}
        </div>
      </section>

      {/* Recent Stories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary text-sm font-semibold uppercase tracking-wider"
            >
              Latest
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-3xl md:text-4xl font-bold mt-1"
            >
              Recent Stories
            </motion.h2>
          </div>
          <Link to="/stories">
            <Button variant="ghost" className="gap-2 text-primary hover:text-primary/80">
              View All <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
        <div className="space-y-2">
          {recentPosts.map((post, i) => (
            <PostCard key={post.id} post={post} variant="horizontal" index={i} />
          ))}
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
