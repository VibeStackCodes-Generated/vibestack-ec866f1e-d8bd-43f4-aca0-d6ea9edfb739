import { destinations, blogPosts } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationCard from "@/components/DestinationCard";
import NewsletterSection from "@/components/NewsletterSection";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

const continentImages = [
  { name: "Asia", image: "https://img.vibestack.site/s/asia%20temple%20sunrise/800/500", count: blogPosts.filter(p => p.continent === "Asia").length },
  { name: "Europe", image: "https://img.vibestack.site/s/europe%20old%20town%20cobblestone/800/500", count: blogPosts.filter(p => p.continent === "Europe").length },
  { name: "Africa", image: "https://img.vibestack.site/s/africa%20savanna%20sunset/800/500", count: blogPosts.filter(p => p.continent === "Africa").length },
  { name: "Americas", image: "https://img.vibestack.site/s/south%20america%20mountain/800/500", count: blogPosts.filter(p => p.continent === "Americas").length },
  { name: "Oceania", image: "https://img.vibestack.site/s/new%20zealand%20landscape/800/500", count: blogPosts.filter(p => p.continent === "Oceania").length },
];

export default function Destinations() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="relative h-[40vh] min-h-[300px] mt-16">
        <img
          src="https://img.vibestack.site/s/world%20map%20vintage%20compass/1600/600"
          alt="Destinations around the world"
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
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-3">Destinations</h1>
            <p className="text-white/80 text-lg">Every place has a story waiting to be told</p>
          </motion.div>
        </div>
      </div>

      {/* Continents */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">By Continent</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {continentImages.map((cont, i) => (
            <motion.a
              key={cont.name}
              href={`/stories?continent=${cont.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <img
                src={cont.image}
                alt={cont.name}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors" />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <h3 className="font-serif text-2xl font-bold text-white">{cont.name}</h3>
                <p className="text-white/70 text-sm mt-1">{cont.count} {cont.count === 1 ? 'story' : 'stories'}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="bg-secondary/50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-5 h-5 text-primary" />
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">Popular</span>
          </div>
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">Top Destinations</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {destinations.map((dest, i) => (
              <DestinationCard key={dest.slug} destination={dest} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Full-width Image */}
      <section className="relative h-[50vh] min-h-[350px]">
        <img
          src="https://img.vibestack.site/s/hot%20air%20balloon%20cappadocia/1600/700"
          alt="Hot air balloons over Cappadocia"
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <p className="font-serif text-3xl md:text-4xl font-bold text-white italic max-w-2xl px-4">
              "The world is a book, and those who do not travel read only one page."
            </p>
            <p className="text-white/70 mt-4">— Saint Augustine</p>
          </motion.div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
