
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "Local Guide",
    text: "Very good quality furniture and excellent service. The staff is very friendly and helped me choose the right mattress.",
    rating: 5,
    avatar: "RS"
  },
  {
    name: "Priya Mehta",
    role: "Interior Designer",
    text: "Friendly staff and quick logistics. The custom wardrobe they made for my client was perfection. Highly recommended!",
    rating: 5,
    avatar: "PM"
  },
  {
    name: "Amit Patel",
    role: "Home Owner",
    text: "Overall good quality products at good prices. I bought a full dining set and it looks stunning in my new apartment.",
    rating: 4,
    avatar: "AP"
  }
];

export function Testimonials() {
  return (
    <section className="py-24 bg-walnut-charcoal/30 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
          
          <div className="space-y-6">
            <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Testimonials</span>
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Trusted by 500+ <br />Families</h2>
            <div className="flex items-center gap-4 py-4">
              <div className="flex text-primary">
                {[...Array(5)].map((_, i) => <Star key={i} fill="currentColor" className="h-5 w-5" />)}
              </div>
              <p className="font-bold text-lg">4.6/5.0 Google Rating</p>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              We take pride in our service. Each piece of furniture represents a promise of quality and durability.
            </p>
          </div>

          <div className="lg:col-span-2 relative">
             <div className="flex flex-col gap-6">
               {testimonials.map((t, i) => (
                 <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass p-8 rounded-[2rem] relative group hover:border-primary/30 transition-all"
                 >
                   <Quote className="absolute top-6 right-8 h-10 w-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
                   <div className="flex items-center gap-4 mb-4">
                     <Avatar className="h-12 w-12 border border-primary/20">
                       <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${t.avatar}`} />
                       <AvatarFallback>{t.avatar}</AvatarFallback>
                     </Avatar>
                     <div>
                       <h4 className="font-bold">{t.name}</h4>
                       <p className="text-xs text-muted-foreground uppercase tracking-widest">{t.role}</p>
                     </div>
                   </div>
                   <p className="text-lg font-light leading-relaxed italic text-foreground/90">
                     "{t.text}"
                   </p>
                 </motion.div>
               ))}
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
