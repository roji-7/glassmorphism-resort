import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { openWhatsApp, getBookingMessage } from '../utils/whatsapp';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);

  const quickMessages = [
    { label: 'Book a Room', message: getBookingMessage() },
    { label: 'Check Availability', message: 'Hello! I would like to check room availability for my upcoming stay.' },
    { label: 'Get Pricing', message: 'Hello! Could you please share your room rates and packages?' },
    { label: 'Ask a Question', message: 'Hello! I have a question about Azure Haven Resort.' },
  ];

  return (
    <>
      {/* Floating WhatsApp Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[200] w-14 h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center"
        aria-label="Open WhatsApp Chat"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <MessageCircle className="w-7 h-7" />
        )}
      </button>

      {/* Quick Message Popup */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-[150] bg-black/20 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />

          {/* Popup */}
          <div className="fixed bottom-24 right-6 z-[160] w-72 glass-panel rounded-2xl p-4 shadow-2xl animate-in slide-in-from-bottom-4 fade-in duration-200">
            <div className="flex items-center gap-3 mb-4 pb-3 border-b border-navy/10">
              <div className="w-10 h-10 rounded-full bg-[#25D366] flex items-center justify-center">
                <MessageCircle className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-medium text-navy">Azure Haven</p>
                <p className="text-xs text-secondary">Typically replies in minutes</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm text-secondary mb-3">How can we help you?</p>
              {quickMessages.map((item) => (
                <button
                  key={item.label}
                  onClick={() => {
                    openWhatsApp(item.message);
                    setIsOpen(false);
                  }}
                  className="w-full text-left px-4 py-3 rounded-xl bg-white/50 hover:bg-teal/10 hover:text-teal transition-colors text-sm font-medium text-navy"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="mt-4 pt-3 border-t border-navy/10 text-center">
              <p className="text-xs text-secondary">
                Or call us at{' '}
                <a href="tel:+918848205428" className="text-teal hover:underline">
                  +91 88482 05428
                </a>
              </p>
            </div>
          </div>
        </>
      )}
    </>
  );
}
