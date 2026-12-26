import {
  ACADEMY_INFO,
  SUPPORT_FACULTY,
  TEACHING_PRINCIPLES,
} from '../data/academyData';
import { SafeImage } from './SafeImage';

export function FacultySection() {
  return (
    <section id="faculty" className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lead educator intro split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5 relative pb-3 pl-0 sm:pl-3">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -bottom-2 -left-2 w-28 h-28 hero-dot-grid rounded-lg pointer-events-none"
            />
            <div
              aria-hidden="true"
              className="hidden sm:block absolute top-4 bottom-0 left-0 right-4 bg-slate-100 border border-slate-200/80 rounded-2xl pointer-events-none"
            />
            <div className="relative w-full h-full min-h-[340px] max-h-[540px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md">
              <SafeImage
                src={ACADEMY_INFO.teacherImage}
                alt="Ananya Sharma, Founder and Lead Mathematics Educator at Achieve Academy"
                fallbackLabel="Ananya Sharma — Lead Educator"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-semibold text-amber-700 mb-3">
              Meet the Founder &amp; Lead Educator
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-900 tracking-tight">
              Ananya Sharma
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              M.Sc. Mathematics · B.Ed. · 9+ Years Teaching · Former CBSE Board Evaluator
            </p>

            <p className="mt-5 text-base text-slate-600 leading-relaxed max-w-2xl">
              I started Achieve Academy after seeing too many bright students lose confidence in
              crowded 60-seat coaching halls. When a child sits in the back row afraid to raise
              their hand, marks fall — not because they lack ability, but because nobody checked
              where the concept broke down.
            </p>
            <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
              Every student here gets direct notebook feedback, honest progress updates to their
              parents, and calm, structured exam preparation without unnecessary stress.
            </p>

            {/* 3 numbered teaching principles */}
            <div className="mt-8 pt-8 border-t border-slate-200 space-y-6">
              {TEACHING_PRINCIPLES.map((principle) => (
                <div key={principle.index} className="grid grid-cols-[2.25rem_1fr] gap-3">
                  <span className="font-display text-lg font-semibold text-slate-400 tabular-nums">
                    {principle.index}.
                  </span>
                  <div>
                    <h3 className="font-sans text-base font-semibold text-slate-900">
                      {principle.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {principle.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Supporting faculty + classroom glimpses */}
        <div className="mt-14 pt-12 border-t border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {SUPPORT_FACULTY.map((member) => (
              <div
                key={member.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col card-lift hover:bg-white hover:border-slate-300 hover:shadow-sm"
              >
                <div className="w-11 h-11 rounded-lg bg-slate-900 text-amber-300 font-display font-semibold text-sm flex items-center justify-center">
                  {member.initials}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-slate-900">
                  {member.name}
                </h3>
                <p className="text-sm font-medium text-blue-700">{member.role}</p>
                <p className="mt-1 text-xs text-slate-500">
                  {member.qualifications} · {member.experience}
                </p>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">{member.note}</p>
                <p className="mt-auto pt-4 text-xs font-medium text-slate-700">{member.subjects}</p>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <figure className="flex flex-col">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 card-lift hover:shadow-sm">
                <SafeImage
                  src={ACADEMY_INFO.studyGroupImage}
                  alt="Students practising geometry and algebra problems together at Achieve Academy"
                  fallbackLabel="Small-Batch Practice Session"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-500">
                Daily guided practice in notebooks during Class 9 &amp; 10 batches.
              </figcaption>
            </figure>

            <figure className="flex flex-col">
              <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 border border-slate-200 card-lift hover:shadow-sm">
                <SafeImage
                  src={ACADEMY_INFO.campusImage}
                  alt="Calm sunlit study desk and classroom inside Achieve Academy"
                  fallbackLabel="Study Room & Reference Library"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-2.5 text-xs text-slate-500">
                Reference library desk &amp; quiet classroom at Vibhuti Khand.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
