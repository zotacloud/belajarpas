"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Lightbulb,
} from "lucide-react";

import type { Question } from "@/types/quiz";

interface QuestionCardProps {
  question: Question;
  selectedAnswer: string | null;
  isFirstQuestion: boolean;
  isLastQuestion: boolean;
  onSelect: (optionId: string) => void;
  onNext: () => void;
  onPrevious: () => void;
}

const letters = ["A", "B", "C"];

export default function QuestionCard({
  question,
  selectedAnswer,
  isFirstQuestion,
  isLastQuestion,
  onSelect,
  onNext,
  onPrevious,
}: QuestionCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -15 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
      className="rounded-[28px] border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/50 md:p-10"
    >
      {/* Question Heading */}
      <div className="mb-8">
        <span className="text-xs font-bold tracking-widest text-primary">
          PERTANYAAN {String(question.id).padStart(2, "0")}
        </span>

        <h1 className="mt-4 text-2xl font-extrabold leading-tight md:text-3xl">
          {question.text}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">
          Pilih satu jawaban yang paling sesuai denganmu.
        </p>
      </div>

      {/* Answer Options */}
      <div role="group" aria-label="Pilihan jawaban" className="space-y-4">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === option.id;

          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
              className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all md:p-5 ${
                isSelected
                  ? "border-primary bg-primary-light"
                  : "border-gray-100 bg-white hover:border-purple-200 hover:bg-purple-50/50"
              }`}
            >
              <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl font-bold transition-colors ${
                  isSelected
                    ? "bg-primary text-white"
                    : "bg-primary-light text-primary"
                }`}
              >
                {letters[index]}
              </div>

              <span className="flex-1 text-sm font-semibold md:text-base">
                {option.text}
              </span>

              {isSelected ? (
                <CheckCircle2 size={23} className="shrink-0 text-primary" />
              ) : (
                <Circle size={23} className="shrink-0 text-gray-300" />
              )}
            </button>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-purple-100 pt-6">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isFirstQuestion}
          className="inline-flex items-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-muted transition-colors hover:bg-primary-light hover:text-primary disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ArrowLeft size={18} />
          Sebelumnya
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={!selectedAnswer}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-40 md:px-6"
        >
          {isLastQuestion ? "Selesaikan Kuis" : "Selanjutnya"}

          <ArrowRight size={18} />
        </button>
      </div>

      {/* Information */}
      <div className="mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted">
        <Lightbulb size={16} className="shrink-0 text-amber-500" />
        Tidak ada jawaban benar atau salah.
      </div>
    </motion.div>
  );
}
