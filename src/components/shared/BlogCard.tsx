import { motion } from 'framer-motion';
import type { BlogPost } from '../../types';
import { formatDate } from '../../utils';

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

export default function BlogCard({ post, index }: BlogCardProps) {
  return (
    <motion.a
      href={post.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="block group bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all duration-300"
    >
      <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
        <time>{formatDate(post.date)}</time>
        {post.tags?.map((tag) => (
          <span key={tag} className="px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-300">
            {tag}
          </span>
        ))}
      </div>
      <h3 className="text-lg font-semibold text-white group-hover:text-purple-400 transition-colors mb-2">
        {post.title}
      </h3>
      <p className="text-sm text-gray-400 leading-relaxed">{post.excerpt}</p>
    </motion.a>
  );
}
