import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import AdSlot from '@/components/AdSlot';
import ArticleFigure from '@/components/ArticleFigure';
import { getAllGuides, getGuide, getGuideSlugs } from '@/lib/guides';

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return getGuideSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const guide = getGuide(params.slug);
  if (!guide) return { title: 'Guide not found' };
  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    alternates: { canonical: `https://prashantkarna.com/guides/${guide.slug}` },
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: 'article',
      url: `https://prashantkarna.com/guides/${guide.slug}`,
      publishedTime: guide.date,
      modifiedTime: guide.updated ?? guide.date,
      authors: ['Prashant Karna'],
    },
  };
}

export default function GuidePage({ params }: Params) {
  const guide = getGuide(params.slug);
  if (!guide) notFound();

  const related = getAllGuides().filter((g) => g.slug !== guide.slug).slice(0, 2);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: guide.title,
    description: guide.description,
    datePublished: guide.date,
    dateModified: guide.updated ?? guide.date,
    author: {
      '@type': 'Person',
      name: 'Prashant Karna',
      url: 'https://prashantkarna.com',
      jobTitle: 'Data Analyst',
    },
    publisher: { '@type': 'Person', name: 'Prashant Karna' },
    mainEntityOfPage: `https://prashantkarna.com/guides/${guide.slug}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <article>
        <header className="wrap-narrow pb-9 pt-12 sm:pt-14">
          <nav className="flex items-center gap-2.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8a8378]">
            <Link href="/guides" className="transition-colors hover:text-[#7e5e24]">
              Guides
            </Link>
            <span className="text-[#c8a86a]">/</span>
            <span className="text-[#7e5e24]">{guide.category}</span>
          </nav>

          <h1 className="display mt-6 text-[2.05rem] leading-[1.12] sm:text-[2.6rem]">
            {guide.title}
          </h1>

          <p className="mt-6 max-w-[56ch] text-[16.5px] leading-relaxed text-[#4a463e]">
            {guide.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#c8a86a] py-3 font-mono text-[10.5px] uppercase tracking-[0.1em] text-[#8a8378]">
            <span className="text-[#1a1713]">Prashant Karna</span>
            <span className="text-[#c8a86a]">·</span>
            <span>Data analyst</span>
            <span className="text-[#c8a86a]">·</span>
            <time dateTime={guide.date}>
              {new Date(guide.date).toLocaleDateString('en-GB', {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </time>
            <span className="text-[#c8a86a]">·</span>
            <span>{guide.readMinutes} min read</span>
          </div>
        </header>

        <ArticleFigure category={guide.category} figure={guide.figure} />

        <div className="wrap-narrow pb-8 pt-10">
          <div className="prose-article" dangerouslySetInnerHTML={{ __html: guide.html }} />

          <div className="mt-12">
            <AdSlot slot="article-footer" />
          </div>

          <aside className="band mt-14 border-y border-[#e4d9c4] px-6 py-7">
            <p className="eyebrow">Need this built</p>
            <p className="mt-3 max-w-[52ch] text-[15.5px] leading-relaxed text-[#3a3730]">
              I build reporting packs, flow and inventory systems and dashboards for businesses
              that run on spreadsheets. Send the file and what it has to answer.
            </p>
            <Link
              href="/contact"
              className="mt-5 inline-block text-[13px] text-[#7e5e24] underline decoration-[#c8a86a] underline-offset-4 hover:decoration-[#7e5e24]"
            >
              Let&apos;s connect →
            </Link>
          </aside>

          {related.length > 0 && (
            <section className="mt-14">
              <div className="border-b border-[#c8a86a] pb-3">
                <h2 className="eyebrow">Read next</h2>
              </div>
              <ul>
                {related.map((g) => (
                  <li key={g.slug} className="border-b border-[#e4d9c4]">
                    <Link
                      href={`/guides/${g.slug}`}
                      className="group flex items-baseline justify-between gap-6 py-5"
                    >
                      <span>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.1em] text-[#9a917f]">
                          {g.category}
                        </span>
                        <span className="mt-1.5 block text-[17.5px] text-[#1a1713] transition-colors group-hover:text-[#7e5e24]"
                          style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
                        >
                          {g.title}
                        </span>
                      </span>
                      <span className="shrink-0 font-mono text-[10.5px] text-[#9a917f]">
                        {g.readMinutes} min
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
