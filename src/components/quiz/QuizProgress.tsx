"use client";

import { motion, useReducedMotion } from "framer-motion";

interface QuizProgressProps {
  currentQuestion: number;
  totalQuestions: number;
}

export default function QuizProgress({
  currentQuestion,
  totalQuestions,
}: QuizProgressProps) {
  const reduceMotion = useReducedMotion();

  const progress = (currentQuestion / totalQuestions) * 100;

  return (
    <div className="mb-8">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-semibold text-primary">
          Pertanyaan {currentQuestion} dari {totalQuestions}
        </p>

        <span className="rounded-full bg-primary-light px-3 py-1 text-sm font-bold text-primary">
          {progress.toLocaleString("id-ID")}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-label="Posisi pertanyaan"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="h-3 overflow-hidden rounded-full bg-primary-light"
      >
        <motion.div
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{
            duration: reduceMotion ? 0 : 0.4,
            ease: "easeOut",
          }}
          className="h-full rounded-full bg-primary"
        />
      </div>
    </div>
  );
}
