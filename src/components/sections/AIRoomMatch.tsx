
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Sparkles, Image as ImageIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { aiRoomMatchmaker, AIRoomMatchmakerOutput } from "@/ai/flows/ai-room-matchmaker";

export function AIRoomMatch() {
  const [photo, setPhoto] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<AIRoomMatchmakerOutput | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
        setResults(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const analyzeRoom = async () => {
    if (!photo) return;
    setIsAnalyzing(true);
    try {
      const response = await aiRoomMatchmaker({ photoDataUri: photo });
      setResults(response);
    } catch (error) {
      console.error("AI Analysis failed:", error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <section id="ai-match" className="py-24 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -z-10" />
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <span className="text-primary font-bold uppercase tracking-[0.3em] text-sm">Next-Gen Design</span>
          <h2 className="text-4xl md:text-6xl font-headline font-bold leading-tight">AI Room Matchmaker</h2>
          <p className="text-xl text-muted-foreground font-light max-w-2xl mx-auto">
            Upload a photo of your room and let our expert AI designer suggest the perfect furniture pieces from our catalog.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <Card className="glass border-none p-8 rounded-[2.5rem] overflow-hidden">
            <CardContent className="p-0 space-y-8">
              <div 
                className={`relative aspect-video rounded-3xl border-2 border-dashed ${photo ? 'border-primary' : 'border-white/10'} flex flex-col items-center justify-center overflow-hidden transition-all`}
              >
                {photo ? (
                  <>
                    <img src={photo} alt="User room" className="w-full h-full object-cover" />
                    <button 
                      onClick={() => setPhoto(null)}
                      className="absolute top-4 right-4 glass p-2 rounded-full hover:bg-destructive/20 hover:text-destructive transition-colors"
                    >
                      Reset
                    </button>
                  </>
                ) : (
                  <label className="cursor-pointer flex flex-col items-center gap-4 text-center p-8">
                    <div className="w-16 h-16 rounded-full glass flex items-center justify-center text-primary mb-2">
                      <Upload />
                    </div>
                    <div>
                      <p className="text-lg font-bold">Click to upload room photo</p>
                      <p className="text-sm text-muted-foreground">JPEG, PNG up to 10MB</p>
                    </div>
                    <input type="file" className="hidden" accept="image/*" onChange={handleFileUpload} />
                  </label>
                )}
              </div>

              <Button 
                disabled={!photo || isAnalyzing}
                onClick={analyzeRoom}
                className="w-full h-16 rounded-full text-lg font-bold bg-primary hover:bg-primary/90 flex gap-2"
              >
                {isAnalyzing ? <Loader2 className="animate-spin" /> : <Sparkles />}
                {isAnalyzing ? "Analyzing Room Aesthetics..." : "Get Matching Suggestions"}
              </Button>
            </CardContent>
          </Card>

          <AnimatePresence mode="wait">
            {results ? (
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-8"
              >
                <div className="glass p-8 rounded-[2.5rem] border-primary/20 border">
                  <h3 className="text-2xl font-headline font-bold mb-4 flex items-center gap-2">
                    <Sparkles className="text-primary" /> Room Analysis Summary
                  </h3>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "{results.overallRecommendation}"
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold uppercase tracking-widest text-primary">Suggested Pieces</h3>
                  {results.suggestedFurniture.map((item, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="glass p-6 rounded-3xl flex flex-col sm:flex-row gap-6 hover:border-primary/30 transition-all border border-transparent"
                    >
                      <div className="w-24 h-24 rounded-2xl glass flex items-center justify-center shrink-0 bg-walnut-charcoal">
                        <ImageIcon className="text-muted-foreground/50" />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <h4 className="text-xl font-bold">{item.name}</h4>
                          <span className="text-[10px] px-2 py-1 glass rounded-full text-primary font-bold uppercase tracking-widest">{item.type}</span>
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.reasonForMatch}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 glass rounded-[2.5rem] border-dashed border-white/5 opacity-50">
                <div className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center mb-6">
                  <Sparkles className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="text-2xl font-headline font-bold mb-4">Awaiting Analysis</h3>
                <p className="text-muted-foreground">Upload a photo to see AI-powered furniture recommendations tailored to your space.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
