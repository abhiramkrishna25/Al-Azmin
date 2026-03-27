import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function Testimonials() {
  const reviews = [
    { name: 'Khalid Al Mansouri', loc: 'Abu Dhabi', quote: 'Oud Noir is unlike anything I have ever worn. It commands every room and stays on my skin for over 24 hours. Truly the king of oud fragrances.' },
    { name: 'Fatima Al Zahra', loc: 'Riyadh', quote: 'Rose Royale is everything I wanted in a feminine fragrance. It is romantic, powerful, and so unique. I receive compliments every single day.' },
    { name: 'Rania Hashmi', loc: 'Dubai', quote: 'Amber Musk perfectly balances warmth and freshness. It has become my signature scent. The longevity is incredible — pure luxury.' },
    { name: 'Omar Nasser', loc: 'London', quote: 'White Elixir is a masterpiece. It is the most sophisticated fragrance I have smelled. Al Azmin truly understands the art of fine perfumery.' },
  ];

  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section id="journal" className="py-24 bg-black-soft">
      <div className="max-w-[1000px] mx-auto px-6 md:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="text-[0.7rem] font-medium tracking-[0.18em] uppercase text-gold mb-4 inline-flex items-center gap-2">✦ What They Say</p>
          <h2 className="font-serif text-3xl lg:text-[3rem] text-white font-normal">Words of <em className="italic text-gold">Admiration</em></h2>
        </motion.div>

        <div className="relative overflow-hidden w-full max-w-[800px] mx-auto">
          <motion.div
            animate={{ x: `-${activeIdx * 100}%` }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="flex"
          >
            {reviews.map((rev, idx) => (
              <div key={idx} className="w-full flex-shrink-0 px-4">
                <div className="bg-black-card border border-gray-800 rounded-xl p-10 md:p-14">
                  <div className="text-gold tracking-[0.2em] text-sm mb-6">★★★★★</div>
                  <p className="font-serif text-[1.1rem] md:text-[1.3rem] text-gray-100 leading-[1.7] italic mb-8">
                    "{rev.quote}"
                  </p>
                  <div>
                    <span className="block text-[0.8rem] font-semibold text-white mb-0.5">{rev.name}</span>
                    <span className="block text-[0.7rem] text-gray-500">{rev.loc}</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="flex justify-center items-center gap-6 mt-10">
          <button 
            onClick={() => setActiveIdx(i => Math.max(0, i - 1))}
            className={`w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center transition-colors ${activeIdx === 0 ? 'opacity-30 cursor-not-allowed' : 'hover:border-gold hover:text-gold text-white'}`}
          >
            ←
          </button>
          <div className="flex gap-2.5">
            {reviews.map((_, i) => (
              <span
                key={i}
                onClick={() => setActiveIdx(i)}
                className={`w-2 h-2 rounded-full cursor-pointer transition-all duration-300 ${activeIdx === i ? 'bg-gold scale-125' : 'bg-gray-700'}`}
              />
            ))}
          </div>
          <button 
            onClick={() => setActiveIdx(i => Math.min(reviews.length - 1, i + 1))}
            className={`w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center transition-colors ${activeIdx === reviews.length - 1 ? 'opacity-30 cursor-not-allowed' : 'hover:border-gold hover:text-gold text-white'}`}
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
