import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { JOURNAL_ARTICLES } from '../../data/marketplaceData';
import type { PageRouteId } from '../../types/marketplace';
import { DecemberSnowfall } from '../DecemberDecor';

interface JournalPageProps {
  articleSlug?: string;
  onNavigate: (page: PageRouteId, param?: string) => void;
}

export function JournalPage({ articleSlug, onNavigate }: JournalPageProps) {
  const activeArticle = articleSlug
    ? JOURNAL_ARTICLES.find((a) => a.slug === articleSlug)
    : undefined;

  if (activeArticle) {
    return (
      <div className="bg-white pb-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-8 pt-8 space-y-6">
          <button
            type="button"
            onClick={() => onNavigate('journal')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#047857] hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Back to All Salibay Stories</span>
          </button>

          <div className="space-y-3">
            <span className="inline-flex px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] text-xs font-semibold">
              {activeArticle.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-[#0F172A] leading-tight">
              {activeArticle.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#64748B]">
              <span>{activeArticle.author}</span>
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                {activeArticle.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                {activeArticle.readTime}
              </span>
            </div>
          </div>

          <div className="aspect-[16/9] rounded-[18px] overflow-hidden border border-[#E2E8F0]">
            <img
              src={activeArticle.imageUrl}
              alt={activeArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4 text-base text-[#334155] leading-relaxed">
            {activeArticle.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="rounded-[16px] bg-[#064E3B] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
                Curated From This Story
              </p>
              <p className="text-base font-bold mt-0.5">
                Shop the featured collection in Kenyan Shillings
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('collection', activeArticle.relatedCollectionSlug)}
              className="px-6 py-3 rounded-full bg-[#D1007C] hover:bg-[#B30068] text-white text-xs font-semibold inline-flex items-center gap-2 shrink-0 cursor-pointer"
            >
              <span>Shop Featured Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white pb-16">
      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-6">
        <div className="relative rounded-[20px] overflow-hidden bg-[#991B1B] text-white p-8 sm:p-10">
          <DecemberSnowfall density="subtle" />
          <div className="relative z-10 max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#FDE68A]">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              Salibay Editorial Journal &amp; Holiday Dispatch
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Cross-Border Shopping Guides for Kenya
            </h1>
            <p className="text-sm sm:text-base text-white/90">
              Practical Playbooks from our Nairobi customs desk on KRA landed duties, 240V local
              stocking, and December locker consolidation.
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-[1280px] mx-auto px-4 sm:px-8 pt-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {JOURNAL_ARTICLES.map((art) => (
            <article
              key={art.id}
              className="rounded-[18px] border border-[#E2E8F0] overflow-hidden flex flex-col justify-between bg-white hover:shadow-md transition-shadow"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#F8FAFC]">
                  <img
                    src={art.imageUrl}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#047857]">{art.category}</span>
                    <span className="text-[#64748B]">{art.readTime}</span>
                  </div>
                  <h2 className="text-lg font-bold text-[#0F172A] leading-snug">{art.title}</h2>
                  <p className="text-xs text-[#475569] leading-relaxed">{art.excerpt}</p>
                </div>
              </div>

              <div className="px-6 pb-6">
                <button
                  type="button"
                  onClick={() => onNavigate('journal', art.slug)}
                  className="text-xs font-bold text-[#C40074] hover:text-[#B30068] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Read Story</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
