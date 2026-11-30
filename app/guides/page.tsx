import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllGuides } from '@/lib/guides';

export const metadata: Metadata = {
  title: 'Guides — MIS reporting, Excel and Power Query',
  description:
    'Practical guides on monthly MIS reports, Power Query, Power BI dashboards and stock or ledger reporting, written from seven years of hands-on work.',
  alternates: { canonical: 'https://prashantkarna.com/guides' },
};

export default function GuidesIndex() {
  const guides = getAllGuides();

  return (
    <>
      <div className="wrap pb-2 pt-14 sm:pt-20">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-[#c8a86a]" />
          <p className="eyebrow">Guides</p>
        </div>

        <h1 className="display mt-7 max-w-[22ch] text-[2.4rem] sm:text-[3.2rem]">
          Reporting work, written down.
        </h1>

        <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-[#4a463e]">
          Everything here comes from building reports for finance, pharma, events and textile
          trading teams. Formulas that work, checks that catch errors, and the parts of a
          report that fail quietly.
        </p>

        <div className="mt-12 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-y border-[#e4d9c4] py-4 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8a8378]">
          <span>{guides.length} articles</span>
          <span className="text-[#c8a86a]">·</span>
          <span>MIS</span>
          <span>Power BI</span>
          <span>SQL</span>
          <span>Systems</span>
          <span className="ml-auto hidden sm:inline">Updated weekly</span>
        </div>
      </div>

      <div className="wrap pb-16">
        <div className="flex items-baseline justify-between gap-6 border-b border-[#c8a86a] pb-3 pt-10">
          <h2 className="eyebrow">All articles</h2>
          <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#8a8378]">
            Newest first
          </span>
        </div>

        <ol>
          {guides.map((guide, i) => (
            <li key={guide.slug} className="border-b border-[#e4d9c4]">
              <Link
                href={`/guides/${guide.slug}`}
                className="group grid gap-2 py-7 sm:grid-cols-[2.6rem_1fr_9rem] sm:gap-5"
              >
                <span className="num font-mono text-[11.5px] text-[#b08b4a]">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span>
                  <span
                    className="block text-[20.5px] leading-snug text-[#1a1713] transition-colors group-hover:text-[#7e5e24]"
                    style={{ fontFamily: 'var(--font-display), Georgia, serif' }}
                  >
                    {guide.title}
                  </span>
                  <span className="mt-2 block max-w-[64ch] text-[13.5px] leading-relaxed text-[#6b655a]">
                    {guide.description}
                  </span>
                </span>

                <span className="flex items-start justify-between gap-4 sm:block sm:text-right">
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#7e5e24]">
                    {guide.category}
                  </span>
                  <span className="mt-1 block font-mono text-[10px] text-[#9a917f]">
                    {guide.readMinutes} min
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
