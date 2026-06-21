
"use client";

import { FadeInSection } from "../FadeInSection";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Instagram, Youtube, Twitter, Mail, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-32 scroll-mt-nav bg-[#0f0e0c]">
      <div className="container max-w-6xl px-6 mx-auto grid lg:grid-cols-2 gap-20">
        <FadeInSection className="space-y-12">
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-light">مركز التواصل</h2>
            <p className="text-foreground/50 tracking-widest uppercase text-xs">للاستفسارات والطلبات الرسمية</p>
          </div>

          <div className="space-y-6 text-foreground/70 text-lg leading-relaxed font-light">
            <p>
              سواء كانت لديك استفسارات حول القصائد، أو طلبات لإقامة الفعاليات، أو رغبت فقط في إرسال دعواتكم، فنحن نرحب برسالتكم.
            </p>
            <div className="flex flex-col space-y-4 pt-4">
              <a href="mailto:info@salehaldirazi.com" className="flex items-center space-x-4 space-x-reverse text-primary hover:text-primary/80 transition-colors">
                <Mail className="w-5 h-5" />
                <span className="text-sm tracking-widest uppercase">info@salehaldirazi.com</span>
              </a>
            </div>
          </div>

          <div className="pt-8 space-y-4 text-right">
            <span className="text-xs uppercase tracking-[0.3em] text-foreground/40">تواصل عبر الشبكات الاجتماعية</span>
            <div className="flex items-center space-x-6 space-x-reverse">
              {[Instagram, Youtube, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="p-4 rounded-full border border-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={200}>
          <form className="space-y-6 bg-card p-10 rounded-2xl border border-primary/5 shadow-xl text-right">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-foreground/40 mr-1">الاسم الكامل</label>
                <Input className="bg-background/50 border-primary/10 focus:border-primary rounded-lg h-12 text-right" dir="rtl" />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-foreground/40 mr-1">البريد الإلكتروني</label>
                <Input type="email" className="bg-background/50 border-primary/10 focus:border-primary rounded-lg h-12 text-right" dir="rtl" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-foreground/40 mr-1">الموضوع</label>
              <Input className="bg-background/50 border-primary/10 focus:border-primary rounded-lg h-12 text-right" dir="rtl" />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-foreground/40 mr-1">الرسالة</label>
              <Textarea className="bg-background/50 border-primary/10 focus:border-primary rounded-lg min-h-[150px] text-right" dir="rtl" />
            </div>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 h-14 rounded-lg tracking-[0.2em] font-medium">
              <Send className="w-4 h-4 ml-2" />
              إرسال الرسالة
            </Button>
          </form>
        </FadeInSection>
      </div>

      <footer className="mt-32 pt-20 border-t border-primary/5 text-center px-6">
        <p className="text-[10px] uppercase tracking-[0.5em] text-foreground/30">
          © 2024 جميع الحقوق محفوظة | صالح الدرازي - أناقة الصفاء
        </p>
      </footer>
    </section>
  );
}
