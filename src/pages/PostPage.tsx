import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Clock, MapPin, Calendar, Share2, Bookmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { getPostBySlug, getRelatedPosts } from "@/lib/data";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PostCard from "@/components/PostCard";
import NewsletterSection from "@/components/NewsletterSection";
import { motion } from "framer-motion";
import { toast } from "sonner";

export default function PostPage() {
  const { slug } = useParams();
  const post = getPostBySlug(slug || "");

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-4xl font-bold mb-4">Story Not Found</h1>
          <p className="text-muted-foreground mb-6">This story seems to have wandered off the map.</p>
          <Link to="/">
            <Button>Return Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const relatedPosts = getRelatedPosts(post);
  const paragraphs = post.content.split("\n\n");

  const galleryImages = [
    post.coverImage.replace('1600/900', '600/400'),
    `https://img.vibestack.site/s/${encodeURIComponent(post.tags[0] + ' landscape scenic')}/600/400`,
    `https://img.vibestack.site/s/${encodeURIComponent(post.tags[0] + ' local culture')}/600/400`,
  ];

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Image */}
      <div className="relative h-[60vh] min-h-[400px] mt-16">
        <img
          src={post.coverImage}
          alt={post.title}
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Article Content */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 -mt-32 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-2xl shadow-xl p-6 sm:p-10 md:p-14"
        >
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Badge variant="secondary" className="bg-primary/10 text-primary">{post.category}</Badge>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> {post.continent}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" /> {post.date}
            </span>
            <span className="text-sm text-muted-foreground flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> {post.readTime}
            </span>
          </div>

          {/* Title */}
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold leading-tight mb-6">
            {post.title}
          </h1>

          {/* Author */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <img
                src={post.authorAvatar}
                alt={post.author}
                loading="lazy"
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
              />
              <div>
                <p className="font-medium">{post.author}</p>
                <p className="text-sm text-muted-foreground">Travel Writer & Photographer</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toast.success("Link copied to clipboard!")}
              >
                <Share2 className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => toast.success("Story bookmarked!")}
              >
                <Bookmark className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <Separator className="mb-8" />

          {/* Body */}
          <div className="prose-custom space-y-6">
            {paragraphs.map((p, i) => (
              <div key={i}>
                <p className="text-foreground/85 leading-relaxed text-base sm:text-lg">{p}</p>
                {i === 1 && (
                  <div className="my-8 rounded-xl overflow-hidden">
                    <img
                      src={galleryImages[1]}
                      alt={`${post.tags[0]} scenery`}
                      loading="lazy"
                      className="w-full h-64 sm:h-80 object-cover"
                    />
                    <p className="text-xs text-muted-foreground mt-2 italic text-center">
                      The breathtaking landscapes of {post.tags[0]}
                    </p>
                  </div>
                )}
                {i === 3 && paragraphs.length > 4 && (
                  <div className="my-8 grid grid-cols-2 gap-4">
                    <div className="rounded-xl overflow-hidden">
                      <img
                        src={galleryImages[0]}
                        alt={`${post.tags[0]} detail`}
                        loading="lazy"
                        className="w-full h-48 object-cover"
                      />
                    </div>
                    <div className="rounded-xl overflow-hidden">
                      <img
                        src={galleryImages[2]}
                        alt={`${post.tags[0]} culture`}
                        loading="lazy"
                        className="w-full h-48 object-cover"
                      />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-10">
            {post.tags.map(tag => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        </motion.div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="font-serif text-2xl md:text-3xl font-bold mb-8">You Might Also Love</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((p, i) => (
              <PostCard key={p.id} post={p} index={i} />
            ))}
          </div>
        </section>
      )}

      <NewsletterSection />
      <Footer />
    </div>
  );
}
