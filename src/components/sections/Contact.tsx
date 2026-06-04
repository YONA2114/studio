
"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Contact Us</span>
              <h2 className="text-4xl md:text-6xl font-headline font-bold">Visit Our Showroom</h2>
              <p className="text-muted-foreground leading-relaxed max-w-md">
                Experience luxury first-hand. Visit our flagship showroom in Nerul to see our complete collections.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shrink-0 text-primary group-hover:scale-110 transition-transform">
                  <MapPin />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-muted-foreground">Shop Number 1,2 Ambaji Nivas, Sector 21, Nerul, Navi Mumbai, 400706</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shrink-0 text-primary group-hover:scale-110 transition-transform">
                  <Phone />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Direct Call</h4>
                  <p className="text-muted-foreground">098208 51083</p>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center shrink-0 text-primary group-hover:scale-110 transition-transform">
                  <Clock />
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Showroom Hours</h4>
                  <p className="text-muted-foreground">Open Daily: 10:00 AM — 10:00 PM</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="rounded-full bg-primary hover:bg-primary/90 px-8 h-14">
                <a href="https://maps.app.goo.gl/9P8yW6T7X7vXoKzX7" target="_blank" rel="noopener noreferrer">
                  <Navigation className="mr-2 h-5 w-5" /> Get Directions
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full glass px-8 h-14">
                <a href="https://wa.me/919820851083" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Us
                </a>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative z-10">
              <h3 className="text-2xl font-headline font-bold mb-8">Send an Inquiry</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <Input placeholder="John Doe" className="h-12 bg-white/5 border-white/10 rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                    <Input placeholder="+91 00000 00000" className="h-12 bg-white/5 border-white/10 rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Interest</label>
                  <Input placeholder="e.g. Sofa, Mattress, Wardrobe" className="h-12 bg-white/5 border-white/10 rounded-xl" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Message</label>
                  <Textarea placeholder="Tell us what you are looking for..." className="min-h-[120px] bg-white/5 border-white/10 rounded-xl" />
                </div>
                <Button className="w-full h-14 rounded-full bg-primary text-lg font-bold">Send Message</Button>
              </form>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-[100px] -z-10" />
          </div>

        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[450px] rounded-[2.5rem] overflow-hidden glass border border-white/10 shadow-2xl"
        >
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.218556606822!2d73.0163353752046!3d19.0526017821481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c16a67440001%3A0xe67008779c13b29c!2sGreen%20Wood%20Furniture!5e0!3m2!1sen!2sin!4v1709661413155!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={true} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale contrast-125 opacity-80 hover:opacity-100 transition-opacity duration-500"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
