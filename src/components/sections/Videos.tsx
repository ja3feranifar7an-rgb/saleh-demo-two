
"use client";

import { FadeInSection } from "../FadeInSection";

const videos = [
  { id: "1", title: "تلاوة حية - محرم 1445", embedId: "dQw4w9WgXcQ" },
  { id: "2", title: "حفل الأصداء الروحية", embedId: "dQw4w9WgXcQ" },
  { id: "3", title: "مقابلة حصرية - قناة المنار", embedId: "dQw4w9WgXcQ" },
  { id: "4", title: "وثائقي: صوت البحرين", embedId: "dQw4w9WgXcQ" },
];

export function Videos() {
  return (
    <section id="videos" className="py-32 scroll-mt-nav container max-w-6xl px-6 mx-auto">
      <FadeInSection className="text-center mb-20 space-y-4">
        <h2 className="text-4xl md:text-5xl font-light">الرحلة البصرية</h2>
        <p className="text-foreground/50 tracking-widest uppercase text-xs">توثيق لحظات التواصل الروحي</p>
      </FadeInSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {videos.map((vid, idx) => (
          <FadeInSection key={vid.id} delay={idx * 150} className="space-y-4">
            <div className="relative aspect-video rounded-xl overflow-hidden border border-primary/10 shadow-lg bg-black">
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${vid.embedId}`}
                title={vid.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <h3 className="text-lg font-light tracking-wide text-foreground/80">{vid.title}</h3>
          </FadeInSection>
        ))}
      </div>
    </section>
  );
}
