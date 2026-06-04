
"use client";

import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { Store, Phone, Navigation, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";

const position: [number, number] = [19.027126453501026, 73.02209967633071];
const directionUrl = `https://www.google.com/maps/dir/?api=1&destination=${position[0]},${position[1]}`;

// Internal component to handle two-finger interaction logic
function GestureHandler({ isMobile }: { isMobile: boolean }) {
  const map = useMap();

  useEffect(() => {
    if (!isMobile) return;

    // Initially disable dragging on mobile to allow page scrolling
    map.dragging.disable();
    if (map.touchZoom) map.touchZoom.disable();
    if (map.doubleClickZoom) map.doubleClickZoom.disable();

    const handleTouchStart = (e: TouchEvent) => {
      // If two or more fingers are detected, enable map interaction
      if (e.touches.length >= 2) {
        map.dragging.enable();
        if (map.touchZoom) map.touchZoom.enable();
      } else {
        // Otherwise keep it disabled so the page can scroll
        map.dragging.disable();
        if (map.touchZoom) map.touchZoom.disable();
      }
    };

    const handleTouchEnd = () => {
      // Reset to disabled when fingers are lifted
      map.dragging.disable();
      if (map.touchZoom) map.touchZoom.disable();
    };

    const container = map.getContainer();
    container.addEventListener("touchstart", handleTouchStart, { passive: true });
    container.addEventListener("touchend", handleTouchEnd);
    
    return () => {
      container.removeEventListener("touchstart", handleTouchStart);
      container.removeEventListener("touchend", handleTouchEnd);
    };
  }, [map, isMobile]);

  return null;
}

export default function StoreMap() {
  const [mounted, setMounted] = useState(false);
  const isMobile = useIsMobile();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return <div className="w-full h-full bg-walnut-charcoal/20 animate-pulse rounded-[2.5rem]" />;

  // Custom furniture-store marker icon using a DivIcon
  const customIcon = L.divIcon({
    className: "custom-marker",
    html: `
      <div class="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-2xl border-4 border-white transform -translate-x-1/2 -translate-y-1/2">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-store"><path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/></svg>
      </div>
    `,
    iconSize: [48, 48],
    iconAnchor: [0, 0],
  });

  return (
    <div className="w-full h-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl relative">
      <MapContainer
        center={position}
        zoom={18}
        scrollWheelZoom={false}
        dragging={!isMobile}
        touchZoom={!isMobile}
        className="w-full h-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <GestureHandler isMobile={isMobile} />
        <Marker position={position} icon={customIcon}>
          <Popup className="custom-leaflet-popup">
            <div className="p-4 min-w-[280px] space-y-4">
              <div className="space-y-1">
                <h3 className="text-xl font-headline font-bold text-foreground m-0">Green Wood Furniture</h3>
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest flex items-center gap-1">
                  Furniture & Mattress Store
                </p>
                <div className="flex items-center gap-1 text-primary">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                  <span className="text-xs font-bold ml-1">4.6★ Rating</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground leading-relaxed m-0">
                  Shop Number 1,2 Ambaji Nivas, Sector 21, Nerul, Navi Mumbai, Maharashtra 400706
                </p>
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <Button asChild size="sm" className="w-full rounded-full bg-primary hover:bg-primary/90 font-bold h-10">
                  <a href="tel:+919820851083">
                    <Phone className="mr-2 h-4 w-4" /> Call Now
                  </a>
                </Button>
                <Button asChild variant="outline" size="sm" className="w-full rounded-full border-primary/20 hover:bg-primary/5 font-bold h-10">
                  <a href={directionUrl} target="_blank" rel="noopener noreferrer">
                    <Navigation className="mr-2 h-4 w-4" /> Get Directions
                  </a>
                </Button>
              </div>
            </div>
          </Popup>
        </Marker>
      </MapContainer>
      
      {/* Visual Overlay for context */}
      <div className="absolute bottom-6 left-6 z-[1000] pointer-events-none">
        <div className="glass px-4 py-2 rounded-full border border-primary/20 flex items-center gap-2 shadow-2xl">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-widest text-foreground">Flagship Showroom</span>
        </div>
      </div>

      <style jsx global>{`
        .custom-leaflet-popup .leaflet-popup-content-wrapper {
          border-radius: 1.5rem;
          background: hsl(var(--card));
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
          padding: 0;
          overflow: hidden;
        }
        .custom-leaflet-popup .leaflet-popup-content {
          margin: 0;
          width: auto !important;
        }
        .custom-leaflet-popup .leaflet-popup-tip {
          background: hsl(var(--card));
        }
        .leaflet-container {
          filter: contrast(1.1) saturate(1.1);
        }
        /* Ensure the map doesn't swallow vertical scroll on mobile */
        @media (max-width: 768px) {
          .leaflet-container {
            touch-action: pan-y !important;
          }
        }
      `}</style>
    </div>
  );
}
