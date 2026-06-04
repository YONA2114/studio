"use client";

import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Showroom", href: "#categories" },
    { name: "About Us", href: "#about" },
    { name: "AI Design Tool", href: "#ai-match" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact Us", href: "#contact" },
  ];

  const collectionLinks = [
    { name: "Sleepwell Mattresses", href: "#categories" },
    { name: "Luxury Sofas", href: "#categories" },
    { name: "Handcrafted Beds", href: "#categories" },
    { name: "Office Executive", href: "#categories" },
    { name: "Custom Wardrobes", href: "#categories" },
  ];

  return (
    <footer className="bg-walnut-charcoal pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          
          <div className="space-y-8">
            <Link href="/" className="inline-block">
              <span className="font-headline text-3xl font-bold tracking-tighter text-foreground">
                LuxeGreen<span className="text-primary">Wood</span>
              </span>
            </Link>
            <p className="text-muted-foreground leading-relaxed">
              Elevating living spaces with premium, handcrafted furniture and custom interior solutions. Navi Mumbai's most trusted furniture brand.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 glass rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-muted-foreground hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary">Collections</h4>
            <ul className="space-y-4">
              {collectionLinks.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="text-muted-foreground hover:text-white transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-8">
            <h4 className="text-lg font-bold mb-4 uppercase tracking-widest text-primary">Visit Showroom</h4>
            <div className="space-y-6">
              <div className="flex gap-4">
                <MapPin className="text-primary h-5 w-5 shrink-0" />
                <p className="text-sm text-muted-foreground">Shop 1-2, Ambaji Nivas, Sec 21, Nerul, Navi Mumbai</p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-primary h-5 w-5 shrink-0" />
                <p className="text-sm text-muted-foreground">098208 51083</p>
              </div>
              <div className="flex gap-4">
                <Phone className="text-primary h-5 w-5 shrink-0" />
                <p className="text-sm text-muted-foreground">098335 15583</p>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} LuxeGreen Wood Furniture. All Rights Reserved.
          </p>
          <div className="flex gap-8">
            <Link href="#" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-white">Privacy Policy</Link>
            <Link href="#" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-white">Terms of Service</Link>
          </div>
          <button 
            onClick={scrollToTop}
            className="w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-primary transition-all group"
          >
            <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
