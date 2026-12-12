"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle2,
  Eye,
  Headphones,
  Hand,
  Star,
  Lightbulb,
} from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
        {/* Left Content */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
            <Sparkles size={16} />
            Kenali Cara Belajarmu
          </div>

          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            Belajar lebih pas dengan{" "}
            <span className="text-primary">caramu sendiri.</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
            Masih bingung mencari cara belajar yang nyaman? Kenali preferensi
            belajarmu melalui 8 pertanyaan sederhana dan temukan tips belajar
            yang bisa kamu coba.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/quiz"
              className="inline-flex items-center justify-center gap-3 rounded-2xl bg-primary px-7 py-4 font-semibold text-white shadow-lg shadow-purple-200 transition-colors hover:bg-violet-700"
            >
              Mulai Kuis Gratis
              <ArrowRight size={20} />
            </Link>

            <Link
              href="/#how-it-works"
              className="inline-flex items-center justify-center rounded-2xl border border-purple-200 px-6 py-4 font-semibold text-foreground transition-colors hover:bg-primary-light"
            >
              Cara Kerja
            </Link>
          </div>

          {/* Quick Information */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
            <div className="flex items-center gap-2">
              <Clock size={17} className="text-primary" />
              Sekitar 2–3 menit
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-primary" />
              Gratis
            </div>

            <div className="flex items-center gap-2">
              <CheckCircle2 size={17} className="text-primary" />
              Tanpa login
            </div>
          </div>
        </motion.div>

        {/* Right Illustration */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex min-h-[430px] items-center justify-center lg:min-h-[520px]"
        >
          {/* Background Decoration */}
          <div className="absolute h-[85%] w-[90%] rounded-full bg-primary-light" />

          <div className="absolute h-[65%] w-[70%] rounded-full bg-secondary/40" />

          <Sparkles
            size={38}
            className="absolute left-3 top-8 text-primary/50"
          />

          <Star
            size={30}
            className="absolute bottom-8 right-5 fill-accent text-accent"
          />

          {/* Main Quiz Preview */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, -8, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="relative z-10 w-[82%] max-w-[360px] rotate-[-4deg] rounded-[28px] border border-purple-100 bg-white p-5 shadow-2xl shadow-purple-200/70 sm:p-7"
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-primary">
                Pertanyaan 3 dari 8
              </span>

              <span className="rounded-full bg-primary-light px-3 py-1 text-xs font-bold text-primary">
                37,5%
              </span>
            </div>

            {/* Progress Bar */}
            <div className="mb-6 h-2.5 overflow-hidden rounded-full bg-primary-light">
              <div className="h-full w-[37.5%] rounded-full bg-primary" />
            </div>

            <h2 className="mb-2 text-xl font-extrabold">
              Bagaimana kamu suka belajar?
            </h2>

            <p className="mb-5 text-sm text-muted">
              Pilih yang paling sesuai denganmu.
            </p>

            {/* Preview Answers */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-xl border-2 border-primary bg-primary-light p-3">
                <div className="rounded-lg bg-white p-2 text-primary">
                  <Eye size={19} />
                </div>

                <span className="flex-1 text-sm font-semibold">
                  Melihat gambar
                </span>

                <CheckCircle2 size={18} className="text-primary" />
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-3">
                <div className="rounded-lg bg-amber-100 p-2 text-amber-600">
                  <Headphones size={19} />
                </div>

                <span className="text-sm font-medium">Mendengarkan</span>
              </div>

              <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-3">
                <div className="rounded-lg bg-emerald-100 p-2 text-emerald-600">
                  <Hand size={19} />
                </div>

                <span className="text-sm font-medium">Mencoba langsung</span>
              </div>
            </div>

            <div className="mt-5 rounded-xl bg-primary py-3 text-center text-sm font-semibold text-white">
              Selanjutnya
            </div>
          </motion.div>

          {/* Floating Card 1 */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, -10, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-0 top-0 z-20 flex items-center gap-2 rounded-2xl border border-amber-100 bg-white p-3 shadow-lg sm:gap-3 sm:p-4"
          >
            <div className="rounded-xl bg-amber-100 p-2 text-amber-600">
              <Star size={20} />
            </div>

            <div>
              <p className="text-sm font-bold">8 Pertanyaan</p>
              <p className="text-xs text-muted">Mudah dan singkat</p>
            </div>
          </motion.div>

          {/* Floating Card 2 */}
          <motion.div
            animate={reduceMotion ? {} : { y: [0, 10, 0] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute bottom-0 left-0 z-20 flex items-center gap-2 rounded-2xl border border-emerald-100 bg-white p-3 shadow-lg sm:gap-3 sm:p-4"
          >
            <div className="rounded-xl bg-emerald-100 p-2 text-emerald-600">
              <Lightbulb size={20} />
            </div>

            <div>
              <p className="text-sm font-bold">Tips Belajar</p>
              <p className="text-xs text-muted">Sesuai preferensimu</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
