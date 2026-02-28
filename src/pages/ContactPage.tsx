import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  CheckCircle,
} from 'lucide-react';
import { openWhatsApp, getBookingMessage } from '../utils/whatsapp';

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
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

      gsap.fromTo(
        formRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      const infoItems = infoRef.current?.querySelectorAll('.info-item');
      if (infoItems && infoItems.length > 0) {
        gsap.fromTo(
          infoItems,
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: infoRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const contactInfo = [
    {
      icon: Phone,
      label: 'Phone',
      value: '+52 (000) 000-0000',
      href: 'tel:+52000000000',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@azurehavenresort.com',
      href: 'mailto:hello@azurehavenresort.com',
    },
    {
      icon: MapPin,
      label: 'Address',
      value: '12 Coastline Drive, Azure Bay, MX 00000',
      href: '#',
    },
    {
      icon: Clock,
      label: 'Reception Hours',
      value: '7:00 AM - 10:00 PM Daily',
      href: '#',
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
      <div ref={heroRef} className="relative pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <span className="font-mono text-xs tracking-widest text-teal uppercase mb-4 block">
            Get in Touch
          </span>
          <h1 className="font-display font-black text-4xl lg:text-6xl text-navy tracking-tight mb-6">
            CONTACT US
          </h1>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Have questions or ready to book? We're here to help. Reach out to us 
            via WhatsApp, email, or phone for a quick response.
          </p>
        </div>
      </div>

      {/* Contact Section */}
      <div className="py-8 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div ref={formRef} className="glass-panel rounded-[28px] p-6 lg:p-8">
            <h2 className="font-display font-bold text-2xl text-navy mb-6">
              Send us a Message
            </h2>

            {submitted ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-teal" />
                </div>
                <h3 className="font-display font-bold text-xl text-navy mb-2">
                  Message Sent!
                </h3>
                <p className="text-secondary">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-navy/10 focus:border-teal focus:outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl bg-white/50 border border-navy/10 focus:border-teal focus:outline-none transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-white/50 border border-navy/10 focus:border-teal focus:outline-none transition-colors"
                      placeholder="+1 234 567 890"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-navy mb-2">
                    Message
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-white/50 border border-navy/10 focus:border-teal focus:outline-none transition-colors resize-none"
                    placeholder="How can we help you?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full btn-primary flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            )}

            {/* WhatsApp Quick Contact */}
            <div className="mt-6 pt-6 border-t border-navy/10">
              <p className="text-center text-sm text-secondary mb-4">
                Prefer instant messaging?
              </p>
              <button
                onClick={() => openWhatsApp(getBookingMessage())}
                className="w-full py-3 px-4 rounded-xl bg-[#25D366] text-white font-medium flex items-center justify-center gap-2 hover:bg-[#128C7E] transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>
          </div>

          {/* Contact Info */}
          <div ref={infoRef} className="space-y-4">
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="info-item glass-panel rounded-2xl p-5 flex items-center gap-4 hover:scale-[1.01] transition-transform"
              >
                <div className="w-12 h-12 rounded-full bg-teal/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-teal" />
                </div>
                <div>
                  <p className="text-sm text-secondary">{item.label}</p>
                  <p className="font-medium text-navy">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Quick Booking Card */}
            <div className="info-item glass-panel rounded-2xl p-6 bg-gradient-to-br from-teal/5 to-teal/10">
              <h3 className="font-display font-bold text-lg text-navy mb-2">
                Quick Booking
              </h3>
              <p className="text-sm text-secondary mb-4">
                Book directly via WhatsApp for instant confirmation and best rates.
              </p>
              <button
                onClick={() =>
                  openWhatsApp(
                    getBookingMessage('Ocean View Suite', '2026-03-15', '2026-03-20', 2)
                  )
                }
                className="w-full btn-primary flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                Book via WhatsApp
              </button>
            </div>

            {/* Map Placeholder */}
            <div className="info-item glass-panel rounded-2xl p-4">
              <div className="h-48 rounded-xl bg-gradient-to-br from-teal/10 to-teal/5 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-teal mx-auto mb-2" />
                  <p className="font-medium text-navy">Azure Haven Resort</p>
                  <p className="text-sm text-secondary">12 Coastline Drive</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 px-6 lg:px-12 border-t border-navy/10 mt-12">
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
