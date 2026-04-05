export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage: string;
  category: string;
  continent: string;
  author: string;
  authorAvatar: string;
  date: string;
  readTime: string;
  featured?: boolean;
  tags: string[];
}

export interface Destination {
  name: string;
  country: string;
  image: string;
  postCount: number;
  slug: string;
}

export const destinations: Destination[] = [
  { name: "Kyoto", country: "Japan", image: "https://img.vibestack.site/s/kyoto%20temple%20garden/600/400", postCount: 8, slug: "kyoto" },
  { name: "Santorini", country: "Greece", image: "https://img.vibestack.site/s/santorini%20blue%20dome/600/400", postCount: 5, slug: "santorini" },
  { name: "Marrakech", country: "Morocco", image: "https://img.vibestack.site/s/marrakech%20souk%20colorful/600/400", postCount: 6, slug: "marrakech" },
  { name: "Patagonia", country: "Argentina", image: "https://img.vibestack.site/s/patagonia%20mountain%20lake/600/400", postCount: 4, slug: "patagonia" },
  { name: "Bali", country: "Indonesia", image: "https://img.vibestack.site/s/bali%20rice%20terrace/600/400", postCount: 7, slug: "bali" },
  { name: "Amalfi Coast", country: "Italy", image: "https://img.vibestack.site/s/amalfi%20coast%20village/600/400", postCount: 5, slug: "amalfi-coast" },
];

