
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, PlayCircle } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface Particle {
  x: string;
  y: string;
  duration: number;
}

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-showroom")!;
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const newParticles = [...Array(20)].map(() => ({
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      duration: Math.random() * 5 + 5,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Parallax effect simulation via motion */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-background" />
      </motion.div>

      {/* Floating Particles Simulation */}
      <div className="absolute inset-0 pointer-events-none">
        {mounted && particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            initial={{ 
              left: particle.x, 
              top: particle.y,
              opacity: 0 
            }}
            animate={{ 
              top: [null, "-20%"],
              opacity: [0, 1, 0] 
            }}
            transition={{ 
              duration: particle.duration, 
              repeat: Infinity,
              ease: "linear"
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block mb-6 px-4 py-1.5 glass rounded-full text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-primary animate-pulse">
            Navi Mumbai's Finest Showroom
          </span>
          <h1 className="text-5xl md:text-8xl font-headline font-bold leading-tight mb-8 tracking-tighter">
            Luxury Furniture Crafted <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-walnut-gold to-primary">
              For Modern Living
            </span>
          </h1>
          <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 font-light leading-relaxed">
            Discover premium mattresses, wardrobes, shoe racks, curtains, sofas, and custom furniture designed for comfort and elegance.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Button size="lg" className="rounded-full px-10 h-16 text-lg font-bold bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20 group" asChild>
            <a href="#categories">
              Explore Collection
              <ChevronDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="rounded-full px-10 h-16 text-lg font-bold glass hover:bg-white/10 group">
            <PlayCircle className="mr-2 h-5 w-5" />
            Virtual Tour
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 12, 0] }}
        transition={{ 
          duration: 2.5, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-muted-foreground flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  );
}
