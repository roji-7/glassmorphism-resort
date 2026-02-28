import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Components
import Navigation from '../components/Navigation';

// Sections
import HeroSection from '../sections/HeroSection';
import StaySection from '../sections/StaySection';
import BreatheSection from '../sections/BreatheSection';
import BelongSection from '../sections/BelongSection';
import DineSection from '../sections/DineSection';
import PlaySection from '../sections/PlaySection';
import CelebrateSection from '../sections/CelebrateSection';
import GuestStoriesSection from '../sections/GuestStoriesSection';
import FindUsSection from '../sections/FindUsSection';
import BookingCTASection from '../sections/BookingCTASection';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const mainRef = useRef<HTMLElement>(null);
  const snapTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter((st) => st.vars.pin)
        .sort((a, b) => a.start - b.start);

      const maxScroll = ScrollTrigger.maxScroll(window);

      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map((st) => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center:
          (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Create global snap
      snapTriggerRef.current = ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (with buffer)
            const inPinned = pinnedRanges.some(
              (r) => value >= r.start - 0.02 && value <= r.end + 0.02
            );

            // If not in a pinned section, allow free scroll
            if (!inPinned) return value;

            // Find nearest pinned center
            const target = pinnedRanges.reduce(
              (closest, r) =>
                Math.abs(r.center - value) < Math.abs(closest - value)
                  ? r.center
                  : closest,
              pinnedRanges[0]?.center ?? 0
            );

            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        },
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      if (snapTriggerRef.current) {
        snapTriggerRef.current.kill();
      }
    };
  }, []);

  // Cleanup all ScrollTriggers on unmount
  useEffect(() => {
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <>
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main ref={mainRef} className="relative">
        {/* Section 1: Hero - z-10 */}
        <HeroSection />

        {/* Section 2: Stay - z-20 */}
        <StaySection />

        {/* Section 3: Breathe - z-30 */}
        <BreatheSection />

        {/* Section 4: Belong - z-40 */}
        <BelongSection />

        {/* Section 5: Dine - z-50 */}
        <DineSection />

        {/* Section 6: Play - z-60 */}
        <PlaySection />

        {/* Section 7: Celebrate - z-70 */}
        <CelebrateSection />

        {/* Section 8: Guest Stories - z-80 (flowing) */}
        <GuestStoriesSection />

        {/* Section 9: Find Us - z-90 (flowing) */}
        <FindUsSection />

        {/* Section 10: Booking CTA - z-100 */}
        <BookingCTASection />
      </main>
    </>
  );
}
