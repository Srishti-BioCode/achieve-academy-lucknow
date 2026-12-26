import { useEffect, useState } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { ACADEMY_INFO } from '../data/academyData';

interface MobileActionBarProps {
  onBookDemoClick: () => void;
}

/**
 * Compact mobile-only bottom action strip (44px high).
 * Combined with the 56px mobile header (100px total), this stays safely under
 * the 15% mobile sticky viewport cap while giving parents 1-tap Call & Demo access.
 */
export function MobileActionBar({ onBookDemoClick }: MobileActionBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 h-11 bg-white border-t border-slate-200 flex items-stretch"
      role="region"
      aria-label="Quick contact actions"
    >
      <a
        href={`tel:${ACADEMY_INFO.phoneTel}`}
        className="flex-1 inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 active:bg-slate-100 border-r border-slate-200"
      >
        <Phone className="w-3.5 h-3.5" />
        Call Now
      </a>
      <button
        type="button"
        onClick={onBookDemoClick}
        className="flex-[1.6] inline-flex items-center justify-center gap-2 text-xs font-semibold text-white bg-green-700 hover:bg-green-800 active:bg-green-900 cursor-pointer"
      >
        <MessageCircle className="w-3.5 h-3.5" />
        Book Free Demo
      </button>
    </div>
  );
}
