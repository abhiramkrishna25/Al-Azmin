import React, { useState } from 'react';
import { Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    alert(`Subscribed ${email}`);
    setEmail('');
  };

  return (
    <>
      <section className="bg-black py-16 border-y border-gray-800">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { icon: '🚀', title: 'Free Express Delivery', desc: 'On orders above AED 300' },
            { icon: '🎁', title: 'Luxury Gift Wrapping', desc: 'Complimentary premium packaging' },
            { icon: '🛡️', title: 'Authenticity Guaranteed', desc: '100% genuine products directly' },
            { icon: '✦', title: 'Exclusive Samples', desc: '3 signature samples included' },
          ].map(exp => (
            <div key={exp.title}>
              <span className="text-3xl mb-4 block">{exp.icon}</span>
              <h4 className="text-[0.85rem] font-semibold text-white tracking-[0.05em] mb-2">{exp.title}</h4>
              <p className="text-[0.78rem] text-gray-500 leading-[1.6] max-w-[200px] mx-auto">{exp.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-24 text-center bg-gradient-to-b from-[#0a0800] via-[#0d0c08] to-[#0a0800] relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.06) 0%, transparent 70%)' }} />
        <div className="relative z-10 max-w-[560px] mx-auto px-6">
          <p className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold mb-4">✦ Join the Inner Circle</p>
          <h2 className="font-serif text-3xl lg:text-[2.8rem] text-white font-normal mb-4">Unlock Exclusive <em className="italic text-gold">Privileges</em></h2>
          <p className="text-[0.88rem] text-gray-300 leading-[1.7] mb-10">Be the first to discover new collections, receive members-only offers, and access private events.</p>
          <form className="flex flex-col sm:flex-row border border-gold-dim rounded overflow-hidden" onSubmit={handleSubscribe}>
            <input type="email" placeholder="Your email address" required value={email} onChange={e => setEmail(e.target.value)} className="flex-1 bg-white/5 border-none text-white px-6 py-4 text-[0.85rem] outline-none" />
            <button type="submit" className="bg-gold text-black font-semibold text-[0.75rem] uppercase tracking-[0.1em] px-8 py-4 hover:bg-gold-light transition-colors whitespace-nowrap">Subscribe</button>
          </form>
          <p className="text-[0.7rem] text-gray-600 mt-4">No spam, ever. Unsubscribe any time.</p>
        </div>
      </section>

      <footer className="bg-black pt-20 border-t border-gray-800">
        <div className="max-w-[1200px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr] gap-12 pb-16">
          <div className="flex flex-col gap-1">
            <span className="font-serif text-2xl font-semibold text-white">Al Azmin</span>
            <span className="text-xl text-gold">العظيم</span>
            <span className="text-[0.45rem] tracking-[0.28em] text-gray-500 uppercase mt-1">Perfume Est. 1998</span>
            <p className="text-[0.82rem] text-gray-500 italic mt-4 mb-6">The Essence of Arabian Luxury.</p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-full border border-gray-700 text-gray-300 flex items-center justify-center transition-colors hover:border-gold hover:text-gold">
                  <Icon size={16} strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>
          
          {[
            { title: 'Collections', links: ['Oud Collection', 'Floral Collection', 'Oriental Collection', 'Gift Sets', 'New Arrivals'] },
            { title: 'Company', links: ['Our Story', 'Sustainability', 'Press & Media', 'Careers', 'Stockists'] },
            { title: 'Support', links: ['Track Order', 'Returns & Exchange', 'FAQ', 'Privacy Policy', 'Terms & Conditions'] },
          ].map(col => (
            <div key={col.title}>
              <h4 className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-white mb-5">{col.title}</h4>
              <ul className="flex flex-col gap-3">
                {col.links.map(link => (
                  <li key={link}><a href="#" className="text-[0.8rem] text-gray-500 hover:text-gold transition-colors">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="text-[0.7rem] font-semibold tracking-[0.14em] uppercase text-white mb-5">Contact</h4>
            <ul className="flex flex-col gap-3 text-[0.8rem] text-gray-500">
              <li>📍 Gold Souk, Deira, Dubai, UAE</li>
              <li>📞 +971 4 XXX XXXX</li>
              <li>✉️ hello@alazmin.ae</li>
              <li>🕐 Mon–Sat: 10am – 10pm</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 max-w-[1200px] mx-auto px-6 md:px-12 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[0.72rem] text-gray-700">© 2026 Al Azmin Perfume LLC. All rights reserved. Handcrafted with 🖤 in Dubai.</p>
          <div className="flex gap-3">
            {['Visa', 'Mastercard', 'Apple Pay', 'Cash on Delivery'].map(m => (
              <span key={m} className="text-[0.65rem] text-gray-700 px-2.5 py-1 border border-gray-800 rounded-sm">{m}</span>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
