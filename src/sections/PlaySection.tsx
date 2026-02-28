import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Waves } from 'lucide-react';
import { openWhatsApp } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function PlaySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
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
      // Right panel from right
      scrollTl.fromTo(
        panelRef.current,
        { x: '70vw', opacity: 0 },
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
        panelRef.current,
        { x: 0, opacity: 1 },
        { x: '45vw', opacity: 0, ease: 'power2.in' },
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

  const activities = [
    { name: 'Paddleboarding', icon: '🏄' },
    { name: 'Kayaking', icon: '🛶' },
    { name: 'Snorkeling', icon: '🤿' },
    { name: 'Sailing', icon: '⛵' },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-[60]"
      id="play"
    >
      {/* Background Image */}
      <img
        ref={bgRef}
        src="/images/boats_shoreline.jpg"
        alt="Boats on Shoreline"
        className="bg-image will-change-transform"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-l from-[#F4F6F8]/70 via-transparent to-transparent" />

      {/* Right Info Panel */}
      <div
        ref={panelRef}
        className="absolute right-[7vw] top-[14vh] lg:top-[16vh] w-[86vw] lg:w-[35vw] lg:max-w-[480px] glass-panel rounded-[28px] p-6 lg:p-8 will-change-transform z-20"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
            <Waves className="w-5 h-5 text-teal" />
          </div>
          <span className="font-mono text-xs tracking-widest text-secondary uppercase">
            Activities
          </span>
        </div>

        <h2 className="font-display font-black text-4xl lg:text-6xl text-navy tracking-tight mb-4">
          PLAY
        </h2>

        <p className="text-secondary leading-relaxed mb-6">
          The water is your playground. Grab a paddle at sunrise, sail the
          channel at noon, or drift above a reef until the afternoon light turns
          gold.
        </p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {activities.map((activity) => (
            <div
              key={activity.name}
              className="glass-pill px-3 py-2 flex items-center gap-2"
            >
              <span className="text-lg">{activity.icon}</span>
              <span className="text-sm font-medium text-navy">
                {activity.name}
              </span>
            </div>
          ))}
        </div>

        <button
          onClick={() => openWhatsApp('Hello! I would like to book water sports activities.')}
          className="btn-primary inline-flex items-center gap-2 text-sm"
        >
          Book activities
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Caption Pill */}
      <div
        ref={captionPillRef}
        className="absolute left-[7vw] bottom-[7vh] will-change-transform z-20"
      >
        <div className="glass-pill px-4 py-2">
          <span className="font-mono text-xs tracking-wider text-navy/80">
            Paddleboards • Kayaks • Snorkeling • Sailing
          </span>
        </div>
      </div>
    </section>
  );
}
