import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Mail } from 'lucide-react';

export default function NewsletterBar() {
  const [email, setEmail] = useState('');
   const { pathname } = useLocation()
  const [subscribed, setSubscribed] = useState(false);
 
  if (pathname === '/contact-us') return null;
  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <section
      className="relative w-full py-10 px-4 sm:px-6 lg:px-8 bg-[#5e1111] bg-cover bg-center border-t border-[#d4af37]/30 overflow-hidden w-full h-full object-cover object-right md:object-center news-bg"
   
    >
      {/* Subtle Dark Overlay */}
      <div className="absolute inset-0 bg-[#4a0b0b]/65" />

      <div className="relative z-10 max-w-6xl mx-auto flex flex-col items-center text-center">
        {/* Top Tagline */}
        <p className="text-xs sm:text-sm text-[#F6E299] tracking-wide font-medium mb-5">
          For better experience, download our Android and iOS apps for free
        </p>

        {/* Bottom Row: Newsletter Form (Center) + Social & App Icons (Right) */}
        <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="hidden lg:block lg:w-44" />

          {/* Center Newsletter Form */}
         <form
  onSubmit={handleSubscribe}
  className="flex flex-row items-center justify-center gap-2 sm:gap-3 w-full max-w-lg"
>
  <div className="relative flex-1 min-w-0">
    <Mail
      size={16}
      className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-500"
    />
    <input
      type="email"
      required
      value={email}
      onChange={(e) => setEmail(e.target.value)}
      placeholder="Subscribe for our newsletter"
      className="w-full pl-9 sm:pl-10 pr-3 py-3 bg-white text-[#111111] text-xs sm:text-sm rounded shadow-md focus:outline-none focus:ring-2 focus:ring-[#d4af37]"
    />
  </div>

  <button
    type="submit"
    className="shrink-0 px-3.5 sm:px-5 py-3 text-xs font-semibold uppercase tracking-wider border border-[#d4af37] text-[#d4af37] rounded hover:bg-[#d4af37] hover:text-[#1a0f0d] transition whitespace-nowrap"
  >
    {subscribed ? 'Subscribed ✓' : 'Subscribe'}
  </button>
</form>

          {/* Right Circular White Icons (Facebook, Instagram, Android, Apple) */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-full bg-white text-[#5e1111] hover:bg-[#F6E299] flex items-center justify-center shadow transition"
           title='Facebook' >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-full bg-white text-[#5e1111] hover:bg-[#F6E299] flex items-center justify-center shadow transition"
           title='Instagram' >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>

            {/* Android */}
            <a
              href="#android-app"
              aria-label="Android App"
              className="w-9 h-9 rounded-full bg-white text-[#5e1111] hover:bg-[#F6E299] flex items-center justify-center shadow transition"
            title='Android' >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.523 15.341a.96.96 0 0 1-.96-.96.96.96 0 0 1 .96-.96.96.96 0 0 1 .96.96.96.96 0 0 1-.96.96m-11.046 0a.96.96 0 0 1-.96-.96.96.96 0 0 1 .96-.96.96.96 0 0 1 .96.96.96.96 0 0 1-.96.96m11.4-5.786l1.92-3.326a.4.4 0 0 0-.146-.546.4.4 0 0 0-.546.146l-1.944 3.368A11.88 11.88 0 0 0 12 8.05c-1.85 0-3.59.42-5.161 1.147L4.895 5.83a.4.4 0 0 0-.546-.146.4.4 0 0 0-.146.546l1.92 3.326C2.885 11.31 1 14.53 1 18.25h22c0-3.72-1.885-6.94-5.123-8.695" />
              </svg>
            </a>

            {/* Apple iOS */}
            <a
              href="#ios-app"
              aria-label="iOS App"
              className="w-9 h-9 rounded-full bg-white text-[#5e1111] hover:bg-[#F6E299] flex items-center justify-center shadow transition"
           title='Apple iOS' >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.115 1.85-1.01 2.96 1.07.08 2.16-.53 2.83-1.34" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
