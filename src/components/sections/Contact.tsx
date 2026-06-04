
"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, MessageCircle, Navigation, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const StoreMap = dynamic(() => import("./StoreMap"), { 
  ssr: false,
  loading: () => <div className="w-full h-full bg-walnut-charcoal/20 animate-pulse rounded-[2.5rem]" />
});

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "",
    message: ""
  });

  const mapCoordinates = "19.027126453501026,73.02209967633071";
  const directionUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapCoordinates}`;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Create WhatsApp message string
      const messageBody = `*New Inquiry from Green Wood Website*\n\n*Name:* ${formData.name}\n*Phone:* ${formData.phone}\n*Interest:* ${formData.interest}\n*Message:* ${formData.message}`;
      
      // Encode for URL
      const encodedMessage = encodeURIComponent(messageBody);
      const whatsappUrl = `https://wa.me/919820851083?text=${encodedMessage}`;
      
      // Open WhatsApp in a new tab
      window.open(whatsappUrl, '_blank');

      // Clear form
      setFormData({ name: "", phone: "", interest: "", message: "" });
    } catch (error) {
      console.error("Form error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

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
                <a href={directionUrl} target="_blank" rel="noopener noreferrer">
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
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Full Name</label>
                    <Input 
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter name" 
                      required
                      className="h-12 bg-white/5 border-white/10 rounded-xl" 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Phone Number</label>
                    <Input 
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+91 00000 00000" 
                      required
                      className="h-12 bg-white/5 border-white/10 rounded-xl" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Interest</label>
                  <Input 
                    name="interest"
                    value={formData.interest}
                    onChange={handleInputChange}
                    placeholder="e.g. Sofa, Mattress, Wardrobe" 
                    className="h-12 bg-white/5 border-white/10 rounded-xl" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Message</label>
                  <Textarea 
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us what you are looking for..." 
                    className="min-h-[120px] bg-white/5 border-white/10 rounded-xl" 
                  />
                </div>
                <Button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full h-14 rounded-full bg-primary text-lg font-bold flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin h-5 w-5" />
                      Sending...
                    </>
                  ) : (
                    "Send Message"
                  )}
                </Button>
              </form>
            </div>
            
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-primary/5 rounded-full blur-[100px] -z-10" />
          </div>

        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="w-full h-[500px]"
        >
          <StoreMap />
        </motion.div>
      </div>
    </section>
  );
}
