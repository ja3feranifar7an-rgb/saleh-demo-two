
"use client";

import { FadeInSection } from "../FadeInSection";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export function Biography() {
  const bioImg = PlaceHolderImages.find(img => img.id === 'bio-scene');

  return (
    <section id="biography" className="py-32 scroll-mt-nav container max-w-5xl px-6 mx-auto">
      <FadeInSection className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-square rounded-full overflow-hidden border border-primary/20 p-2">
          <div className="relative w-full h-full rounded-full overflow-hidden">
            <Image
              src={bioImg?.imageUrl || "https://picsum.photos/seed/45/800/800"}
              alt="تاريخ"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              data-ai-hint="elegant mosque"
            />
          </div>
        </div>
        
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="text-primary uppercase tracking-[0.3em] text-xs">إرث من التفاني</span>
            <h2 className="text-4xl md:text-5xl font-light">الحياة والمسيرة</h2>
          </div>
          
          <div className="space-y-6 text-foreground/70 leading-relaxed font-light text-lg">
            <p>
              يعد صالح الدرازي أحد أبرز الأصوات في عالم الرواديد والمداحين. ولد في البحرين، وبدأت رحلته في سن مبكرة، مدفوعاً بارتباط روحي عميق بالرسالة التي يقدمها.
            </p>
            <p>
              يتميز أسلوبه بمزيج فريد من الأصالة التقليدية والرنين العاطفي المعاصر. من خلال صوته، يجسد الجسر بين السرديات التاريخية والقلوب المعاصرة، مما جعله شخصية محبوبة عالمياً.
            </p>
            <p>
              على مدى عقود، كرس صالح حياته للحفاظ على التراث الغني للقصيدة الحسينية، مؤثراً في جيل جديد من المنشدين ببراعته التقنية وصدقه العميق.
            </p>
          </div>
        </div>
      </FadeInSection>
    </section>
  );
}
