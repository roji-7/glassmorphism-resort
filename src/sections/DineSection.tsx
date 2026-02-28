import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, UtensilsCrossed } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function DineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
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
      // Vertical card from left
      scrollTl.fromTo(
        cardRef.current,
        { x: '-70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Caption pill from right
      scrollTl.fromTo(
        captionPillRef.current,
        { x: '12vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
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
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '-45vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        captionPillRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-50"
      id="dine"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/images/palms_beach.jpg"
        alt="Palm Beach"
        className="bg-image will-change-transform"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F4F6F8]/70 via-transparent to-transparent" />

      {/* Vertical Info Card (Left) */}
      <div
        ref={cardRef}
        className="absolute left-[7vw] top-[10vh] w-[86vw] lg:w-[34vw] lg:max-w-[420px] lg:h-[76vh] glass-panel rounded-[28px] p-6 lg:p-8 will-change-transform z-20 flex flex-col"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
            <UtensilsCrossed className="w-5 h-5 text-teal" />
          </div>
          <span className="font-mono text-xs tracking-widest text-secondary uppercase">
            Dining
          </span>
        </div>

        <h2 className="font-display font-black text-4xl lg:text-6xl text-navy tracking-tight mb-4">
          DINE
        </h2>

        <p className="text-secondary leading-relaxed mb-6 flex-grow">
          Fresh catch, island fruits, and recipes passed down through
          generations. Eat barefoot at the beach bar or dress up for a long
          dinner under the palms.
        </p>

        <div className="space-y-3 mb-6">
          {[
            { name: 'The Shoreline', desc: 'Beachfront dining' },
            { name: 'Palm Bar', desc: 'Cocktails & tapas' },
            { name: 'Sunrise Cafe', desc: 'Breakfast & coffee' },
          ].map((venue) => (
            <div
              key={venue.name}
              className="flex items-center justify-between py-2 border-b border-navy/10"
            >
              <span className="font-medium text-navy">{venue.name}</span>
              <span className="text-sm text-secondary">{venue.desc}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => openWhatsApp('Hello! I would like to make a dining reservation.')}
          className="btn-primary inline-flex items-center justify-center gap-2 text-sm"
        >
          Reserve a table
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Caption Pill (Right) */}
      <div
        ref={captionPillRef}
        className="absolute right-[7vw] bottom-[7vh] will-change-transform z-20"
      >
        <div className="glass-pill px-4 py-2">
          <span className="font-mono text-xs tracking-wider text-navy/80">
            Breakfast • Lunch • Dinner • Sunset cocktails
          </span>
        </div>
      </div>
    </section>
  );
}
