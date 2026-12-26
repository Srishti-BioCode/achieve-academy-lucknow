import { useState, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CoursesSection } from './components/CoursesSection';
import { FacultySection } from './components/FacultySection';
import { ResultsSection } from './components/ResultsSection';
import { DemoBookingSection } from './components/DemoBookingSection';
import { Footer } from './components/Footer';
import { MobileActionBar } from './components/MobileActionBar';
import type { BatchSlot, CourseItem } from './data/academyData';

export default function App() {
  const [preselectedCourseId, setPreselectedCourseId] = useState<string | null>(null);
  const [preselectedBatchId, setPreselectedBatchId] = useState<string | null>(null);

  const scrollToDemo = useCallback(() => {
    const el = document.getElementById('demo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectBatchForDemo = useCallback(
    (course: CourseItem, batch: BatchSlot) => {
      setPreselectedCourseId(course.id);
      setPreselectedBatchId(batch.id);
      scrollToDemo();
    },
    [scrollToDemo],
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar onBookDemoClick={scrollToDemo} />
      <main className="flex-1">
        <Hero onBookDemoClick={scrollToDemo} />
        <CoursesSection onSelectBatchForDemo={handleSelectBatchForDemo} />
        <FacultySection />
        <ResultsSection />
        <DemoBookingSection
          preselectedCourseId={preselectedCourseId}
          preselectedBatchId={preselectedBatchId}
        />
      </main>
      <Footer />
      <MobileActionBar onBookDemoClick={scrollToDemo} />
    </div>
  );
}
