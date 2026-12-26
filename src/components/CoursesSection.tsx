import { useState, useMemo } from 'react';
import { ArrowRight, Clock, LayoutGrid, List } from 'lucide-react';
import {
  COURSE_CATEGORIES,
  COURSES,
  formatINR,
  type BatchSlot,
  type CourseCategory,
  type CourseItem,
} from '../data/academyData';

interface CoursesSectionProps {
  onSelectBatchForDemo: (course: CourseItem, batch: BatchSlot) => void;
}

export function CoursesSection({ onSelectBatchForDemo }: CoursesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CourseCategory>('all');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'quarterly'>('monthly');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedBatchByCourse, setSelectedBatchByCourse] = useState<Record<string, string>>(() =>
    Object.fromEntries(COURSES.map((c) => [c.id, c.batches[0].id])),
  );

  const filteredCourses = useMemo(() => {
    if (activeCategory === 'all') return COURSES;
    return COURSES.filter((course) => course.category === activeCategory);
  }, [activeCategory]);

  const getSelectedBatch = (course: CourseItem): BatchSlot => {
    const selectedId = selectedBatchByCourse[course.id];
    return course.batches.find((b) => b.id === selectedId) ?? course.batches[0];
  };

  const handleBatchPick = (courseId: string, batchId: string) => {
    setSelectedBatchByCourse((prev) => ({ ...prev, [courseId]: batchId }));
  };

  return (
    <section id="courses" className="py-16 sm:py-20 lg:py-24 bg-slate-50 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight [text-wrap:balance]">
              Courses, fees &amp; batch timings
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Transparent fee structure with no hidden admission charges. Pick a class and preferred
              time slot to reserve your free demo class directly on WhatsApp.
            </p>
          </div>

          {/* Billing cycle & view switcher toolbar */}
          <div className="flex flex-wrap items-center gap-3">
            <div
              role="group"
              aria-label="Fee display period"
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  billingCycle === 'monthly'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('quarterly')}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  billingCycle === 'quarterly'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Quarterly (Save ~10%)
              </button>
            </div>

            <div
              role="group"
              aria-label="Course view format"
              className="hidden sm:inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-label="Card view"
                aria-pressed={viewMode === 'cards'}
                className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-label="Fee schedule table view"
                aria-pressed={viewMode === 'table'}
                className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category filter tabs (horizontal scroll friendly on mobile) */}
        <div
          role="tablist"
          aria-label="Filter courses by class group"
          className="mt-8 flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0"
        >
          {COURSE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:text-slate-900'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        {/* Cards view */}
        {viewMode === 'cards' ? (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => {
              const selectedBatch = getSelectedBatch(course);
              const feeAmount =
                billingCycle === 'monthly' ? course.monthlyFee : course.quarterlyFee;
              const feeSuffix = billingCycle === 'monthly' ? '/ month' : '/ quarter';
              const monthlyEquivalent = Math.round(course.quarterlyFee / 3);

              return (
                <article
                  key={course.id}
                  className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col h-full card-lift hover:border-slate-300 hover:shadow-md"
                >
                  {/* Clean unboxed metadata line */}
                  <div className="text-xs font-medium text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="text-blue-700 font-semibold">{course.classLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.boards}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.hoursPerWeek}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-semibold text-slate-900 leading-snug">
                    {course.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">{course.summary}</p>

                  {/* Subjects list (unboxed text) */}
                  <p className="mt-4 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
                    <span className="font-semibold text-slate-900">Subjects: </span>
                    {course.subjects.join(', ')}
                  </p>

                  {/* Fee block */}
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-baseline justify-between gap-2">
                    <div>
                      <span className="text-2xl font-bold text-slate-900 tabular-nums tracking-tight">
                        {formatINR(feeAmount)}
                      </span>
                      <span className="ml-1.5 text-sm text-slate-500">{feeSuffix}</span>
                    </div>
                    {billingCycle === 'quarterly' && (
                      <span className="text-xs text-slate-500 tabular-nums">
                        {formatINR(monthlyEquivalent)}/mo eff.
                      </span>
                    )}
                  </div>

                  {/* Interactive batch timing selector */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-700 mb-2 flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      Choose batch timing:
                    </p>
                    <div className="space-y-2">
                      {course.batches.map((batch) => {
                        const isPicked = selectedBatch.id === batch.id;
                        return (
                          <button
                            key={batch.id}
                            type="button"
                            onClick={() => handleBatchPick(course.id, batch.id)}
                            aria-pressed={isPicked}
                            className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                              isPicked
                                ? 'bg-blue-50/70 border-blue-700 text-slate-900'
                                : 'bg-slate-50/60 border-slate-200 text-slate-700 hover:border-slate-300'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-medium">
                              <span>{batch.days}</span>
                              <span
                                className={`tabular-nums ${
                                  batch.seatsLeft <= 2
                                    ? 'text-amber-700 font-semibold'
                                    : 'text-slate-500'
                                }`}
                              >
                                {batch.seatsLeft} seats left
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-slate-600 tabular-nums">
                              {batch.time}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-600">
                    {course.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className="mt-2 w-1 h-1 rounded-full bg-slate-400 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action button aligned to card bottom */}
                  <div className="mt-auto pt-6">
                    <button
                      type="button"
                      onClick={() => onSelectBatchForDemo(course, selectedBatch)}
                      className="group w-full inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors duration-200 cursor-pointer min-h-[44px]"
                    >
                      Book Demo for this Batch
                      <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          /* Clean Fee Schedule & Timings Table View */
          <div className="mt-6 bg-white border border-slate-200 rounded-xl overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[760px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-semibold text-slate-600">
                  <th className="py-3.5 px-5">Course &amp; Class</th>
                  <th className="py-3.5 px-4">Subjects</th>
                  <th className="py-3.5 px-4">Batch Timings</th>
                  <th className="py-3.5 px-4 text-right">
                    {billingCycle === 'monthly' ? 'Monthly Fee' : 'Quarterly Fee'}
                  </th>
                  <th className="py-3.5 px-5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredCourses.map((course) => {
                  const defaultBatch = getSelectedBatch(course);
                  const feeAmount =
                    billingCycle === 'monthly' ? course.monthlyFee : course.quarterlyFee;
                  return (
                    <tr key={course.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-4 px-5 align-top">
                        <p className="font-semibold text-slate-900">{course.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {course.classLabel} · {course.boards} · Max {course.batchSize} students
                        </p>
                      </td>
                      <td className="py-4 px-4 align-top text-slate-600">
                        {course.subjects.join(', ')}
                      </td>
                      <td className="py-4 px-4 align-top">
                        <div className="space-y-1">
                          {course.batches.map((b) => (
                            <p key={b.id} className="text-xs text-slate-700 tabular-nums">
                              <span className="font-medium">{b.days}:</span> {b.time}
                            </p>
                          ))}
                        </div>
                      </td>
                      <td className="py-4 px-4 align-top text-right tabular-nums">
                        <p className="font-semibold text-slate-900">{formatINR(feeAmount)}</p>
                        <p className="text-xs text-slate-500">
                          {billingCycle === 'monthly' ? 'per month' : 'per 3 months'}
                        </p>
                      </td>
                      <td className="py-4 px-5 align-top text-right">
                        <button
                          type="button"
                          onClick={() => onSelectBatchForDemo(course, defaultBatch)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-blue-700 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                        >
                          Book Demo
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
