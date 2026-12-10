import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { getNextTestimonialIndex } from '../utils/marketplace';

interface Testimonial {
  name: string;
  role: string;
  city: string;
  initials: string;
  quote: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Wanjiku Kamau',
    role: 'Verified Amazon US & Nairobi Shopper',
    city: 'Kilimani, Nairobi',
    initials: 'WK',
    quote:
      'Ordered audio gear from Amazon US and espresso accessories from Salibay Local in one M-Pesa checkout. GoShipping cleared customs cleanly with zero extra fees at the door.',
  },
  {
    name: 'Brian Ochieng',
    role: 'Hardware & Audio Buyer',
    city: 'Westlands, Nairobi',
    initials: 'BO',
    quote:
      'Pasting a US store URL and seeing the exact landed KES price with air freight and KRA duty upfront makes December gift ordering predictable every single time.',
  },
  {
    name: 'Amina Hassan',
    role: 'UK Skincare & Home Collector',
    city: 'Nyali, Mombasa',
    initials: 'AH',
    quote:
      'My CeraVe UK bundle and kitchenware arrived gift-ready and sealed. Virtual Locker tracking updates from Heathrow straight to Mombasa were effortless.',
  },
  {
    name: 'Daniel Mutua',
    role: '1688 & Dubai Express Importer',
    city: 'Lavington, Nairobi',
    initials: 'DM',
    quote:
      'Salibay bridges local next-day essentials and global sourcing better than any marketplace in Kenya. M-Pesa STK confirmation took five seconds.',
  },
];

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);

  const goTo = (nextIdx: number) => {
    if (nextIdx === activeIndex) return;
    setIsSwapping(true);
    window.setTimeout(() => {
      setActiveIndex(nextIdx);
      setIsSwapping(false);
    }, 220);
  };

  const handleStep = (direction: -1 | 1) => {
    const next = getNextTestimonialIndex(activeIndex, direction, TESTIMONIALS.length);
    goTo(next);
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 reveal-on-scroll">
      <div className="rounded-[18px] bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#047857]">
              Trusted across Kenya · 4.9 / 5 Verified Rating
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F172A] mt-1">
              Kenyan Shopper Stories
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white border border-[#CBD5E1] text-[#0F172A] flex items-center justify-center transition-colors hover:border-[#EC008C] hover:text-[#C40074] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-[#047857] hover:bg-[#065F46] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          className={`pt-8 transition-all duration-200 ${
            isSwapping ? 'opacity-0 translate-y-1' : 'opacity-100 translate-y-0'
          }`}
        >
          <div className="flex items-center gap-1 text-[#F59E0B] mb-4" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
            ))}
          </div>

          <blockquote
            className="text-lg sm:text-2xl font-normal text-[#0F172A] leading-relaxed max-w-4xl"
            data-testid="testimonial-quote"
          >
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-[#064E3B] text-white font-bold text-sm flex items-center justify-center">
                {current.initials}
              </div>
              <div>
                <p className="font-bold text-sm text-[#0F172A]" data-testid="testimonial-author">
                  {current.name}
                </p>
                <p className="text-xs text-[#475569]">
                  {current.role} · {current.city}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2" role="tablist" aria-label="Choose testimonial">
              {TESTIMONIALS.map((t, idx) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View testimonial from ${t.name}`}
                  onClick={() => goTo(idx)}
                  className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
                    idx === activeIndex ? 'w-7 bg-[#EC008C]' : 'w-2.5 bg-[#CBD5E1] hover:bg-[#94A3B8]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
