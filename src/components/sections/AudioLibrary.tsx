
"use client";

import React, { useState, useMemo } from "react";
import { FadeInSection } from "../FadeInSection";
import { Play, Download, Search, Music, FolderOpen, Headphones, Share2, Clock, Star, ListMusic } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { toast } from "@/hooks/use-toast";

const libraryData = {
  sorrow: [
    {
      id: "s1",
      title: "إصدار صرخة",
      year: "2024",
      tracks: [
        { id: "t1", title: "يا حسين يا شهيد (نداء الحق والخلود في كربلاء)", duration: "12:05" },
        { id: "t2", title: "وداع العقيلة", duration: "08:45" },
        { id: "t3", title: "أنين الجراح", duration: "10:20" }
      ]
    },
    {
      id: "s2",
      title: "إصدار فجيعة",
      year: "2023",
      tracks: [
        { id: "t4", title: "يا باب الحوائج", duration: "15:30" },
        { id: "t5", title: "عطش الخيام", duration: "09:12" }
      ]
    }
  ],
  joy: [
    {
      id: "j1",
      title: "إصدار أفراح الأطهار",
      year: "2024",
      tracks: [
        { id: "t6", title: "فرحة الزهراء", duration: "06:40" },
        { id: "t7", title: "مولد السبط", duration: "05:55" }
      ]
    },
    {
      id: "j2",
      title: "إصدار نسيم الولاية",
      year: "2023",
      tracks: [
        { id: "t8", title: "عيد الغدير", duration: "07:20" },
        { id: "t9", title: "شمس الهدى", duration: "06:15" }
      ]
    }
  ],
  supplications: [
    {
      id: "d1",
      title: "مناجاة التائبين",
      year: "2024",
      tracks: [
        { id: "t10", title: "إلهي ألبستني الخطايا", duration: "18:20" },
        { id: "t11", title: "دعاء كميل - مقاطع مختارة من الأدعية السجادية", duration: "25:45" }
      ]
    },
    {
      id: "d2",
      title: "أدعية الأيام",
      year: "2023",
      tracks: [
        { id: "t12", title: "دعاء يوم الجمعة", duration: "07:10" },
        { id: "t13", title: "دعاء الصباح", duration: "12:30" }
      ]
    }
  ]
};

interface AudioLibraryProps {
  onPlay: (track: any, playlist: any[]) => void;
  onAddToQueue: (track: any) => void;
}

