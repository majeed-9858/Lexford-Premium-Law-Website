import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import type { BlogPost } from '@/data/blog';
import { getAttorney } from '@/data/attorneys';
import { ImageFrame } from '@/components/SmartImage';
import { Reveal } from '@/components/Reveal';

interface BlogCardProps {
  post: BlogPost;
  /** Wide layout for the lead article on the blog index. */
  featured?: boolean;
}

export function BlogCard({ post, featured = false }: BlogCardProps) {
  const author = getAttorney(post.author);

  return (
    <Reveal as="article" kind="up" inStagger className="h-full">
      <Link
        to={`/blog/${post.slug}`}
        className={`group flex h-full overflow-hidden border border-white/10 bg-ink-700 transition-all duration-700 ease-premium hover:-translate-y-1.5 hover:border-gold/40 hover:shadow-card-hover ${
          featured ? 'flex-col lg:flex-row' : 'flex-col'
        }`}
      >
        <div className={`relative overflow-hidden ${featured ? 'aspect-[16/10] lg:aspect-auto lg:w-1/2' : 'aspect-[16/10]'}`}>
          <ImageFrame
            photo={post.image}
            overlay="soft"
            sizes={featured ? '(min-width: 1024px) 48vw, 92vw' : '(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw'}
            width={featured ? 1200 : 900}
            className="h-full w-full"
            imageClassName="transition-transform duration-[1400ms] ease-premium group-hover:scale-105"
          />
          <span className="absolute left-5 top-5 border border-gold/40 bg-ink/70 px-3 py-1.5 font-sans text-[0.6rem] uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
            {post.category}
          </span>
        </div>

        <div className={`relative flex flex-1 flex-col p-6 lg:p-8 ${featured ? 'lg:justify-center' : ''}`}>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold to-gold-soft transition-transform duration-700 ease-premium group-hover:scale-x-100"
          />
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[0.68rem] uppercase tracking-[0.16em] text-white/40">
            <time dateTime={post.date}>{post.displayDate}</time>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {post.readingTime} min read
            </span>
          </div>

          <h3
            className={`mt-4 leading-tight transition-colors duration-500 group-hover:text-gold-soft ${
              featured ? 'text-[1.75rem] lg:text-[2.25rem]' : 'text-[1.35rem]'
            }`}
          >
            {post.title}
          </h3>

          <p className="mt-4 flex-1 text-[0.94rem] leading-relaxed text-white/55">{post.excerpt}</p>

          <div className="mt-7 flex items-center justify-between gap-4 border-t border-white/8 pt-5">
            {author && <span className="font-sans text-[0.76rem] text-white/45">{author.name}</span>}
            <span className="inline-flex items-center gap-2 font-sans text-[0.66rem] uppercase tracking-[0.2em] text-gold">
              Read Article
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-500 ease-premium group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}
