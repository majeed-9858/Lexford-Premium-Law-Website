import { blogPosts } from '@/data/blog';
import { BlogCard } from '@/components/cards/BlogCard';
import { SectionHeading } from '@/components/SectionHeading';
import { StaggerGroup } from '@/components/Reveal';
import { Button } from '@/components/Button';

export function BlogPreview({ limit = 3 }: { limit?: number }) {
  const posts = blogPosts.slice(0, limit);

  return (
    <section className="section-padding bg-ink-800" aria-labelledby="insights-heading">
      <div className="container">
        <SectionHeading
          eyebrow="Insights"
          title={<span id="insights-heading">Notes From the Practice</span>}
          intro="Practical writing on the questions clients actually ask, published by the lawyers who handle the work."
          action={
            <Button to="/blog" variant="outline" size="sm" withArrow>
              Read the Blog
            </Button>
          }
        />

        <StaggerGroup className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" gap={0.09}>
          {posts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
