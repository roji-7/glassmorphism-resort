import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Sparkles } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function BreatheSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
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
      // Left panel from left
      scrollTl.fromTo(
        leftPanelRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Right panel from right
      scrollTl.fromTo(
        rightPanelRef.current,
        { x: '60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Caption pill
      scrollTl.fromTo(
        captionPillRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.16
      );

      // Background
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.05 },
        { scale: 1, ease: 'none' },
        0
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(
        leftPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '-35vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightPanelRef.current,
        { x: 0, opacity: 1 },
        { x: '35vw', opacity: 0, ease: 'power2.in' },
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
      className="section-pinned z-30"
      id="breathe"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/images/aerial_shoreline.jpg"
        alt="Aerial Shoreline"
        className="bg-image will-change-transform"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F6F8]/50 via-transparent to-[#F4F6F8]/50" />

      {/* Left Headline Panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-[7vw] top-[16vh] lg:top-[22vh] w-[86vw] lg:w-[38vw] lg:max-w-[520px] glass-panel rounded-[28px] p-6 lg:p-10 will-change-transform z-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-teal" />
          </div>
          <span className="font-mono text-xs tracking-widest text-secondary uppercase">
            Wellness
          </span>
        </div>

        <h2 className="font-display font-black text-4xl lg:text-6xl text-navy tracking-tight">
          BREATHE
        </h2>
      </div>

      {/* Right Info Panel */}
      <div
        ref={rightPanelRef}
        className="absolute left-[7vw] lg:left-[55vw] top-auto lg:top-[22vh] bottom-[12vh] lg:bottom-auto w-[86vw] lg:w-[38vw] lg:max-w-[520px] glass-panel rounded-[28px] p-6 lg:p-10 will-change-transform z-20"
      >
        <p className="text-secondary leading-relaxed mb-6">
          Slow down with sunrise yoga, deep-tissue massage, and guided
          breathwork. Our spa is open from dawn until dusk—because rest is part
          of the journey.
        </p>

        <div className="flex flex-wrap gap-3 mb-6">
          {['Yoga', 'Massage', 'Meditation', 'Salt Room'].map((item) => (
            <span
              key={item}
              className="glass-pill px-3 py-1 text-xs font-medium text-navy/70"
            >
              {item}
            </span>
          ))}
        </div>

        <button
          onClick={() => openWhatsApp('Hello! I would like to inquire about spa services and treatments.')}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          Book spa treatment
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Caption Pill */}
      <div
        ref={captionPillRef}
        className="absolute left-[7vw] bottom-[6vh] will-change-transform z-20"
      >
        <div className="glass-pill px-4 py-2">
          <span className="font-mono text-xs tracking-wider text-navy/80">
            Daily yoga • Massage • Salt room
          </span>
        </div>
      </div>
    </section>
  );
}
