import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsletterSection from "@/components/NewsletterSection";
import { motion } from "framer-motion";
import { Camera, Compass, Heart, Pen } from "lucide-react";

const team = [
  {
    name: "Elena Marchetti",
    role: "Founder & Editor",
    bio: "Former architect turned travel writer. Has visited 67 countries and counting. Believes the best stories are found in the smallest alleys.",
    avatar: "https://img.vibestack.site/s/woman%20headshot%20studio%20lighting/400/400",
  },
  {
    name: "Marcus Chen",
    role: "Adventure Editor",
    bio: "Mountain climber, scuba diver, and reluctant city person. Specializes in off-the-beaten-path adventures and extreme landscapes.",
    avatar: "https://img.vibestack.site/s/man%20headshot%20studio%20lighting/400/400",
  },
  {
    name: "Sofia Andersson",
    role: "Culture & Food Writer",
    bio: "Swedish-born, world-raised. Speaks five languages and uses all of them to order food. Her motto: eat first, sightsee later.",
    avatar: "https://img.vibestack.site/s/woman%20portrait%20studio%20lighting/400/400",
  },
];

const values = [
  { icon: Compass, title: "Authentic Exploration", description: "We go beyond the guidebook to find the real heart of every destination." },
  { icon: Camera, title: "Visual Storytelling", description: "Every image tells a story. We believe photography is as important as the written word." },
  { icon: Heart, title: "Responsible Travel", description: "We champion sustainable tourism and respect for local cultures and environments." },
  { icon: Pen, title: "Honest Writing", description: "No sponsored fluff. Just genuine experiences, honest opinions, and useful advice." },
];

export default function About() {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Header */}
      <div className="relative h-[50vh] min-h-[350px] mt-16">
        <img
          src="https://img.vibestack.site/s/campfire%20mountain%20night%20stars/1600/700"
          alt="Campfire under the stars"
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-black/40 to-black/20" />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl px-4"
          >
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-white mb-4">Our Story</h1>
            <p className="text-white/80 text-lg leading-relaxed">
              We started Wanderlust in 2019 with a simple belief: the best travel stories
              are the ones that make you feel something.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Mission */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">Our Mission</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2 mb-6">Travel is Not Tourism</h2>
          <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
            We believe travel is about connection — with places, with people, with yourself.
            It's about getting lost in a Moroccan souk, sharing a meal with strangers in a
            Japanese izakaya, or watching the sun set over Patagonian glaciers. Our stories
            capture these moments, not just the destinations.
          </p>
        </motion.div>
      </section>

      {/* Values */}
      <section className="bg-secondary/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold">What We Stand For</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-serif text-lg font-semibold mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider">The Team</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mt-2">The Wanderers Behind the Words</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-40 h-40 mx-auto rounded-full overflow-hidden mb-5 border-4 border-primary/20">
                <img
                  src={member.avatar}
                  alt={member.name}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-serif text-xl font-semibold">{member.name}</h3>
              <p className="text-primary text-sm font-medium mb-3">{member.role}</p>
              <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mx-auto">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="relative py-20">
        <img
          src="https://img.vibestack.site/s/backpacker%20mountain%20trail/1600/500"
          alt="Backpacker on mountain trail"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-primary/85" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "67", label: "Countries Visited" },
              { number: "240+", label: "Stories Published" },
              { number: "12K", label: "Newsletter Readers" },
              { number: "3", label: "Passionate Writers" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-serif text-4xl md:text-5xl font-bold text-white">{stat.number}</p>
                <p className="text-white/70 text-sm mt-1">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <NewsletterSection />
      <Footer />
    </div>
  );
}
