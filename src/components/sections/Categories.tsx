
"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const categories = [
  { name: "Mattresses", image: "https://picsum.photos/seed/cat-1/600/800", count: "45 Items" },
  { name: "Double Beds", image: "https://picsum.photos/seed/cat-2/600/800", count: "32 Items" },
  { name: "Wardrobes", image: "https://picsum.photos/seed/cat-3/600/800", count: "28 Items" },
  { name: "Sofa Sets", image: "https://picsum.photos/seed/cat-4/600/800", count: "15 Items" },
  { name: "Dining Tables", image: "https://picsum.photos/seed/cat-5/600/800", count: "12 Items" },
  { name: "Office Furniture", image: "https://picsum.photos/seed/cat-6/600/800", count: "22 Items" },
];

export function Categories() {
  return (
    <section id="categories" className="py-24 bg-walnut-charcoal/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="space-y-4">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Curation</span>
            <h2 className="text-4xl md:text-6xl font-headline font-bold">Showroom Categories</h2>
          </div>
          <p className="max-w-md text-muted-foreground font-light leading-relaxed">
            Browse through our expertly curated collections, from Sleepwell mattresses to custom handcrafted wardrobes.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative h-[400px] overflow-hidden rounded-3xl cursor-pointer"
            >
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-2 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                    {cat.count}
                  </p>
                  <h3 className="text-2xl font-headline font-bold text-white">{cat.name}</h3>
                </div>
                <div className="w-12 h-12 glass rounded-full flex items-center justify-center -translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <ArrowUpRight className="text-white h-5 w-5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
