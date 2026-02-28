import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, Heart, Award, Users, Leaf } from 'lucide-react';
import { openWhatsApp, getBookingMessage } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animation
      gsap.fromTo(
        heroRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
        }
      );

      // Content reveal
      const revealItems = contentRef.current?.querySelectorAll('.reveal-item');
      if (revealItems && revealItems.length > 0) {
        gsap.fromTo(
          revealItems,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: contentRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }

      // Values cards
      const valueCards = valuesRef.current?.querySelectorAll('.value-card');
      if (valueCards && valueCards.length > 0) {
        gsap.fromTo(
          valueCards,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: valuesRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const values = [
    {
      icon: Heart,
      title: 'Hospitality First',
      description: 'Every guest is family. We go above and beyond to create memorable experiences.',
    },
    {
      icon: Leaf,
      title: 'Sustainable Luxury',
      description: 'Eco-friendly practices meet world-class comfort. We protect the paradise we share.',
    },
    {
      icon: Award,
      title: 'Excellence in Service',
      description: 'Award-winning service standards with attention to every detail.',
    },
    {
      icon: Users,
      title: 'Community Connected',
      description: 'Supporting local artisans, farmers, and businesses in everything we do.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F8]">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel py-4">
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          <a
            href="/"
            className="font-display font-bold text-xl tracking-tight text-navy"
          >
            Azure Haven
          </a>
          <div className="flex items-center gap-6">
            <a
              href="/"
              className="flex items-center gap-2 text-navy/80 hover:text-navy transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div
        ref={heroRef}
        className="relative pt-32 pb-20 px-6 lg:px-12"
      >
        <div className="max-w-6xl mx-auto">
          <div className="glass-panel rounded-[28px] p-8 lg:p-16 overflow-hidden relative">
            {/* Background Image */}
            <div
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'url(/images/hero_beach.jpg)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#F4F6F8] via-[#F4F6F8]/90 to-transparent" />

            <div className="relative z-10">
              <span className="font-mono text-xs tracking-widest text-teal uppercase mb-4 block">
                About Us
              </span>
              <h1 className="font-display font-black text-4xl lg:text-6xl text-navy tracking-tight mb-6">
                OUR STORY
              </h1>
              <p className="text-lg text-secondary max-w-2xl leading-relaxed">
                Azure Haven Resort was born from a dream—to create a sanctuary where 
                the rhythm of the ocean meets the art of hospitality. Nestled along 
                the pristine coastline of Azure Bay, our resort has been welcoming 
                guests since 2018.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div ref={contentRef} className="py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="reveal-item">
            <img
              src="/images/pool_ocean.jpg"
              alt="Azure Haven Resort"
              className="rounded-[28px] shadow-2xl w-full h-[400px] object-cover"
              loading="lazy"
            />
          </div>
          <div className="space-y-6">
            <div className="reveal-item">
              <h2 className="font-display font-bold text-3xl text-navy mb-4">
                A Paradise Like No Other
              </h2>
              <p className="text-secondary leading-relaxed">
                What started as a small beachfront property has grown into an 
                award-winning luxury resort, while maintaining the intimate, 
                personalized service that defines the Azure Haven experience.
              </p>
            </div>
            <div className="reveal-item">
              <p className="text-secondary leading-relaxed">
                Our 45 suites and villas are designed to blend seamlessly with 
                the natural surroundings, offering breathtaking ocean views, 
                private terraces, and amenities that ensure every moment of 
                your stay is pure bliss.
              </p>
            </div>
            <div className="reveal-item">
              <div className="flex flex-wrap gap-6 pt-4">
                <div className="text-center">
                  <p className="font-display font-black text-4xl text-teal">45</p>
                  <p className="text-sm text-secondary">Luxury Suites</p>
                </div>
                <div className="text-center">
                  <p className="font-display font-black text-4xl text-teal">8+</p>
                  <p className="text-sm text-secondary">Years of Excellence</p>
                </div>
                <div className="text-center">
                  <p className="font-display font-black text-4xl text-teal">50K+</p>
                  <p className="text-sm text-secondary">Happy Guests</p>
                </div>
                <div className="text-center">
                  <p className="font-display font-black text-4xl text-teal">4.9</p>
                  <p className="text-sm text-secondary">Guest Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div ref={valuesRef} className="py-16 px-6 lg:px-12 bg-white/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="font-mono text-xs tracking-widest text-teal uppercase mb-4 block">
              Our Values
            </span>
            <h2 className="font-display font-bold text-3xl lg:text-4xl text-navy">
              WHAT WE STAND FOR
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="value-card glass-panel rounded-2xl p-6 text-center hover:scale-[1.02] transition-transform"
              >
                <div className="w-14 h-14 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-teal" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-secondary leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20 px-6 lg:px-12">
        <div className="max-w-4xl mx-auto glass-panel rounded-[28px] p-8 lg:p-12 text-center">
          <h2 className="font-display font-bold text-3xl text-navy mb-4">
            Experience Azure Haven
          </h2>
          <p className="text-secondary mb-8 max-w-lg mx-auto">
            Ready to create unforgettable memories? Book your stay directly via 
            WhatsApp for the best rates and exclusive perks.
          </p>
          <button
            onClick={() => openWhatsApp(getBookingMessage())}
            className="btn-primary inline-flex items-center gap-2"
          >
            Book via WhatsApp
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 lg:px-12 border-t border-navy/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-secondary">
            © 2026 Azure Haven Resort. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="/about" className="text-sm text-secondary hover:text-navy transition-colors">
              About Us
            </a>
            <a href="/contact" className="text-sm text-secondary hover:text-navy transition-colors">
              Contact Us
            </a>
            <a href="/" className="text-sm text-secondary hover:text-navy transition-colors">
              Home
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
