import { useState, useMemo } from 'react';
import { RESULTS_SUMMARY, TESTIMONIALS } from '../data/academyData';

type TestimonialFilter = 'all' | 'student' | 'parent';

export function ResultsSection() {
  const [filter, setFilter] = useState<TestimonialFilter>('all');

  const visibleTestimonials = useMemo(() => {
    if (filter === 'all') return TESTIMONIALS;
    return TESTIMONIALS.filter((item) => item.type === filter);
  }, [filter]);

  return (
    <section id="results" className="py-16 sm:py-20 lg:py-24 bg-[#0B1220] text-slate-100 border-b border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Results metrics row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-slate-800">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-amber-300 mb-3 tracking-wide">
              Board Results &amp; Family Stories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white tracking-tight [text-wrap:balance]">
              What our students &amp; parents say
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Verified board results and honest feedback from families across Gomti Nagar and Indira
              Nagar.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 shrink-0">
            {RESULTS_SUMMARY.map((stat) => (
              <div key={stat.id}>
                <p className="font-display text-2xl sm:text-3xl font-semibold text-amber-300 tabular-nums">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-white leading-snug">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{stat.context}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Filter segmented control */}
        <div className="mt-8 flex items-center justify-between gap-4 flex-wrap">
          <div
            role="tablist"
            aria-label="Filter testimonials"
            className="inline-flex items-center p-1 bg-slate-800/90 border border-slate-700/70 rounded-lg"
          >
            {(
              [
                { id: 'all', label: 'All Stories' },
                { id: 'student', label: 'Students' },
                { id: 'parent', label: 'Parents' },
              ] as { id: TestimonialFilter; label: string }[]
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-400">
            Showing {visibleTestimonials.length} of {TESTIMONIALS.length} verified reviews
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleTestimonials.map((item) => (
            <blockquote
              key={item.id}
              className="bg-slate-900/90 border border-slate-800 rounded-xl p-6 sm:p-8 flex flex-col justify-between card-lift hover:border-amber-300/40"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs font-medium text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-amber-300 font-semibold tracking-wide">
                      {item.outcome}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.year}</span>
                  </div>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="w-7 h-7 text-amber-300/40 shrink-0"
                    fill="currentColor"
                  >
                    <path d="M9.5 6C6.46 6 4 8.46 4 11.5V18h6v-6H7c0-1.66 1.34-3 3-3V6h-.5Zm9 0C15.46 6 13 8.46 13 11.5V18h6v-6h-3c0-1.66 1.34-3 3-3V6h-.5Z" />
                  </svg>
                </div>

                <p className="mt-5 font-display italic text-lg sm:text-[1.15rem] text-slate-100 leading-relaxed">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-7 pt-4 border-t border-slate-800">
                <p className="text-sm font-semibold text-white tracking-wide">{item.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{item.meta}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
