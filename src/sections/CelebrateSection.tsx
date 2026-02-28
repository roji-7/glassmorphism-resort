import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Heart } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function CelebrateSection() {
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
      // Left card from left
      scrollTl.fromTo(
        cardRef.current,
        { x: '-70vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      // Caption pill from bottom
      scrollTl.fromTo(
        captionPillRef.current,
        { y: '10vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.14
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
      className="section-pinned z-[70]"
      id="celebrate"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/images/couple_beach.jpg"
        alt="Couple on Beach"
        className="bg-image will-change-transform"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#F4F6F8]/70 via-transparent to-transparent" />

      {/* Left Info Card */}
      <div
        ref={cardRef}
        className="absolute left-[7vw] top-[14vh] lg:top-[16vh] w-[86vw] lg:w-[36vw] lg:max-w-[500px] glass-panel rounded-[28px] p-6 lg:p-8 will-change-transform z-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
            <Heart className="w-5 h-5 text-teal" />
          </div>
          <span className="font-mono text-xs tracking-widest text-secondary uppercase">
            Weddings & Events
          </span>
        </div>

        <h2 className="font-display font-black text-4xl lg:text-5xl text-navy tracking-tight mb-4">
          CELEBRATE
        </h2>

        <p className="text-secondary leading-relaxed mb-6">
          Say yes with sand between your toes. From elopements for two to
          receptions for a hundred, we handle the details so you can savor every
          moment.
        </p>

        <div className="space-y-3 mb-6">
          {[
            'Beachfront ceremonies',
            'Reception planning',
            'Group buyouts',
            'Honeymoon packages',
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-teal" />
              <span className="text-sm text-navy">{item}</span>
            </div>
          ))}
        </div>

        <button
          onClick={() => openWhatsApp('Hello! I am interested in hosting a wedding/event at Azure Haven Resort.')}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          Plan your event
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Caption Pill */}
      <div
        ref={captionPillRef}
        className="absolute right-[7vw] bottom-[7vh] will-change-transform z-20"
      >
        <div className="glass-pill px-4 py-2">
          <span className="font-mono text-xs tracking-wider text-navy/80">
            Intimate ceremonies • Receptions • Group buyouts
          </span>
        </div>
      </div>
    </section>
  );
}
