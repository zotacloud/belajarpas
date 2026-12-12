"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Compass, Lightbulb, Zap, Gift, Heart } from "lucide-react";

const benefits = [
  {
    title: "Kenali preferensimu",
    description:
      "Eksplorasi kebiasaan belajar dan cara memahami informasi yang kamu sukai.",
    icon: Compass,
    color: "bg-violet-100 text-violet-600",
  },
  {
    title: "Tips belajar yang praktis",
    description:
      "Dapatkan rekomendasi aktivitas belajar yang bisa kamu coba sehari-hari.",
    icon: Lightbulb,
    color: "bg-amber-100 text-amber-600",
  },
  {
    title: "Cepat dan mudah",
    description: "Cukup jawab 8 pertanyaan sederhana tanpa proses yang rumit.",
    icon: Zap,
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    title: "Gratis untuk semua",
    description: "Bisa digunakan tanpa biaya dan tanpa perlu membuat akun.",
    icon: Gift,
    color: "bg-pink-100 text-pink-600",
  },
];

export default function Benefits() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="benefits" className="scroll-mt-24 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative overflow-hidden rounded-[32px] bg-primary-light px-6 py-14 md:px-12 lg:px-16 lg:py-20">
          {/* Background Decorations */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-secondary/30" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-white/40" />

          <div className="relative z-10">
            {/* Section Heading */}
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-primary">
                <Heart size={16} />
                Manfaat BelajarPas
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight md:text-5xl">
                Kenapa harus <span className="text-primary">BelajarPas?</span>
              </h2>

              <p className="mt-5 leading-relaxed text-muted md:text-lg">
                Mengenali kebiasaan belajar bisa menjadi langkah awal untuk
                mengeksplorasi cara belajar yang lebih nyaman.
              </p>
            </div>

            {/* Benefits Cards */}
            <div className="grid gap-5 sm:grid-cols-2">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <motion.article
                    key={benefit.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.5,
                      delay: reduceMotion ? 0 : index * 0.1,
                    }}
                    className="flex flex-col gap-5 rounded-2xl border border-white bg-white p-6 shadow-sm lg:flex-row lg:p-8"
                  >
                    <div
                      className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${benefit.color}`}
                    >
                      <Icon size={26} />
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold">
                        {benefit.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-muted md:text-base">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
