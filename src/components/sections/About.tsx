
"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { CheckCircle2 } from "lucide-react";

export function About() {
  const craftImage = PlaceHolderImages.find(img => img.id === "craftsmanship")!;

  const stats = [
    { label: "Happy Customers", value: "175+" },
    { label: "Years Experience", value: "10+" },
    { label: "Products Delivered", value: "500+" },
    { label: "Expert Designers", value: "15+" },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src={craftImage.imageUrl}
                alt="Craftsmanship detail"
                fill
                className="object-cover"
                data-ai-hint={craftImage.imageHint}
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            
            {/* Floating Trust Badge */}
            <div className="absolute -bottom-8 -right-8 glass p-8 rounded-3xl shadow-2xl max-w-[240px]">
              <p className="font-headline text-3xl font-bold mb-1">4.6★</p>
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Google Rated Trust</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Our Legacy</span>
              <h2 className="text-4xl md:text-6xl font-headline font-bold leading-tight">
                Crafting Elegance for Navi Mumbai Homes
              </h2>
              <p className="text-xl text-muted-foreground font-light leading-relaxed">
                Located in the heart of Nerul, Green Wood Furniture has been a beacon of luxury and comfort for over a decade. We combine traditional craftsmanship with modern design aesthetics.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, i) => (
                <div key={i} className="space-y-1">
                  <p className="text-3xl font-bold text-primary">{stat.value}</p>
                  <p className="text-sm text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4 pt-4">
              {[
                "Premium quality teak and walnut wood",
                "Friendly and professional consultation",
                "Fast delivery and white-glove setup",
                "Lifetime support for custom furniture"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  <span className="text-lg">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
