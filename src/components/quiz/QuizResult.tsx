"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  Trophy,
  Eye,
  Headphones,
  Hand,
  Lightbulb,
  CheckCircle2,
  RotateCcw,
  Home,
  Info,
  BarChart3,
  Sparkles,
} from "lucide-react";

import { learningStyles } from "@/data/learningStyles";

import type { LearningStyle, QuizResult as QuizResultData } from "@/types/quiz";

interface QuizResultProps {
  name: string;
  result: QuizResultData;
  onRestart: () => void;
}

const categories: LearningStyle[] = ["visual", "auditory", "kinesthetic"];

const icons = {
  visual: Eye,
  auditory: Headphones,
  kinesthetic: Hand,
};

export default function QuizResult({
  name,
  result,
  onRestart,
}: QuizResultProps) {
  const reduceMotion = useReducedMotion();

  const dominantTitle = result.dominantStyles
    .map((style) => learningStyles[style].title)
    .join(" & ");

  const isMixed = result.dominantStyles.length > 1;

  const totalAnswers = Object.values(result.scores).reduce(
    (total, score) => total + score,
    0,
  );

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.5 }}
      className="space-y-6"
    >
      {/* Result Heading */}
      <div className="mb-10 text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-[28px] bg-primary-light text-primary">
          <Trophy size={46} />
        </div>

        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-xs font-bold text-primary">
          <Sparkles size={15} />
          Kuis Berhasil Diselesaikan
        </div>

        <h1 className="break-words text-3xl font-extrabold md:text-4xl">
          Halo, {name}!
        </h1>

        <p className="mt-3 leading-relaxed text-muted">
          Berikut hasil preferensi belajar berdasarkan jawaban yang kamu pilih.
        </p>
      </div>

      {/* Dominant Result */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-violet-600 to-purple-800 p-7 text-white shadow-lg md:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10" />

        <div className="relative">
          <div className="flex flex-wrap gap-3">
            {result.dominantStyles.map((style) => {
              const Icon = icons[style];

              return (
                <div
                  key={style}
                  className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20"
                >
                  <Icon size={28} />
                </div>
              );
            })}
          </div>

          <p className="mt-6 text-sm font-medium text-purple-200">
            {isMixed
              ? "Preferensi Belajar Gabungan"
              : "Preferensi Belajar Dominan"}
          </p>

          <h2 className="mt-2 text-4xl font-extrabold md:text-5xl">
            {dominantTitle}
          </h2>

          <p className="mt-5 max-w-xl leading-relaxed text-purple-100">
            {isMixed
              ? "Jawabanmu menunjukkan beberapa preferensi dengan skor yang sama. Kamu bisa mencoba menggabungkan berbagai metode belajar."
              : learningStyles[result.dominantStyles[0]].description}
          </p>
        </div>
      </div>

      {/* Score Distribution */}
      <section className="rounded-[28px] border border-purple-100 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-primary">
            <BarChart3 size={25} />
          </div>

          <div>
            <h2 className="text-xl font-extrabold">Distribusi Jawaban</h2>

            <p className="text-sm text-muted">
              Berdasarkan {totalAnswers} jawabanmu
            </p>
          </div>
        </div>

        <div className="space-y-7">
          {categories.map((style, index) => {
            const info = learningStyles[style];
            const Icon = icons[style];
            const percentage = result.percentages[style];

            return (
              <div key={style}>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${info.background} ${info.color}`}
                    >
                      <Icon size={21} />
                    </div>

                    <div>
                      <p className="font-semibold">{info.title}</p>

                      <p className="text-xs text-muted">
                        {result.scores[style]} dari {totalAnswers} jawaban
                      </p>
                    </div>
                  </div>

                  <span className={`text-lg font-extrabold ${info.color}`}>
                    {percentage.toLocaleString("id-ID")}%
                  </span>
                </div>

                <div
                  role="progressbar"
                  aria-label={`Proporsi jawaban ${info.title}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={percentage}
                  className="h-3 overflow-hidden rounded-full bg-gray-100"
                >
                  <motion.div
                    initial={{
                      width: reduceMotion ? `${percentage}%` : 0,
                    }}
                    animate={{ width: `${percentage}%` }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.8,
                      delay: reduceMotion ? 0 : index * 0.15,
                    }}
                    className={`h-full rounded-full ${info.barColor}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Learning Recommendations */}
      <section className="rounded-[28px] border border-purple-100 bg-white p-6 shadow-sm md:p-8">
        <div className="mb-7 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
            <Lightbulb size={25} />
          </div>

          <div>
            <h2 className="text-xl font-extrabold">Tips Belajar Untukmu</h2>

            <p className="text-sm text-muted">
              Metode yang bisa kamu eksplorasi
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {result.dominantStyles.map((style) => {
            const info = learningStyles[style];

            return (
              <div
                key={style}
                className={`rounded-2xl border p-5 ${info.background} ${info.border}`}
              >
                <h3 className={`mb-4 font-bold ${info.color}`}>
                  Tips {info.title}
                </h3>

                <ul className="space-y-4">
                  {info.tips.map((tip) => (
                    <li key={tip} className="flex items-start gap-3">
                      <CheckCircle2
                        size={19}
                        className={`mt-0.5 shrink-0 ${info.color}`}
                      />

                      <span className="text-sm leading-relaxed">{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 rounded-2xl border border-purple-100 bg-primary-light p-5">
        <Info size={22} className="shrink-0 text-primary" />

        <div className="text-xs leading-relaxed text-muted">
          <p className="mb-1 font-bold text-primary">Perlu diketahui</p>
          Hasil ini menggambarkan preferensi berdasarkan jawabanmu, bukan ukuran
          kecerdasan atau kemampuan. Kamu tidak harus terpaku pada satu gaya
          belajar. Cobalah berbagai metode sesuai kebutuhan materi.
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid gap-3 sm:grid-cols-2">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-purple-200 bg-white px-5 py-4 text-sm font-semibold transition-colors hover:bg-primary-light"
        >
          <Home size={19} />
          Kembali ke Beranda
        </Link>

        <button
          type="button"
          onClick={onRestart}
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-violet-700"
        >
          <RotateCcw size={19} />
          Ulangi Kuis
        </button>
      </div>
    </motion.div>
  );
}
