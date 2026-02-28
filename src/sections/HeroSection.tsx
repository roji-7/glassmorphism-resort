import { useEffect, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { openWhatsApp, getBookingMessage } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRefs = useRef<(HTMLDivElement | null)[]>([]);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const datePillRef = useRef<HTMLDivElement>(null);
  const microNavRef = useRef<HTMLDivElement>(null);

  // Entrance Animation (on page load)
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Background image entrance
      tl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
        0
      );

      // Glass panel entrance
      tl.fromTo(
        panelRef.current,
        { x: '-12vw', opacity: 0 },
        { x: 0, opacity: 1, duration: 0.9 },
        0.15
      );

      // Headline lines stagger
      headlineRefs.current.forEach((ref, i) => {
        if (ref) {
          tl.fromTo(
            ref,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.7 },
            0.25 + i * 0.08
          );
        }
      });

      // Subheadline
      tl.fromTo(
        subheadRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.5
      );

      // CTA row
      tl.fromTo(
        ctaRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.6
      );

      // Date pill
      tl.fromTo(
        datePillRef.current,
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.55
      );

      // Micro nav
      tl.fromTo(
        microNavRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6 },
        0.7
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set(panelRef.current, { x: 0, opacity: 1 });
            gsap.set(bgRef.current, { scale: 1, y: 0 });
            gsap.set(datePillRef.current, { y: 0, opacity: 1 });
            gsap.set(microNavRef.current, { y: 0, opacity: 1 });
          },
        },
      });

      // ENTRANCE (0%-30%): Hold (entrance handled by load animation)
      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      // Headline panel exits left
      scrollTl.fromTo(
        panelRef.current,
        { x: 0, opacity: 1 },
        { x: '-55vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Background parallax
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1, y: 0 },
        { scale: 1.06, y: '-3vh', ease: 'none' },
        0.7
      );

      // Date pill exits up
      scrollTl.fromTo(
        datePillRef.current,
        { y: 0, opacity: 1 },
        { y: '-12vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      // Micro nav exits down
      scrollTl.fromTo(
        microNavRef.current,
        { y: 0, opacity: 1 },
        { y: '8vh', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const headlineLines = ['STAY', 'BREATHE', 'BELONG'];

  const microNavLinks = ['Overview', 'Rooms', 'Dining', 'Spa', 'Experiences'];

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-10"
      id="hero"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/images/hero_beach.jpg"
        alt="Azure Haven Beach"
        className="bg-image will-change-transform"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 gradient-hero" />

      {/* Date Pill */}
      <div
        ref={datePillRef}
        className="absolute top-24 right-8 lg:right-16 z-20 will-change-transform"
      >
        <div className="glass-pill px-4 py-2">
          <span className="font-mono text-xs tracking-widest text-navy/80">
            2026 SEASON — NOW OPEN
          </span>
        </div>
      </div>

      {/* Glass Headline Panel */}
      <div
        ref={panelRef}
        className="absolute left-[7vw] top-[22vh] w-[86vw] lg:w-[62vw] lg:max-w-[920px] glass-panel rounded-[28px] p-8 lg:p-12 will-change-transform z-20"
      >
        {/* Headlines */}
        <div className="space-y-1 lg:space-y-2">
          {headlineLines.map((line, i) => (
            <div
              key={line}
              ref={(el) => { headlineRefs.current[i] = el; }}
              className="font-display font-black text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-navy tracking-tight leading-none will-change-transform"
            >
              {line}
            </div>
          ))}
        </div>

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="mt-6 lg:mt-8 text-base lg:text-lg text-secondary max-w-md leading-relaxed will-change-transform"
        >
          A beachfront sanctuary where time slows and the sea sets the rhythm.
        </p>

        {/* CTA Row */}
        <div
          ref={ctaRef}
          className="mt-6 lg:mt-8 flex flex-wrap items-center gap-4 will-change-transform"
        >
          <button
            onClick={() => openWhatsApp(getBookingMessage())}
            className="btn-primary flex items-center gap-2"
          >
            Book your stay
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#stay"
            className="text-navy font-medium hover:text-teal transition-colors flex items-center gap-1"
          >
            Explore rooms
            <ChevronDown className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Micro Navigation */}
      <div
        ref={microNavRef}
        className="absolute left-[7vw] bottom-[6vh] z-20 hidden lg:block will-change-transform"
      >
        <div className="flex items-center gap-6">
          {microNavLinks.map((link, i) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className={`text-sm font-medium transition-colors ${
                i === 0 ? 'text-navy' : 'text-navy/50 hover:text-navy'
              }`}
            >
              {link}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
