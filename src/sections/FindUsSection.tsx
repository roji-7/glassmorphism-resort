import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Clock, Mail, Phone, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function FindUsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Left panel from left
      gsap.fromTo(
        leftPanelRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Right panel from right
      gsap.fromTo(
        rightPanelRef.current,
        { x: '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-flowing z-[90] py-20 lg:py-32"
      id="findus"
      style={{ background: '#F4F6F8' }}
    >
      <div className="relative z-10 px-6 lg:px-12">
        {/* Headline */}
        <h2 className="font-display font-black text-3xl lg:text-5xl text-navy tracking-tight text-center mb-12">
          FIND US
        </h2>

        {/* Two Panels */}
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 gap-6">
          {/* Left Panel - Location */}
          <div
            ref={leftPanelRef}
            className="glass-panel rounded-[28px] p-6 lg:p-8 will-change-transform"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-teal" />
              </div>
              <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                Location
              </span>
            </div>

            {/* Map Placeholder */}
            <div className="relative h-48 lg:h-56 rounded-2xl overflow-hidden mb-6 bg-gradient-to-br from-teal/10 to-teal/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-teal mx-auto mb-2" />
                  <p className="font-display font-bold text-navy">
                    Azure Haven Resort
                  </p>
                  <p className="text-sm text-secondary">
                    12 Coastline Drive, Azure Bay
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-medium text-navy">Azure Haven Resort</p>
                  <p className="text-sm text-secondary">
                    12 Coastline Drive, Azure Bay, MX 00000
                  </p>
                </div>
              </div>
            </div>

            <a
              href="#directions"
              className="btn-primary inline-flex items-center gap-2 text-sm mt-6"
            >
              Get directions
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Right Panel - Hours & Contact */}
          <div
            ref={rightPanelRef}
            className="glass-panel rounded-[28px] p-6 lg:p-8 will-change-transform"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-full bg-teal/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-teal" />
              </div>
              <span className="font-mono text-xs tracking-widest text-secondary uppercase">
                Hours & Contact
              </span>
            </div>

            <div className="space-y-6">
              {/* Hours */}
              <div>
                <h3 className="font-medium text-navy mb-3">Opening Hours</h3>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Reception</span>
                    <span className="text-navy">7am – 10pm daily</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Spa</span>
                    <span className="text-navy">8am – 8pm daily</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-secondary">Dining</span>
                    <span className="text-navy">7am – 11pm daily</span>
                  </div>
                </div>
              </div>

              <div className="hairline" />

              {/* Contact */}
              <div>
                <h3 className="font-medium text-navy mb-3">Contact</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-teal flex-shrink-0" />
                    <a
                      href="mailto:hello@azurehavenresort.com"
                      className="text-sm text-secondary hover:text-teal transition-colors"
                    >
                      hello@azurehavenresort.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-teal flex-shrink-0" />
                    <a
                      href="tel:+52000000000"
                      className="text-sm text-secondary hover:text-teal transition-colors"
                    >
                      +52 (000) 000-0000
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
