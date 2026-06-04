
"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Categories() {
  const categories = [
    { 
      name: "Mattresses", 
      image: PlaceHolderImages.find(img => img.id === "mattress-premium")! 
    },
    { 
      name: "Double Beds", 
      image: PlaceHolderImages.find(img => img.id === "bedroom-inspiration")! 
    },
    { 
      name: "Dining Tables", 
      image: PlaceHolderImages.find(img => img.id === "dining-table")! 
    },
    { 
      name: "Wardrobes", 
      image: PlaceHolderImages.find(img => img.id === "wardrobe-custom")! 
    },
    { 
      name: "Sofa Sets", 
      image: PlaceHolderImages.find(img => img.id === "sofa-luxury")! 
    },
    { 
      name: "Office Furniture", 
      image: PlaceHolderImages.find(img => img.id === "office-furniture-category")! 
    },
  ];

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
              className="group relative h-[450px] overflow-hidden rounded-3xl cursor-pointer"
            >
              <Image
                src={cat.image.imageUrl}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                data-ai-hint={cat.image.imageHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent transition-opacity group-hover:opacity-90" />
              
              <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                <div className="space-y-1">
                  <h3 className="text-2xl font-headline font-bold text-white">{cat.name}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
