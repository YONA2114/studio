"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Gallery() {
  const images = [
    { 
      image: PlaceHolderImages.find(img => img.id === "gallery-luxury-suite")!,
      title: "Luxury Suite", 
      size: "tall" 
    },
    { 
      image: PlaceHolderImages.find(img => img.id === "sofa-luxury")!,
      title: "Modern Lounge", 
      size: "wide" 
    },
    { 
      image: PlaceHolderImages.find(img => img.id === "dining-table")!,
      title: "Walnut Dining", 
      size: "square" 
    },
    { 
      image: PlaceHolderImages.find(img => img.id === "wardrobe-custom")!,
      title: "Elegant Closets", 
      size: "extra-tall" 
    },
    { 
      image: PlaceHolderImages.find(img => img.id === "curtains-decor")!,
      title: "Interior Textures", 
      size: "wide" 
    },
    { 
      image: PlaceHolderImages.find(img => img.id === "office-setup")!,
      title: "Office Comfort", 
      size: "tall" 
    },
  ];

  return (
    <section id="gallery" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Inspiration</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold">Interior Lookbook</h2>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {images.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-[2rem] overflow-hidden group cursor-zoom-in"
            >
              <div className="relative w-full aspect-[3/4]">
                <Image 
                  src={item.image.imageUrl} 
                  alt={item.title} 
                  fill
                  className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  data-ai-hint={item.image.imageHint}
                />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-2xl font-headline font-bold text-white mb-2">{item.title}</h3>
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
