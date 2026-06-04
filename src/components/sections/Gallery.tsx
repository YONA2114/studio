
"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "https://picsum.photos/seed/gall-1/800/1000", title: "Luxury Suite", size: "tall" },
  { src: "https://picsum.photos/seed/gall-2/800/600", title: "Modern Lounge", size: "wide" },
  { src: "https://picsum.photos/seed/gall-3/800/800", title: "Minimal Bedroom", size: "square" },
  { src: "https://picsum.photos/seed/gall-4/800/1200", title: "Walnut Dining", size: "extra-tall" },
  { src: "https://picsum.photos/seed/gall-5/800/600", title: "Office Comfort", size: "wide" },
  { src: "https://picsum.photos/seed/gall-6/800/1000", title: "Elegant Closets", size: "tall" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Inspiration</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold">Interior Lookbook</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[2rem] overflow-hidden group cursor-zoom-in"
            >
              <img 
                src={img.src} 
                alt={img.title} 
                className="w-full transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-2xl font-headline font-bold text-white mb-2">{img.title}</h3>
                  <div className="w-10 h-1 bg-primary mx-auto rounded-full" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
