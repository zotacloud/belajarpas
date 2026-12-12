"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ClipboardList, UserRound, Trophy, Route } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Jawab Kuis",
    description:
      "Jawab 8 pertanyaan sederhana berdasarkan kebiasaan dan preferensi belajarmu.",
    icon: ClipboardList,
    color: "bg-violet-100 text-violet-600",
  },
  {
    number: "02",
    title: "Isi Formulir",
    description: "Masukkan nama dan email contoh sebelum melihat hasil kuis.",
    icon: UserRound,
    color: "bg-amber-100 text-amber-600",
  },
  {
    number: "03",
    title: "Lihat Hasil",
    description:
      "Temukan preferensi belajarmu beserta tips yang bisa kamu coba sehari-hari.",
    icon: Trophy,
    color: "bg-emerald-100 text-emerald-600",
  },
];

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
            <Route size={16} />
            Mudah dan Praktis
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Kenali cara belajarmu dalam{" "}
            <span className="text-primary">3 langkah.</span>
          </h2>

          <p className="mt-5 leading-relaxed text-muted md:text-lg">
            Tidak perlu proses yang rumit. Cukup ikuti tiga langkah sederhana
            berikut.
          </p>
        </div>

        {/* Steps */}
        <div className="relative grid gap-8 md:grid-cols-3">
          {/* Connecting Line */}
          <div className="absolute left-[16.67%] right-[16.67%] top-12 hidden border-t-2 border-dashed border-purple-200 md:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.article
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative mb-7">
                  <div
                    className={`relative z-10 flex h-24 w-24 items-center justify-center rounded-[28px] border-4 border-background ${step.color}`}
                  >
                    <Icon size={38} />
                  </div>

                  <span className="absolute -right-3 -top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-md">
                    {step.number}
                  </span>
                </div>

                <h3 className="text-2xl font-extrabold">{step.title}</h3>

                <p className="mt-4 max-w-xs leading-relaxed text-muted">
                  {step.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
