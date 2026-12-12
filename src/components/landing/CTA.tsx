"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles, Star, CheckCircle2 } from "lucide-react";

export default function CTA() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="py-12 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: reduceMotion ? 0 : 0.6 }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-violet-600 via-purple-600 to-violet-800 px-6 py-16 text-center text-white md:px-12 lg:py-24"
        >
          {/* Background Decorations */}
          <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10" />

          <div className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-white/10" />

          <Star
            size={48}
            className="absolute right-[12%] top-[15%] hidden rotate-12 fill-yellow-300 text-yellow-300 md:block"
          />

          <Sparkles
            size={44}
            className="absolute bottom-[18%] left-[10%] hidden text-purple-200 md:block"
          />

          {/* Main Content */}
          <div className="relative z-10 mx-auto max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-semibold">
              <Sparkles size={16} />
              Mulai Perjalanan Belajarmu
            </div>

            <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl lg:text-6xl">
              Siap menemukan cara belajar yang{" "}
              <span className="text-yellow-300">lebih pas?</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-relaxed text-purple-100 md:text-lg">
              Luangkan beberapa menit untuk mengenali preferensi belajarmu dan
              menemukan berbagai tips belajar yang bisa kamu coba.
            </p>

            <Link
              href="/quiz"
              className="mt-9 inline-flex items-center justify-center gap-3 rounded-2xl bg-white px-8 py-4 font-bold text-primary shadow-xl transition-colors hover:bg-purple-50"
            >
              Mulai Kuis Gratis
              <ArrowRight size={21} />
            </Link>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-purple-100">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} />8 Pertanyaan
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} />
                Tanpa Login
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} />
                Gratis
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
