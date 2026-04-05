import { Link } from "react-router-dom";
import { Destination } from "@/lib/data";
import { motion } from "framer-motion";

interface DestinationCardProps {
  destination: Destination;
  index?: number;
}

export default function DestinationCard({ destination, index = 0 }: DestinationCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        to={`/stories?destination=${destination.slug}`}
        className="group relative block aspect-[3/4] rounded-2xl overflow-hidden"
      >
        <img
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-5">
          <h3 className="font-serif text-xl font-bold text-white">{destination.name}</h3>
          <p className="text-white/70 text-sm">{destination.country} · {destination.postCount} stories</p>
        </div>
      </Link>
    </motion.div>
  );
}
