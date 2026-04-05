import { Link } from "react-router-dom";
import { Clock, MapPin } from "lucide-react";
import { BlogPost } from "@/lib/data";
import { motion } from "framer-motion";

interface PostCardProps {
  post: BlogPost;
  variant?: "default" | "large" | "horizontal";
  index?: number;
}

export default function PostCard({ post, variant = "default", index = 0 }: PostCardProps) {
  if (variant === "horizontal") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Link
          to={`/post/${post.slug}`}
          className="group flex flex-col sm:flex-row gap-5 p-4 rounded-xl hover:bg-card transition-colors"
        >
          <div className="sm:w-64 h-48 sm:h-40 flex-shrink-0 rounded-lg overflow-hidden">
            <img
              src={post.coverImage.replace('1600/900', '600/400')}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3" /> {post.continent}
              </span>
            </div>
            <h3 className="font-serif text-lg font-semibold group-hover:text-primary transition-colors line-clamp-2">
              {post.title}
            </h3>
            <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{post.excerpt}</p>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-xs text-muted-foreground">{post.date}</span>
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Clock className="w-3 h-3" /> {post.readTime}
              </span>
            </div>
          </div>
        </Link>
      </motion.article>
    );
  }

  if (variant === "large") {
    return (
      <motion.article
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
      >
        <Link to={`/post/${post.slug}`} className="group block">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4">
            <img
              src={post.coverImage.replace('1600/900', '800/600')}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <span className="px-3 py-1 bg-accent text-accent-foreground text-xs font-semibold uppercase tracking-wider rounded-full">
                {post.category}
              </span>
            </div>
          </div>
          <h3 className="font-serif text-xl md:text-2xl font-semibold group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
          <div className="flex items-center gap-4 mt-3">
            <div className="flex items-center gap-2">
              <img src={post.authorAvatar} alt={post.author} loading="lazy" className="w-6 h-6 rounded-full object-cover" />
              <span className="text-sm font-medium">{post.author}</span>
            </div>
            <span className="text-xs text-muted-foreground">{post.date}</span>
          </div>
        </Link>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={`/post/${post.slug}`} className="group block">
        <div className="relative aspect-[3/2] rounded-xl overflow-hidden mb-3">
          <img
            src={post.coverImage.replace('1600/900', '600/400')}
            alt={post.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" /> {post.readTime}
          </span>
        </div>
        <h3 className="font-serif text-lg font-semibold group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        <p className="text-muted-foreground text-sm mt-1 line-clamp-2">{post.excerpt}</p>
      </Link>
    </motion.article>
  );
}