export const blogPosts: BlogPost[] = [
  {
    id: "1",
    slug: "lost-temples-of-kyoto",
    title: "The Lost Temples of Kyoto: A Journey Through Ancient Japan",
    excerpt: "Wandering through moss-covered pathways and hidden shrines in Japan's cultural heart, where every stone tells a story spanning centuries.",
    content: `There's a particular quality of light in Kyoto that I've never experienced anywhere else. It filters through the maple canopy in Arashiyama, dappling the moss-covered ground with patterns that shift like living watercolors. I arrived in late autumn, when the momiji leaves were at their most spectacular — a symphony of crimson, amber, and gold against the ancient wooden temples.\n\nMy first morning began at Fushimi Inari Taisha before dawn. The vermillion torii gates stretched endlessly up the mountainside, each one a prayer made physical. At that hour, with mist curling between the pillars, I was completely alone. The only sounds were my footsteps and the distant call of a temple bell.\n\nThe real magic of Kyoto, though, lies in its hidden corners. Down a narrow alley in Gion, I stumbled upon a tiny tea house run by an 80-year-old woman named Tanaka-san. She served matcha with the precision of a surgeon and the warmth of a grandmother. No English was spoken, but the language of hospitality is universal.\n\nI spent three days exploring the Philosopher's Path, a stone walkway that follows a cherry-tree-lined canal. In autumn, the fallen leaves create a carpet of color that crunches satisfyingly underfoot. Each temple along the route — Ginkaku-ji, Honen-in, Eikan-do — revealed new architectural wonders and meditative gardens.\n\nThe bamboo grove in Arashiyama deserves every superlative written about it. Standing among those towering green stalks, hearing them creak and whisper in the wind, I felt transported to another world entirely. It's one of those rare places where photographs, no matter how skilled, can never capture the full sensory experience.`,
    coverImage: "https://img.vibestack.site/s/kyoto%20autumn%20temple/1600/900",
    category: "Culture",
    continent: "Asia",
    author: "Elena Marchetti",
    authorAvatar: "https://img.vibestack.site/s/woman%20headshot%20studio%20lighting/200/200",
    date: "March 15, 2026",
    readTime: "8 min read",
    featured: true,
    tags: ["Japan", "Temples", "Culture", "Photography"]
  },
  {
    id: "2",
    slug: "sailing-greek-islands",
    title: "Sailing the Greek Islands: From Santorini to Hidden Coves",
    excerpt: "Two weeks aboard a catamaran through the Cyclades, discovering turquoise waters, whitewashed villages, and the best souvlaki of my life.",
    content: `The Aegean Sea has a color that doesn't exist in paint swatches. It's somewhere between sapphire and turquoise, shifting with the depth and the angle of the sun. From the deck of our chartered catamaran, the water was so clear I could see the anchor chain resting on the sandy bottom twenty feet below.\n\nWe set sail from Santorini at golden hour, the famous caldera glowing behind us like a painting. The plan was loose — island-hop south through the Cyclades, following the wind and our appetites. Our skipper, Dimitris, had been sailing these waters for thirty years and knew every hidden cove and taverna worth visiting.\n\nNaxos surprised me the most. While tourists flock to Mykonos and Santorini, Naxos remains wonderfully authentic. We anchored in a quiet bay and hiked to a hilltop village where an elderly couple served us homemade cheese and wine from their own vineyard. The sunset from that hilltop, with the sea stretching to infinity, was the kind of moment you travel for.\n\nThe sailing itself was meditative. Days fell into a rhythm: morning swim, sail to the next island, afternoon exploration, evening feast. I learned to read the wind, to tie proper knots, and to appreciate the simple luxury of falling asleep to the gentle rocking of waves.`,
    coverImage: "https://img.vibestack.site/s/greek%20islands%20sailing%20boat/1600/900",
    category: "Adventure",
    continent: "Europe",
    author: "Elena Marchetti",
    authorAvatar: "https://img.vibestack.site/s/woman%20headshot%20studio%20lighting/200/200",
    date: "February 28, 2026",
    readTime: "6 min read",
    featured: true,
    tags: ["Greece", "Sailing", "Islands", "Mediterranean"]
  },
  {
    id: "3",
    slug: "morocco-sahara-nights",
    title: "Sahara Nights: A Desert Journey Through Morocco",
    excerpt: "From the bustling medinas of Marrakech to sleeping under a billion stars in the Sahara — Morocco is a feast for every sense.",
    content: `The first thing that hits you in Marrakech is the sound. Not any single sound, but the layered symphony of a city that has been trading, praying, and celebrating for a thousand years. Motorcycle horns blend with the call to prayer, which mingles with the rhythmic hammering of copper artisans in the souk.\n\nI spent three days getting gloriously lost in the medina. Every wrong turn led to a discovery — a hidden riad with a courtyard fountain, a spice merchant who insisted I try his saffron tea, a leather tannery where workers dyed hides in stone vats that haven't changed since medieval times.\n\nBut the real destination was the Sahara. After a long drive through the Atlas Mountains — stopping at kasbahs and gorges that looked like they belonged in a film — we arrived at the edge of Erg Chebbi as the sun was setting. The dunes rose like golden waves, some reaching 150 meters high.\n\nWe rode camels to our desert camp as the sky turned from orange to purple to the deepest black I've ever seen. And then the stars appeared. Not the handful you see from a city, but thousands upon thousands, the Milky Way a bright river overhead. I lay on a Berber rug, sipping mint tea, listening to our guides play traditional music, and felt a peace I didn't know I was missing.`,
    coverImage: "https://img.vibestack.site/s/sahara%20desert%20sand%20dunes/1600/900",
    category: "Adventure",
    continent: "Africa",
    author: "Marcus Chen",
    authorAvatar: "https://img.vibestack.site/s/man%20headshot%20studio%20lighting/200/200",
    date: "February 10, 2026",
    readTime: "7 min read",
    featured: true,
    tags: ["Morocco", "Desert", "Culture", "Stars"]
  },
  {
    id: "4",
    slug: "patagonia-end-of-world",
    title: "Patagonia: Trekking to the End of the World",
    excerpt: "Glaciers, granite towers, and guanaco herds — hiking the W Trek through Torres del Paine was the most humbling experience of my life.",
    content: `The wind in Patagonia is not weather — it's a character. It has moods, opinions, and a wicked sense of humor. On my first day on the W Trek in Torres del Paine, a gust literally knocked me off my feet and sent my hat sailing into a glacial lake. Welcome to the end of the world.\n\nThe W Trek is roughly 80 kilometers over five days, winding through some of the most dramatic landscapes on Earth. Each day brought a completely different world: dense lenga forests, turquoise lakes, massive glaciers, and the iconic granite towers that give the park its name.\n\nDay three was the highlight — the approach to the Torres themselves. We started at 4 AM in complete darkness, headlamps bobbing along the trail like a procession of fireflies. The final scramble over a boulder field was brutal, but when we crested the moraine and saw the three towers reflected in the glacial lake below, every aching muscle was forgotten.\n\nThe Grey Glacier was another world entirely. Standing on the shore of Lago Grey, watching house-sized icebergs drift past in impossible shades of blue, I felt the deep time of geology in my bones. This ice was thousands of years old, slowly making its way to the sea.`,
    coverImage: "https://img.vibestack.site/s/patagonia%20torres%20del%20paine/1600/900",
    category: "Trekking",
    continent: "Americas",
    author: "Marcus Chen",
    authorAvatar: "https://img.vibestack.site/s/man%20headshot%20studio%20lighting/200/200",
    date: "January 22, 2026",
    readTime: "9 min read",
    tags: ["Patagonia", "Hiking", "Glaciers", "Nature"]
  },
  {
    id: "5",
    slug: "bali-rice-terraces-beyond",
    title: "Bali Beyond the Beach: Rice Terraces, Temples & Ceremonies",
    excerpt: "Forget the beach clubs — the real Bali is in the misty highlands, where ancient rice terraces cascade down volcanic slopes.",
    content: `Everyone told me to go to Seminyak. Instead, I rented a scooter and drove north into the highlands, where the tourist crowds thin and the real Bali reveals itself. The road climbed through dense jungle, past roadside offerings of flowers and incense, until suddenly the world opened up into the most extraordinary landscape I've ever seen.\n\nThe Tegallalang rice terraces are famous, but nothing prepares you for seeing them in person. Carved into the hillside over centuries using the traditional subak irrigation system, they cascade down the slope in perfect green steps. In the early morning mist, with farmers already at work in their conical hats, it felt like stepping into a painting.\n\nI spent a week in Ubud, the cultural heart of Bali. Every evening brought a different ceremony — temple processions with gamelan orchestras, elaborate offerings carried on women's heads, fire dances that left me breathless. The Balinese relationship with the spiritual world is woven into every aspect of daily life.\n\nOne morning, I hiked Mount Batur for sunrise. Starting at 2 AM, we climbed by flashlight through volcanic scree. At the summit, as the sun rose over the caldera lake and the clouds parted to reveal Mount Agung in the distance, our guide served hard-boiled eggs cooked in volcanic steam. Simple, perfect, unforgettable.`,
    coverImage: "https://img.vibestack.site/s/bali%20rice%20terrace%20morning/1600/900",
    category: "Culture",
    continent: "Asia",
    author: "Sofia Andersson",
    authorAvatar: "https://img.vibestack.site/s/woman%20portrait%20studio%20lighting/200/200",
    date: "January 5, 2026",
    readTime: "7 min read",
    tags: ["Bali", "Rice Terraces", "Culture", "Temples"]
  },
  {
    id: "6",
    slug: "amalfi-coast-road-trip",
    title: "The Amalfi Coast: A Love Letter in Lemons and Limestone",
    excerpt: "Clinging to cliffs above the Mediterranean, the Amalfi Coast is Italy at its most dramatic, delicious, and utterly romantic.",
    content: `The road to Amalfi is not for the faint-hearted. It clings to the cliff face like a ribbon, with hairpin turns that reveal new postcard views at every bend. Our tiny Fiat 500 — the only sensible car for these roads — puttered along while tour buses squeezed past with millimeters to spare.\n\nPositano appeared first, tumbling down the hillside in a cascade of pastel buildings — pink, peach, terracotta, and cream. We parked (a minor miracle) and descended the steep steps to the beach, stopping at every landing to photograph the view. Each angle was more beautiful than the last.\n\nThe food on the Amalfi Coast deserves its own love letter. In Atrani, the smallest town in southern Italy, we found a family trattoria where the grandmother made pasta by hand while her grandson served limoncello from lemons picked that morning. The spaghetti alle vongole — clams, garlic, white wine, and parsley — was so simple and so perfect that I nearly cried.\n\nRavello, perched high above the coast, was the unexpected highlight. The gardens of Villa Rufolo, with their terraces overlooking the sea, inspired Wagner to compose parts of Parsifal. Standing there at sunset, with the Mediterranean turning gold below, I understood why.`,
    coverImage: "https://img.vibestack.site/s/amalfi%20coast%20colorful%20village/1600/900",
    category: "Road Trip",
    continent: "Europe",
    author: "Elena Marchetti",
    authorAvatar: "https://img.vibestack.site/s/woman%20headshot%20studio%20lighting/200/200",
    date: "December 18, 2025",
    readTime: "6 min read",
    tags: ["Italy", "Amalfi", "Food", "Road Trip"]
  },
  {
    id: "7",
    slug: "new-zealand-south-island",
    title: "New Zealand's South Island: Where Fantasy Meets Reality",
    excerpt: "Fiords, glaciers, and landscapes so dramatic they needed a trilogy of films to do them justice.",
    content: `Landing in Queenstown feels like arriving in a movie set — which, of course, it literally is. The Remarkables mountain range lives up to its name, rising dramatically behind the lakefront town like a wall of jagged teeth. But the real South Island magic lies beyond the adventure tourism capital.\n\nMilford Sound on a rainy day is, counterintuitively, at its most beautiful. The waterfalls multiply from permanent cascades to hundreds of temporary ribbons of white water streaming down the sheer cliff faces. Our boat captain told us the Maori name — Piopiotahi — means "a single piopio," a now-extinct bird. The sound felt like a place where extinct things might still exist.\n\nThe drive from Wanaka to the West Coast via Haast Pass took us through every climate zone imaginable in a single day. Alpine meadows gave way to temperate rainforest, which opened onto wild, driftwood-strewn beaches where the Tasman Sea crashed against ancient rocks.\n\nFox Glacier was humbling in a different way. Walking through the valley toward the ice, passing markers showing where the glacier reached in previous decades, was a visceral lesson in climate change. The ice that remains is still magnificent — blue and ancient and creaking — but the retreat is undeniable.`,
    coverImage: "https://img.vibestack.site/s/new%20zealand%20milford%20sound/1600/900",
    category: "Adventure",
    continent: "Oceania",
    author: "Marcus Chen",
    authorAvatar: "https://img.vibestack.site/s/man%20headshot%20studio%20lighting/200/200",
    date: "December 1, 2025",
    readTime: "8 min read",
    tags: ["New Zealand", "Fiords", "Glaciers", "Nature"]
  },
  {
    id: "8",
    slug: "lisbon-golden-light",
    title: "Lisbon in Golden Light: Tiles, Trams & Pastéis de Nata",
    excerpt: "Europe's sunniest capital is a mosaic of azulejo tiles, cobblestone hills, and the world's most perfect custard tart.",
    content: `Lisbon has a quality of light that painters have been chasing for centuries. It bounces off the Tagus River, reflects from the thousands of azulejo tiles that cover every surface, and turns the city's seven hills into a golden amphitheater. I arrived in late afternoon and immediately understood why the Portuguese call it "the city of light."\n\nThe iconic Tram 28 is tourist-packed but worth it once. The tiny yellow car groans up impossibly steep streets, squeezing between buildings so close you could reach out and touch the laundry hanging from windows. But the real way to see Lisbon is on foot, getting lost in the Alfama district's labyrinth of alleys.\n\nI ate my way through the city with shameless dedication. The pastéis de nata at Manteigaria — served warm, dusted with cinnamon — set a standard that ruined all future custard tarts. In a tiny tasca in Mouraria, I had pica-pau (cubed steak in garlic sauce) that was so good I went back three times.\n\nThe fado music scene in Alfama is not a tourist show — it's a living tradition. In a dimly lit restaurant barely bigger than my living room, a woman sang with such raw emotion that the entire room fell silent. I didn't understand a word of Portuguese, but I understood everything.`,
    coverImage: "https://img.vibestack.site/s/lisbon%20tram%20golden%20light/1600/900",
    category: "City Guide",
    continent: "Europe",
    author: "Sofia Andersson",
    authorAvatar: "https://img.vibestack.site/s/woman%20portrait%20studio%20lighting/200/200",
    date: "November 14, 2025",
    readTime: "6 min read",
    tags: ["Lisbon", "Portugal", "Food", "City"]
  }
];

export const categories = ["All", "Culture", "Adventure", "Trekking", "Road Trip", "City Guide"];
export const continents = ["All", "Asia", "Europe", "Africa", "Americas", "Oceania"];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find(p => p.slug === slug);
}

export function getRelatedPosts(post: BlogPost, count = 3): BlogPost[] {
  return blogPosts
    .filter(p => p.id !== post.id)
    .filter(p => p.continent === post.continent || p.category === post.category)
    .slice(0, count);
}
