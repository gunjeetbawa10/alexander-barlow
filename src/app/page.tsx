"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const DISPATCHES = [
  { num: "01", place: "ATLANTIC COAST, IRELAND", pub: "CONDÉ NAST TRAVELLER", src: "/images/hero.jpg" },
  { num: "02", place: "MEDITERRANEAN COURTYARD", pub: "HOSPITALITY COMMISSION", src: "/images/editorial.jpg" },
  { num: "03", place: "WESTERN HIGHLANDS", pub: "KINTZING ARCHIVE", src: "/images/hero.jpg" },
  { num: "04", place: "AUTUMN IN PROVENCE", pub: "EDITORIAL FEATURE", src: "/images/editorial.jpg" },
];

export default function AlexanderBarlowFilmstrip() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", brief: "" });

  // Horizontal Scroll-Driven Travel Filmstrip (Unique to Alexander Barlow!)
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start end", "end start"] });
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const railX = useTransform(smooth, [0, 1], ["4%", "-26%"]);

  return (
    <div className="min-h-screen bg-[#F4EFE7] text-[#181614] selection:bg-[#9E5E36] selection:text-[#F4EFE7]">
      <header className="sticky top-0 z-50 border-b border-[#181614]/12 bg-[#F4EFE7]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-5 text-[11px] uppercase tracking-[0.24em] lg:px-12">
          <a href="#" className="font-medium">Alexander Barlow</a>
          <span className="hidden text-[#181614]/50 md:block">LONDON · CONDÉ NAST TRAVELLER · KINTZING</span>
          <a href="#commission" className="border-b border-[#181614] pb-0.5">Commissions</a>
        </div>
      </header>

      {/* Archival Travel Magazine Cover */}
      <section className="pt-14 pb-20 lg:pt-20">
        <div className="mx-auto max-w-[1440px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9E5E36]">EDITORIAL &amp; TRAVEL PHOTOGRAPHY · LONDON</p>
          <h1 className="font-serif mt-4 max-w-5xl text-[clamp(3.2rem,8vw,7.6rem)] leading-[0.94] font-normal">
            Dispatches from the world&apos;s <span className="italic text-[#9E5E36]">quietest</span> corners.
          </h1>
          <div className="mt-10 grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <img src="/images/hero.jpg" alt="Editorial travel photograph" className="aspect-[16/9] w-full object-cover" />
            </div>
            <div className="border-l border-[#181614]/15 pl-6 lg:col-span-4">
              <p className="text-sm leading-[1.85] text-[#181614]/75">
                London-based editorial photographer contributing to Condé Nast Traveller, represented for commercial licensing by Kintzing. Available worldwide for hospitality, luxury travel, and magazine commissions.
              </p>
              <a href="https://instagram.com/alexanderbarlow" target="_blank" rel="noreferrer" className="mt-6 inline-block text-[11px] uppercase tracking-[0.22em] text-[#9E5E36] underline underline-offset-4">
                @alexanderbarlow
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Scroll-Driven Horizontal Editorial Filmstrip */}
      <section ref={trackRef} className="overflow-hidden border-y border-[#181614]/12 bg-[#EAE2D6] py-24">
        <div className="mx-auto mb-10 max-w-[1440px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9E5E36]">SCROLL-DRIVEN DISPATCH FILMSTRIP</p>
        </div>
        <motion.div style={{ x: railX }} className="flex gap-8 px-6 lg:px-12">
          {DISPATCHES.map((d) => (
            <figure key={d.num} className="w-[78vw] shrink-0 sm:w-[46vw] lg:w-[36vw]">
              <img src={d.src} alt={d.place} className="aspect-[4/3] w-full object-cover shadow-xl" />
              <figcaption className="mt-3 flex justify-between text-[10px] uppercase tracking-[0.22em] text-[#181614]/65">
                <span>{d.num} / {d.place}</span>
                <span className="text-[#9E5E36]">{d.pub}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </section>

      <section id="commission" className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#9E5E36]">ALEXANDERMBARLOW@GMAIL.COM · LONDON</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Editorial Commissions &amp; Licensing</h2>
          {sent ? <p className="font-serif mt-8 border-t border-[#181614] pt-6 text-2xl italic">Thank you, {form.name}. Alexander will reply to {form.email} shortly.</p> : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Name / Publication" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#181614]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#9E5E36]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#181614]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#9E5E36]" />
              <input type="text" placeholder="Destination, dates, or licensing brief" value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })} className="border-b border-[#181614]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#9E5E36] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#181614] bg-[#181614] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F4EFE7] transition hover:bg-transparent hover:text-[#181614]">Send Brief</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
