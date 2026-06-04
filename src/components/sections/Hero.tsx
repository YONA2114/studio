
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { cn } from "@/lib/utils";

interface Particle {
  x: string;
  y: string;
  duration: number;
}

export function Hero() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-showroom")!;
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState<boolean | null>(null);

  useEffect(() => {
    setMounted(true);
    const newParticles = [...Array(15)].map(() => ({
      x: Math.random() * 100 + "%",
      y: Math.random() * 100 + "%",
      duration: Math.random() * 5 + 5,
    }));
    setParticles(newParticles);

    const checkStatus = () => {
      const now = new Date();
      const hour = now.getHours();
      // Showroom hours: 10:00 AM to 10:00 PM (22:00)
      setIsOpen(hour >= 10 && hour < 22);
    };
    checkStatus();
    const interval = setInterval(checkStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-[90svh] md:h-screen w-full overflow-hidden flex items-center justify-center">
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

      <div className="absolute inset-0 pointer-events-none">
        {mounted && particles.map((particle, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-primary/30 rounded-full"
            initial={{ left: particle.x, top: particle.y, opacity: 0 }}
            animate={{ top: [null, "-20%"], opacity: [0, 1, 0] }}
            transition={{ duration: particle.duration, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 mb-4 md:mb-6 px-4 py-1 glass rounded-full text-[10px] md:text-sm font-bold tracking-[0.2em] md:tracking-[0.3em] uppercase text-primary">
            {mounted && isOpen !== null && (
              <span className={cn(
                "w-2 h-2 rounded-full shrink-0",
                isOpen ? "bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]" : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"
              )} />
            )}
            Navi Mumbai&apos;s Finest Showroom
          </span>
          <h1 className="text-4xl md:text-8xl font-headline font-bold leading-tight mb-6 md:mb-8 tracking-tighter text-white">
            Luxury Furniture <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-walnut-gold to-primary">
              For Modern Living
            </span>
          </h1>
          <p className="text-base md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 md:mb-12 font-light leading-relaxed px-4">
            Discover premium mattresses, wardrobes, shoe racks, curtains, sofas, and custom furniture designed for comfort and elegance.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
        >
          <Button size="lg" className="w-full sm:w-auto rounded-full px-10 h-14 md:h-16 text-base md:text-lg font-bold bg-primary hover:bg-primary/90 shadow-2xl shadow-primary/20 group" asChild>
            <a href="#categories">
              Explore Collection
              <ChevronDown className="ml-2 h-5 w-5 transition-transform group-hover:translate-y-1" />
            </a>
          </Button>
          <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-full px-10 h-14 md:h-16 text-base md:text-lg font-bold glass hover:bg-white/10 group" asChild>
            <a href="tel:+919820851083">
              Call Showroom
            </a>
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-6 md:bottom-10 left-0 right-0 flex justify-center pointer-events-none z-20">
        <motion.div 
          animate={{ y: [0, 12, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="text-muted-foreground flex flex-col items-center gap-2"
        >
          <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-primary to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
