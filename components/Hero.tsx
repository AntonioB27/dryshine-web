"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section id="hero" ref={ref} className="relative h-screen overflow-hidden flex items-center justify-center text-center">
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-10 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-60"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/40 via-background/70 to-background" />
      <div className="px-6">
        <h1 className="font-heading text-5xl md:text-7xl text-heading">
          Prljavo <span className="text-primary">⚡</span> Blistavo.
        </h1>
        <p className="mt-4 text-lg md:text-xl text-body italic">
          Vidite razliku. Osjetite razliku.
        </p>
        <a
          href="#kontakt"
          className="inline-block mt-8 px-8 py-3 rounded-full bg-primary text-background font-heading tracking-wide
            hover:shadow-[0_0_20px_theme(colors.primary)] transition-shadow"
        >
          Zatraži ponudu
        </a>
      </div>
    </section>
  );
}
