import { ArrowRight } from 'lucide-react';
import { ACADEMY_INFO, HERO_METRICS } from '../data/academyData';
import { SafeImage } from './SafeImage';

interface HeroProps {
  onBookDemoClick: () => void;
}

export function Hero({ onBookDemoClick }: HeroProps) {
  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left proposition column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-slate-500 mb-4">
              <span className="text-amber-700 font-semibold">{ACADEMY_INFO.area}, {ACADEMY_INFO.city}</span>
              <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
              Classes 6 to 12 (CBSE / ICSE)
            </p>

            <h1 className="font-display font-semibold text-slate-900 tracking-tight leading-[1.08] text-[clamp(2.25rem,4.3vw,3.6rem)] [text-wrap:balance]">
              Small-batch coaching built for real understanding
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Personal attention in batches of 15 students, weekly Sunday tests with parent
              WhatsApp reports, and experienced faculty led by Ananya Sharma.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <button
                type="button"
                onClick={onBookDemoClick}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg shadow-sm transition-all duration-200 whitespace-nowrap cursor-pointer min-h-[48px]"
              >
                Book Free Demo Class
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>

              <a
                href="#courses"
                className="inline-flex items-center justify-center sm:justify-start py-2 text-sm sm:text-base font-medium text-slate-800 hover:text-blue-700 border-b border-slate-300 hover:border-blue-700 transition-colors self-start sm:self-center whitespace-nowrap"
              >
                View courses, fees &amp; timings
              </a>
            </div>
          </div>

          {/* Right visual anchor with layered editorial backing */}
          <div className="lg:col-span-6 relative pb-3 pr-0 sm:pr-3">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -top-3 -right-2 w-36 h-36 hero-dot-grid rounded-lg pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute inset-y-4 left-4 right-0 bg-slate-100 border border-slate-200/80 rounded-2xl pointer-events-none"
            />
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-slate-900 border border-slate-200 shadow-lg">
              <SafeImage
                src={ACADEMY_INFO.heroImage}
                alt="Small-batch mathematics class at Achieve Academy with teacher explaining quadratic equations"
                fallbackLabel="Achieve Academy Classroom"
                loading="eager"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/85 via-slate-950/40 to-transparent px-5 pt-12 pb-4">
                <p className="text-xs sm:text-sm font-medium text-white tracking-wide">
                  Inside a live 15-student Mathematics &amp; Science batch
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column outcome strip below the split */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-8">
          {HERO_METRICS.map((metric, idx) => (
            <div key={metric.id} className="min-w-0">
              <p
                className={`font-display text-2xl sm:text-3xl font-semibold tabular-nums tracking-tight ${
                  idx === 1 ? 'text-amber-700' : 'text-slate-900'
                }`}
              >
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{metric.label}</p>
              <p className="mt-0.5 text-xs sm:text-sm text-slate-500">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