export function AudioLibrary({ onPlay, onAddToQueue }: AudioLibraryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("sorrow");

  const filteredAlbums = useMemo(() => {
    const categoryAlbums = libraryData[activeCategory as keyof typeof libraryData] || [];
    if (!searchQuery) return categoryAlbums;

    return categoryAlbums.map(album => ({
      ...album,
      tracks: album.tracks.filter(track => 
        track.title.includes(searchQuery) || album.title.includes(searchQuery)
      )
    })).filter(album => album.tracks.length > 0 || album.title.includes(searchQuery));
  }, [searchQuery, activeCategory]);

  const handleAction = (action: string, track: any) => {
    if (action === "share") {
      navigator.clipboard.writeText(`${window.location.origin}/track/${track.id}`);
      toast({ title: "تم نسخ رابط المشاركة لـ: " + track.title });
    }
    if (action === "download") {
      toast({ title: "بدء تحميل: " + track.title });
    }
    if (action === "later") {
      onAddToQueue(track);
    }
  };

  return (
    <section id="audio" className="py-24 md:py-32 scroll-mt-nav bg-[#0c0b0a] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="container max-w-6xl px-6 mx-auto relative z-10">
        <FadeInSection className="text-center mb-8 space-y-4">
          <div className="flex justify-center mb-6">
            <div className="p-4 rounded-3xl bg-primary/5 border border-primary/10 shadow-inner">
              <Headphones className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h2 className="text-4xl md:text-6xl font-light tracking-tight">المكتبة الصوتية</h2>
          <p className="text-primary/60 tracking-[0.4em] uppercase text-[10px] md:text-xs">الأرشيف الروحي المتكامل</p>
        </FadeInSection>

        <div className="max-w-3xl mx-auto w-full space-y-4">
          <div className="relative group">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary/40" />
            <Input 
              placeholder="ابحث عن ألبوم، قصيدة، أو ذكرى..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-11 h-12 bg-card/40 border-primary/10 focus:border-primary/40 rounded-full text-sm shadow-xl transition-all backdrop-blur-sm text-right"
              dir="rtl"
            />
          </div>

          <Tabs defaultValue="sorrow" value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <div className="flex justify-center w-full">
              <TabsList className="w-full bg-black/40 backdrop-blur-2xl p-1.5 rounded-full border border-primary/10 h-auto inline-flex items-center gap-1.5 shadow-2xl overflow-hidden">
                <TabsTrigger 
                  value="sorrow" 
                  className="flex-1 rounded-full py-2.5 text-[11px] md:text-sm font-medium transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground hover:bg-white/5 whitespace-nowrap"
                >
                  الأحزان
                </TabsTrigger>
                <TabsTrigger 
                  value="joy" 
                  className="flex-1 rounded-full py-2.5 text-[11px] md:text-sm font-medium transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground hover:bg-white/5 whitespace-nowrap"
                >
                  الأفراح
                </TabsTrigger>
                <TabsTrigger 
                  value="supplications" 
                  className="flex-1 rounded-full py-2.5 text-[11px] md:text-sm font-medium transition-all duration-300 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground hover:bg-white/5 whitespace-nowrap"
                >
                  الأدعية
                </TabsTrigger>
              </TabsList>
            </div>

            <div className="mt-4">
              <TabsContent value="sorrow" className="mt-0 focus-visible:outline-none">
                <AlbumGrid albums={filteredAlbums} onPlay={onPlay} onAction={handleAction} />
              </TabsContent>
              <TabsContent value="joy" className="mt-0 focus-visible:outline-none">
                <AlbumGrid albums={filteredAlbums} onPlay={onPlay} onAction={handleAction} />
              </TabsContent>
              <TabsContent value="supplications" className="mt-0 focus-visible:outline-none">
                <AlbumGrid albums={filteredAlbums} onPlay={onPlay} onAction={handleAction} />
              </TabsContent>
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
}

function AlbumGrid({ albums, onPlay, onAction }: { albums: any[], onPlay: any, onAction: any }) {
  if (albums.length === 0) {
    return (
      <div className="text-center py-24 text-foreground/20 animate-in fade-in duration-700">
        <Music className="w-12 h-12 mx-auto mb-4 opacity-10" />
        <p className="text-sm tracking-widest italic">لا توجد نتائج تطابق بحثك</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {albums.map((album, idx) => (
        <FadeInSection key={album.id} delay={idx * 50}>
          <Card className="bg-card/40 border-primary/10 hover:border-primary/30 transition-all duration-500 overflow-hidden group backdrop-blur-2xl rounded-[2rem] shadow-2xl">
            <CardContent className="p-0">
              <div className="p-5 bg-gradient-to-l from-primary/10 via-primary/5 to-transparent flex items-center gap-4 flex-row-reverse">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary/30 to-primary/10 text-primary border border-primary/20 flex items-center justify-center transition-all group-hover:scale-105 duration-500 shrink-0 shadow-lg">
                  <FolderOpen className="w-6 h-6" />
                </div>
                <div className="text-right flex-1 min-w-0">
                  <h3 className="text-lg font-bold tracking-tight mb-0.5 truncate">{album.title}</h3>
                  <div className="flex items-center gap-2 justify-end">
                    <span className="flex items-center gap-1 text-[8px] bg-primary/20 text-primary px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border border-primary/10">
                      <Star className="w-2 h-2 fill-current" />
                      إصدار رسمي
                    </span>
                    <p className="text-[10px] text-foreground/40 font-medium">{album.year}</p>
                  </div>
                </div>
              </div>
              
              <div className="px-2 pb-4">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="tracks" className="border-none">
                    <AccordionTrigger className="hover:no-underline py-2.5 px-4 rounded-xl hover:bg-primary/5 transition-all text-[9px] font-bold tracking-[0.2em] uppercase opacity-70 hover:opacity-100 flex gap-2 flex-row-reverse group/trigger">
                      <div className="flex items-center gap-2 flex-row-reverse">
                        <span className="group-data-[state=open]/trigger:text-primary">تصفح القصائد</span>
                        <span className="w-5 h-5 rounded-lg bg-primary/20 text-primary flex items-center justify-center text-[9px] font-mono border border-primary/10">{album.tracks.length}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pt-2 space-y-1.5 px-2">
                      {album.tracks.map((track: any) => (
                        <div 
                          key={track.id} 
                          className="flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-primary/10 group/item transition-all border border-transparent hover:border-primary/5 gap-2 flex-row-reverse"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0 flex-row-reverse">
                            <Button 
                              onClick={() => onPlay({ ...track, album: album.title }, album.tracks.map((t: any) => ({ ...t, album: album.title })))}
                              className="w-8 h-8 rounded-lg bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all shrink-0 p-0 shadow-sm"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                            </Button>
                            
                            <div className="min-w-0 text-right flex-1 cursor-default">
                              <span className="text-[11px] md:text-sm font-semibold block truncate leading-tight group-hover/item:text-primary transition-colors">
                                {track.title}
                              </span>
                              <div className="flex items-center gap-1.5 justify-end mt-0.5 opacity-40 group-hover/item:opacity-70 transition-opacity">
                                <span className="text-[9px] font-mono tracking-tighter">{track.duration}</span>
                                <Clock className="w-2.5 h-2.5" />
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-1 shrink-0">
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => onAction("later", { ...track, album: album.title })}
                              className="w-7 h-7 rounded-lg hover:bg-primary/20 text-foreground/30 hover:text-primary transition-all p-0"
                              title="إضافة للتالي"
                            >
                              <ListMusic className="w-3.5 h-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => onAction("download", track)}
                              className="w-7 h-7 rounded-lg hover:bg-primary/20 text-foreground/30 hover:text-primary transition-all p-0"
                              title="تنزيل"
                            >
                              <Download className="w-3.5 h-3.5" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon" 
                              onClick={() => onAction("share", track)}
                              className="w-7 h-7 rounded-lg hover:bg-primary/20 text-foreground/30 hover:text-primary transition-all p-0"
                              title="مشاركة"
                            >
                              <Share2 className="w-3.5 h-3.5" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </CardContent>
          </Card>
        </FadeInSection>
      ))}
    </div>
  );
}
