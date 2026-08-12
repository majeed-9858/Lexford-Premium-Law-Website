import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, Check, Clock, Facebook, Linkedin, Link2, Twitter } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { CTASection } from '@/components/CTASection';
import { SectionHeading } from '@/components/SectionHeading';
import { BlogCard } from '@/components/cards/BlogCard';
import { Reveal, StaggerGroup } from '@/components/Reveal';
import { BackdropImage } from '@/components/SmartImage';
import { getBlogPost, relatedPosts } from '@/data/blog';
import { getAttorney } from '@/data/attorneys';
import { site } from '@/data/site';
import { photoUrl, photos } from '@/data/images';

export default function BlogArticle() {
  const { slug = '' } = useParams();
  const post = getBlogPost(slug);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26, restDelta: 0.001 });

  if (!post) return <Navigate to="/blog" replace />;

  const author = getAttorney(post.author);
  const related = relatedPosts(post);
  const url = `${site.url}/blog/${post.slug}`;

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        image={post.image}
        type="article"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: photoUrl(photos[post.image].id, 1200, 630),
          author: { '@type': 'Person', name: author?.name ?? site.name },
          publisher: { '@type': 'Organization', name: site.name, url: site.url },
          mainEntityOfPage: url,
        }}
      />

      <article>
        <header className="relative flex min-h-[62vh] items-end overflow-hidden pt-32">
          <BackdropImage
            photo={post.image}
            priority
            overlayClassName="bg-gradient-to-t from-ink via-ink/85 to-ink/40"
          />

          <div className="container relative pb-[clamp(2.5rem,5vw,4.5rem)]">
            <Reveal kind="fade">
              <Link
                to="/blog"
                className="group inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-white/55 transition-colors hover:text-gold"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-500 ease-premium group-hover:-translate-x-1" aria-hidden="true" />
                All Articles
              </Link>
            </Reveal>

            <Reveal kind="fade" delay={0.06}>
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className="border border-gold/40 bg-ink/50 px-3 py-1.5 font-sans text-[0.6rem] uppercase tracking-[0.22em] text-gold backdrop-blur-sm">
                  {post.category}
                </span>
                <time dateTime={post.date} className="font-sans text-[0.72rem] uppercase tracking-[0.16em] text-white/50">
                  {post.displayDate}
                </time>
                <span className="flex items-center gap-1.5 font-sans text-[0.72rem] uppercase tracking-[0.16em] text-white/50">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  {post.readingTime} min read
                </span>
              </div>
            </Reveal>

            <Reveal kind="up" delay={0.12}>
              <h1 className="mt-6 max-w-4xl text-display-lg">{post.title}</h1>
            </Reveal>

            {author && (
              <Reveal kind="up" delay={0.2}>
                <div className="mt-8 flex items-center gap-4">
                  <img
                    src={photoUrl(photos[author.image].id, 120, 120)}
                    alt={author.name}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 rounded-full border border-gold/30 object-cover"
                  />
                  <div>
                    <Link to={`/attorneys/${author.slug}`} className="link-underline text-[0.95rem] text-offwhite">
                      {author.name}
                    </Link>
                    <p className="text-[0.78rem] text-white/45">{author.position}</p>
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Reading progress for the article itself. */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px origin-left bg-gradient-to-r from-gold to-gold-soft"
            style={{ scaleX: progress }}
          />
        </header>

        <div className="container section-padding">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            <aside className="lg:col-span-3">
              <div className="lg:sticky lg:top-32">
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">Share</p>
                <div className="mt-4 h-px w-full gold-rule" />
                <ShareRow url={url} title={post.title} />

                {author && (
                  <div className="mt-10 hidden lg:block">
                    <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">Written by</p>
                    <div className="mt-4 h-px w-full gold-rule" />
                    <p className="mt-5 text-[1rem] text-offwhite">{author.name}</p>
                    <p className="mt-1 text-[0.82rem] text-white/45">{author.focus}</p>
                    <Link
                      to={`/attorneys/${author.slug}`}
                      className="link-underline mt-4 inline-block font-sans text-[0.68rem] uppercase tracking-[0.18em] text-gold"
                    >
                      View profile
                    </Link>
                  </div>
                )}
              </div>
            </aside>

            <div className="lg:col-span-9 xl:col-span-8">
              <p className="font-serif text-[1.4rem] leading-relaxed text-offwhite/85 md:text-[1.6rem]">
                {post.excerpt}
              </p>
              <div className="mt-9 h-px w-full bg-white/10" />

              <div className="article-body mt-9 max-w-prose">
                {post.body.map((section, index) => (
                  <Reveal key={section.heading ?? `section-${index}`} kind="up" delay={0.03}>
                    <section>
                      {section.heading && <h2>{section.heading}</h2>}
                      {section.paragraphs?.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                      {section.list && (
                        <ul>
                          {section.list.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                      {section.quote && <blockquote>{section.quote}</blockquote>}
                    </section>
                  </Reveal>
                ))}
              </div>

              <div className="mt-14 border-t border-white/10 pt-8">
                <p className="text-[0.78rem] leading-relaxed text-white/35">
                  This article is general information prepared for a demonstration website. It is not legal advice
                  and does not create an attorney–client relationship. Speak to a lawyer about your own
                  circumstances before acting.
                </p>
              </div>

              <div className="mt-8 lg:hidden">
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-white/35">Share</p>
                <ShareRow url={url} title={post.title} />
              </div>
            </div>
          </div>
        </div>
      </article>

      <section className="section-padding bg-ink-800" aria-labelledby="related-heading">
        <div className="container">
          <SectionHeading eyebrow="Keep Reading" title={<span id="related-heading">Related Articles</span>} />
          <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" gap={0.09}>
            {related.map((item) => (
              <BlogCard key={item.slug} post={item} />
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CTASection photo="meetingRoom" />
    </>
  );
}

function ShareRow({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const share = [
    { label: 'Share on LinkedIn', icon: Linkedin, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}` },
    { label: 'Share on X', icon: Twitter, href: `https://x.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
    { label: 'Share on Facebook', icon: Facebook, href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-5 flex gap-2">
      {share.map((item) => (
        <a
          key={item.label}
          href={item.href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={item.label}
          className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/55 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-gold hover:text-gold"
        >
          <item.icon className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? 'Link copied' : 'Copy link'}
        className="flex h-10 w-10 items-center justify-center border border-white/12 text-white/55 transition-all duration-500 ease-premium hover:-translate-y-1 hover:border-gold hover:text-gold"
      >
        {copied ? <Check className="h-4 w-4 text-gold" aria-hidden="true" /> : <Link2 className="h-4 w-4" aria-hidden="true" />}
      </button>
    </div>
  );
}
