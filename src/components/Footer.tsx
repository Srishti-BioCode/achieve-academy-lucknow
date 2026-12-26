import { ACADEMY_INFO } from '../data/academyData';

export function Footer() {
  const quickWhatsApp = `https://wa.me/${ACADEMY_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${ACADEMY_INFO.name}! I would like to know more about admissions and batch timings.`,
  )}`;

  return (
    <footer className="bg-[#0B1220] text-slate-300 pb-16 md:pb-0">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-slate-800">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-xl font-semibold text-white tracking-tight"
            >
              {ACADEMY_INFO.name}
            </a>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed max-w-sm">
              Focused small-batch tuition for Classes 6–12 (CBSE, ICSE &amp; ISC) and JEE/NEET
              Foundation in {ACADEMY_INFO.area}, {ACADEMY_INFO.city}.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-sans text-sm font-semibold text-white">Explore</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a href="#courses" className="text-slate-400 hover:text-white transition-colors">
                  Courses &amp; Fees
                </a>
              </li>
              <li>
                <a href="#faculty" className="text-slate-400 hover:text-white transition-colors">
                  Faculty &amp; Approach
                </a>
              </li>
              <li>
                <a href="#results" className="text-slate-400 hover:text-white transition-colors">
                  Student Results
                </a>
              </li>
              <li>
                <a href="#demo" className="text-slate-400 hover:text-white transition-colors">
                  Book Free Demo
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-sm font-semibold text-white">Visit &amp; Contact</h3>
            <div className="mt-3 space-y-2 text-sm text-slate-400">
              <p>
                {ACADEMY_INFO.addressLine1}, {ACADEMY_INFO.addressLine2}
              </p>
              <p>{ACADEMY_INFO.officeHours}</p>
              <p>{ACADEMY_INFO.sundayNote}</p>
              <div className="pt-2 flex flex-wrap gap-x-5 gap-y-2">
                <a
                  href={`tel:${ACADEMY_INFO.phoneTel}`}
                  className="text-white hover:underline underline-offset-4 tabular-nums"
                >
                  {ACADEMY_INFO.phoneDisplay}
                </a>
                <a
                  href={quickWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-green-400 hover:text-green-300 hover:underline underline-offset-4"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
          <p>© 2026 {ACADEMY_INFO.name}. All rights reserved.</p>
          <p>{ACADEMY_INFO.email}</p>
        </div>
      </div>
    </footer>
  );
}
