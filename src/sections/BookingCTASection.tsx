import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Download, Calendar, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { openWhatsApp, getBookingMessage } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function BookingCTASection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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
      // Background image
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.08, opacity: 0 },
        { scale: 1, opacity: 0.22, ease: 'none' },
        0
      );

      // CTA panel from bottom
      scrollTl.fromTo(
        panelRef.current,
        { y: '40vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.06
      );

      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.12
      );

      // CTA button
      scrollTl.fromTo(
        ctaRef.current,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.18
      );

      // SETTLE (30%-70%): Hold

      // EXIT (70%-100%)
      scrollTl.fromTo(
        panelRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { opacity: 0.22 },
        { opacity: 0, ease: 'none' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned z-[100]"
      id="book"
    >
      {/* Dark Navy Background */}
      <div className="absolute inset-0 bg-navy" />

      {/* Background Image (subtle) */}
      <img
        ref={bgRef}
        src="/images/night_beach.jpg"
        alt="Night Beach"
        className="absolute inset-0 w-full h-full object-cover will-change-transform"
      />

      {/* Centered Glass CTA Panel */}
      <div
        ref={panelRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[86vw] lg:w-[min(920px,86vw)] glass-panel-dark rounded-[28px] p-8 lg:p-12 will-change-transform z-20"
      >
        <div className="text-center">
          {/* Icon */}
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-8 h-8 text-white" />
          </div>

          {/* Headline */}
          <h2
            ref={headlineRef}
            className="font-display font-black text-3xl lg:text-5xl text-white tracking-tight mb-4 will-change-transform"
          >
            READY TO SLOW DOWN?
          </h2>

          {/* Subheadline */}
          <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
            Book direct for the best rate and a welcome drink on arrival.
          </p>

          {/* CTA Buttons */}
          <div
            ref={ctaRef}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 will-change-transform"
          >
            <button
              onClick={() => openWhatsApp(getBookingMessage())}
              className="px-8 py-4 rounded-full bg-[#25D366] text-white font-medium flex items-center gap-2 hover:bg-[#128C7E] transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              Book via WhatsApp
            </button>
            <a
              href="#factsheet"
              className="px-6 py-4 rounded-full bg-white/10 text-white font-medium flex items-center gap-2 hover:bg-white/20 transition-colors"
            >
              <Download className="w-4 h-4" />
              Download fact sheet
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 z-20">
        <div className="px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 text-white/50 text-sm">
            <p>© 2026 Azure Haven Resort. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/about" className="hover:text-white transition-colors">
                About Us
              </Link>
              <Link to="/contact" className="hover:text-white transition-colors">
                Contact Us
              </Link>
              <a href="#privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
