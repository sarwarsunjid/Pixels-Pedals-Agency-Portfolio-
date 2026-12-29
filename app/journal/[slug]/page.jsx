
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { JOURNAL_POSTS } from '@/data/portfolio-data';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  MapPin,
  BookOpen
} from 'lucide-react';

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({
    slug: post.id,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const post = JOURNAL_POSTS.find(
    (item) => item.id === slug
  );

  if (!post) {
    return {
      title: 'Article Not Found | Pixels & Pedals',
    };
  }

  return {
    title: `${post.title} | Pixels & Pedals`,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
    },
  };
}

export default async function JournalDetailsPage({ params }) {
  const { slug } = await params;

  const post = JOURNAL_POSTS.find(
    (item) => item.id === slug
  );

  if (!post) notFound();

  const relatedPosts = JOURNAL_POSTS.filter(
    (item) =>
      item.category === post.category &&
      item.id !== post.id
  ).slice(0, 2);

  return (
    <main className="min-h-screen bg-[#0B0F0E] text-[#F3F1EC]">

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">

        {/* Back Navigation */}
        <Link
          href="/journal"
          className="inline-flex items-center gap-2 text-sm font-mono text-[#A5B1AB] hover:text-[#B8F34D] transition-colors"
        >
          <ArrowLeft size={16} />
          Back to Journal
        </Link>

        {/* Article Header */}
        <header className="mt-12">

          <div className="flex flex-wrap items-center gap-3 mb-6">

            <span
              className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-[#0B0F0E]"
              style={{ backgroundColor: post.accent }}
            >
              {post.category}
            </span>

            <span className="text-xs font-mono text-[#8B9891]">
              {post.date}
            </span>

            <span className="inline-flex items-center gap-1 text-xs font-mono text-[#8B9891]">
              <Clock size={13} />
              {post.readTime}
            </span>

          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.15]">
            {post.title}
          </h1>

          <p className="mt-6 text-base sm:text-lg text-[#A5B1AB] leading-relaxed">
            {post.excerpt}
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs font-mono text-[#87958E]">
            <MapPin size={14} />
            {post.location}
          </div>

        </header>

        {/* Full Article Content */}
        <article className="mt-12 md:mt-16 border-t border-[#22302B] pt-10">

          <div className="max-w-3xl space-y-7">

            {post.content.map((paragraph, index) => (
              <p
                key={index}
                className="text-base sm:text-lg text-[#C0CAC4] leading-[1.9]"
              >
                {paragraph}
              </p>
            ))}

          </div>

          {/* Article Tags */}
          <div className="mt-12 pt-8 border-t border-[#22302B]">

            <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#87958E] mb-4">
              Filed Under
            </p>

            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-2 rounded-full border border-[#2A3932] text-xs font-mono text-[#A5B1AB]"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>

        </article>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mt-20 pt-10 border-t border-[#22302B]">

            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl sm:text-3xl font-semibold">
                More Field Notes
              </h2>

              <BookOpen className="text-[#B8F34D]" size={22} />
            </div>

            <div className="grid sm:grid-cols-2 gap-5">

              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/journal/${related.id}`}
                  className="group p-6 rounded-2xl bg-[#101715] border border-[#22302B] hover:border-[#B8F34D]/60 transition-all"
                >

                  <span
                    className="text-xs font-mono"
                    style={{ color: related.accent }}
                  >
                    {related.category}
                  </span>

                  <h3 className="mt-3 text-lg font-semibold leading-snug group-hover:text-[#B8F34D] transition-colors">
                    {related.title}
                  </h3>

                  <span className="inline-flex items-center gap-2 mt-5 text-xs font-mono uppercase tracking-wider text-[#F3F1EC]">
                    Read Article
                    <ArrowUpRight size={14} />
                  </span>

                </Link>
              ))}

            </div>

          </section>
        )}

        {/* Bottom Navigation */}
        <div className="mt-16 pt-8 border-t border-[#22302B]">

          <Link
            href="/journal"
            className="inline-flex items-center gap-2 text-sm font-mono text-[#B8F34D] hover:gap-3 transition-all"
          >
            <ArrowLeft size={16} />
            Explore All Journal Entries
          </Link>

        </div>

      </div>

    </main>
  );
}
