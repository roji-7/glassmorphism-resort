import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function GuestStoriesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Panel reveal
      gsap.fromTo(
        panelRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Headline reveal
      gsap.fromTo(
        headlineRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards stagger reveal
      cardsRef.current.forEach((card, i) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: i * 0.1,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: section,
                start: 'top 70%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const reviews = [
    {
      quote: 'The most peaceful sleep I\'ve had in years.',
      author: 'Sarah M.',
      location: 'New York, USA',
      rating: 5,
    },
    {
      quote: 'We came for a weekend and stayed a week.',
      author: 'James & Emma',
      location: 'London, UK',
      rating: 5,
    },
    {
      quote: 'Everything feels effortless—from check-in to checkout.',
      author: 'Michael T.',
      location: 'Toronto, Canada',
      rating: 5,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="section-flowing z-[80] py-20 lg:py-32"
      id="stories"
      style={{
        background:
          'linear-gradient(180deg, #F4F6F8 0%, rgba(244,246,248,0.95) 100%)',
      }}
    >
      {/* Background Image (subtle) */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'url(/images/hero_beach.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 px-6 lg:px-12">
        {/* Glass Panel */}
        <div
          ref={panelRef}
          className="max-w-4xl mx-auto glass-panel rounded-[28px] p-8 lg:p-12 will-change-transform"
        >
          {/* Headline */}
          <h2
            ref={headlineRef}
            className="font-display font-black text-3xl lg:text-5xl text-navy tracking-tight text-center mb-10 will-change-transform"
          >
            GUEST STORIES
          </h2>

          {/* Review Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {reviews.map((review, i) => (
              <div
                key={i}
                ref={(el) => { cardsRef.current[i] = el; }}
                className="glass-panel rounded-2xl p-6 will-change-transform hover:scale-[1.02] transition-transform duration-300"
              >
                <Quote className="w-8 h-8 text-teal/30 mb-4" />
                <p className="text-navy font-medium text-lg mb-4 leading-relaxed">
                  "{review.quote}"
                </p>
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-teal text-teal"
                    />
                  ))}
                </div>
                <div className="text-sm">
                  <p className="font-medium text-navy">{review.author}</p>
                  <p className="text-secondary">{review.location}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-10">
            <a
              href="#reviews"
              className="btn-glass inline-flex items-center gap-2"
            >
              Read more reviews
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
