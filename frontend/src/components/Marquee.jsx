import React from 'react';
import { motion } from 'framer-motion';

export default function Marquee() {
  const items = [
    'Oud Noir', 'Rose Royale', 'Amber Musk', 'White Elixir',
    'Arabian Luxury', 'Handcrafted Since 1998', 'Free Shipping Above AED 300'
  ];
  
  // Duplicate items for seamless loop
  const marqueeItems = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-gold py-3.5 overflow-hidden flex relative z-10 whitespace-nowrap">
      <motion.div
        animate={{ x: [0, -2000] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 30, // Adjust speed
        }}
        className="flex gap-16 min-w-max"
      >
        {marqueeItems.map((item, idx) => (
          <span key={idx} className="text-[0.7rem] font-semibold tracking-[0.15em] uppercase text-black flex items-center gap-16">
            <span>✦</span> {item}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
