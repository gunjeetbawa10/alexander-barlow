"use client";

import React, { useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const PLATES = [
  { src: "/images/hero.jpg", label: "01 / ATLANTIC DISPATCH", fx: -280, fy: -140, fr: -13 },
  { src: "/images/editorial.jpg", label: "02 / MEDITERRANEAN DUSK", fx: 280, fy: -120, fr: 11 },
  { src: "/images/editorial.jpg", label: "03 / HOSPITALITY MONOGRAPH", fx: -240, fy: 150, fr: 10 },
  { src: "/images/hero.jpg", label: "04 / CONDÉ NAST ARCHIVE", fx: 260, fy: 140, fr: -12 },
];

function Plate({ p, prog }: { p: (typeof PLATES)[0]; prog: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const x = useTransform(prog, [0.05, 0.52, 0.92], [p.fx, 0, p.fx * 0.25]);
  const y = useTransform(prog, [0.05, 0.52, 0.92], [p.fy, 0, p.fy * 0.2]);
  const rotate = useTransform(prog, [0.05, 0.52, 0.92], [p.fr, 0, -p.fr * 0.3]);
  const scale = useTransform(prog, [0.05, 0.52], [0.76, 1]);
  return (
    <motion.figure style={{ x, y, rotate, scale }} className="bg-white p-2.5 shadow-2xl shadow-black/10">
      <img src={p.src} alt={p.label} className="aspect-[4/3] w-full object-cover" />
      <figcaption className="mt-2.5 text-[10px] uppercase tracking-[0.24em] text-[#181614]/60">{p.label}</figcaption>
    </motion.figure>
  );
}

export default function AlexanderBarlowHome() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", brief: "" });

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: hp } = useScroll({ target: heroRef, offset: ["start start", "end end"] });
  const sh = useSpring(hp, { stiffness: 95, damping: 26 });
  const fw = useTransform(sh, [0, 0.72], ["42vw", "100vw"]);
  const fh = useTransform(sh, [0, 0.72], ["54vh", "100vh"]);
  const sc = useTransform(sh, [0, 1], [1.2, 1]);
  const fade = useTransform(sh, [0, 0.4], [1, 0]);
  const capIn = useTransform(sh, [0.58, 0.85], [0, 1]);

  const scRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: scRef, offset: ["start end", "end start"] });
  const ss = useSpring(sp, { stiffness: 85, damping: 24 });

  return (
    <div className="min-h-screen bg-[#F4EFE7] text-[#181614]">
      <header className="fixed top-0 right-0 left-0 z-50 mix-blend-difference">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-6 text-[11px] uppercase tracking-[0.26em] text-white lg:px-12">
          <a href="#">Alexander Barlow</a>
          <a href="#commission" className="underline underline-offset-4">Commissions</a>
        </div>
      </header>

      <section ref={heroRef} className="relative h-[240vh]">
        <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
          <motion.div style={{ opacity: fade }} className="pointer-events-none absolute top-24 z-20 text-center">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#9E5E36]">LONDON · CONDÉ NAST TRAVELLER CONTRIBUTOR</p>
            <h1 className="font-serif mt-2 text-4xl sm:text-6xl">Alexander Barlow</h1>
          </motion.div>

          <motion.div style={{ width: fw, height: fh }} className="relative z-10 min-w-[300px] overflow-hidden bg-[#181614] shadow-2xl">
            <motion.img style={{ scale: sc }} src="/images/hero.jpg" alt="Editorial travel photograph" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/15" />
            <motion.div style={{ opacity: capIn }} className="absolute right-8 bottom-12 left-8 text-[#F4EFE7] lg:right-14 lg:left-14">
              <p className="text-[10px] uppercase tracking-[0.3em] text-[#E6C59E]">EDITORIAL &amp; TRAVEL STORYTELLING · LICENSING VIA KINTZING</p>
              <p className="font-serif mt-2 text-4xl sm:text-6xl">Places remembered in quiet light.</p>
            </motion.div>
          </motion.div>

          <motion.p style={{ opacity: fade }} className="pointer-events-none absolute bottom-8 text-[10px] uppercase tracking-[0.3em] text-[#181614]/55">
            SCROLL TO EXPAND ARCHIVE ↓
          </motion.p>
        </div>
      </section>

      <section ref={scRef} className="overflow-hidden border-y border-[#181614]/12 bg-[#ECE5D9] py-28 lg:py-40">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#9E5E36]">SELECTED DISPATCHES</p>
          <h2 className="font-serif mt-3 mb-14 text-4xl sm:text-6xl">Editorial &amp; Hospitality Archive</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
            {PLATES.map((p) => <Plate key={p.label} p={p} prog={ss} />)}
          </div>
        </div>
      </section>

      <section id="commission" className="py-24 lg:py-32">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#9E5E36]">ALEXANDERMBARLOW@GMAIL.COM · @ALEXANDERBARLOW</p>
          <h2 className="font-serif mt-3 text-4xl sm:text-5xl">Editorial Commissions &amp; Licensing</h2>
          {sent ? (
            <p className="font-serif mt-8 border-t border-[#181614] pt-6 text-2xl italic">Thank you, {form.name}. Alexander will reply to {form.email} shortly.</p>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="mt-10 grid gap-8 sm:grid-cols-2">
              <input required type="text" placeholder="Name / Publication" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="border-b border-[#181614]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#9E5E36]" />
              <input required type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="border-b border-[#181614]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#9E5E36]" />
              <input type="text" placeholder="Commission or licensing brief" value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })} className="border-b border-[#181614]/30 bg-transparent pb-3 text-sm outline-none focus:border-[#9E5E36] sm:col-span-2" />
              <button type="submit" className="w-fit border border-[#181614] bg-[#181614] px-10 py-4 text-[11px] uppercase tracking-[0.22em] text-[#F4EFE7] transition hover:bg-transparent hover:text-[#181614]">Send Brief</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
