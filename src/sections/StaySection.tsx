import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Bed } from 'lucide-react';
import { openWhatsApp, getBookingMessage } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function StaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const infoCardRef = useRef<HTMLDivElement>(null);
  const previewCardRef = useRef<HTMLDivElement>(null);
  const captionPillRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      // ENTRANCE (0%-30%)
      // Info card from left
      scrollTl.fromTo(
        infoCardRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Preview card from right
      scrollTl.fromTo(
        previewCardRef.current,
        { x: '60vw', opacity: 0, scale: 0.96 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.06
      );

      // Caption pill from bottom
      scrollTl.fromTo(
        captionPillRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // Background subtle zoom
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1, ease: 'none' },
        0
      );

      // SETTLE (30%-70%): Hold positions

      // EXIT (70%-100%)
      scrollTl.fromTo(
        infoCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        previewCardRef.current,
        { x: 0, opacity: 1 },
        { x: '40vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        captionPillRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-20"
      id="stay"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/images/pool_ocean.jpg"
        alt="Infinity Pool"
        className="bg-image will-change-transform"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F4F6F8]/60 via-transparent to-[#F4F6F8]/40" />

      {/* Info Card (Top Left) */}
      <div
        ref={infoCardRef}
        className="absolute left-[7vw] top-[10vh] w-[86vw] lg:w-[34vw] lg:max-w-[480px] glass-panel rounded-[28px] p-6 lg:p-8 will-change-transform z-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
            <Bed className="w-5 h-5 text-teal" />
          </div>
          <span className="font-mono text-xs tracking-widest text-secondary uppercase">
            Accommodations
          </span>
        </div>

        <h2 className="font-display font-black text-4xl lg:text-5xl text-navy tracking-tight mb-4">
          STAY
        </h2>

        <p className="text-secondary leading-relaxed mb-6">
          Wake up to the sound of waves. Our suites blend indoor comfort with
          open-air calm—private terraces, rainfall showers, and linens you'll
          want to live in.
        </p>

        <button
          onClick={() => openWhatsApp(getBookingMessage('Ocean View Suite'))}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          Book this room
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Preview Card (Center Right) */}
      <div
        ref={previewCardRef}
        className="absolute left-[7vw] lg:left-[44vw] top-auto lg:top-[18vh] bottom-[14vh] lg:bottom-auto w-[86vw] lg:w-[49vw] lg:max-w-[720px] glass-panel rounded-[28px] overflow-hidden will-change-transform z-20"
      >
        <div className="relative h-48 lg:h-72">
          <img
            src="/images/hero_beach.jpg"
            alt="Ocean View Suite"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4">
            <div className="glass-pill inline-block px-3 py-1 mb-2">
              <span className="font-mono text-xs tracking-wider text-white/90">
                MOST POPULAR
              </span>
            </div>
            <h3 className="font-display font-bold text-xl text-white">
              Ocean View Suite
            </h3>
          </div>
        </div>
        <div className="p-4 lg:p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-sm text-secondary">
              <span>65 m²</span>
              <span className="w-1 h-1 rounded-full bg-secondary" />
              <span>2 Guests</span>
              <span className="w-1 h-1 rounded-full bg-secondary" />
              <span>Ocean View</span>
            </div>
          </div>
        </div>
      </div>

      {/* Caption Pill */}
      <div
        ref={captionPillRef}
        className="absolute left-[7vw] bottom-[6vh] will-change-transform z-20"
      >
        <div className="glass-pill px-4 py-2">
          <span className="font-mono text-xs tracking-wider text-navy/80">
            Ocean-view suites from $289/night
          </span>
        </div>
      </div>
    </section>
  );
}
