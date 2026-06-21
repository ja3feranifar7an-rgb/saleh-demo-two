
"use client";

import Image from "next/image";
import { FadeInSection } from "../FadeInSection";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-portrait');

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center pt-20 scroll-mt-nav px-6 overflow-hidden">
      <FadeInSection className="text-center mb-12">
        <h1 className="text-5xl md:text-8xl font-light mb-4 tracking-tighter">صالح الدرازي</h1>
        <p className="text-primary/70 tracking-[0.4em] uppercase text-xs md:text-sm">صوت الصفاء والأصداء الروحية</p>
      </FadeInSection>

      <FadeInSection delay={200} className="relative w-full max-w-4xl aspect-[2/1] rounded-2xl overflow-hidden shadow-2xl border border-primary/10">
        <Image
          src={heroImg?.imageUrl || "https://picsum.photos/seed/12/1200/600"}
          alt="صالح الدرازي"
          fill
          className="object-cover opacity-80"
          priority
          data-ai-hint="spiritual portrait"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e0c] via-transparent to-transparent" />
      </FadeInSection>
    </section>
  );
}
