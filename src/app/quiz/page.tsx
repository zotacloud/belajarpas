"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence } from "framer-motion";

import QuizHeader from "@/components/quiz/QuizHeader";
import QuizProgress from "@/components/quiz/QuizProgress";
import QuestionCard from "@/components/quiz/QuestionCard";
import LeadForm from "@/components/quiz/LeadForm";
import QuizResult from "@/components/quiz/QuizResult";

import PageTracker from "@/components/tracking/PageTracker";

import { questions } from "@/data/questions";
import { calculateResult } from "@/lib/scoring";
import { trackEvent } from "@/lib/tracking";

import type {
  LearningStyle,
  QuizStage,
  QuizResult as QuizResultData,
  LeadData,
} from "@/types/quiz";

export default function QuizPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [answers, setAnswers] = useState<Record<number, string>>({});

  const [stage, setStage] = useState<QuizStage>("questions");

  const [result, setResult] = useState<QuizResultData | null>(null);

  const [participantName, setParticipantName] = useState("");

  // Prevent duplicate tracking events
  const hasStartedQuiz = useRef(false);
  const hasCompletedQuiz = useRef(false);
  const hasSubmittedLead = useRef(false);
  const hasViewedResult = useRef(false);

  const currentQuestion = questions[currentIndex];

  const selectedAnswer = answers[currentQuestion.id] ?? null;

  const isFirstQuestion = currentIndex === 0;

  const isLastQuestion = currentIndex === questions.length - 1;

  // Track when result is displayed
  useEffect(() => {
    if (stage === "result" && result && !hasViewedResult.current) {
      hasViewedResult.current = true;

      trackEvent("ViewResult", {
        result_displayed: true,
      });
    }
  }, [stage, result]);

  // Save selected answer
  function handleSelect(optionId: string) {
    if (!hasStartedQuiz.current) {
      hasStartedQuiz.current = true;

      trackEvent("StartQuiz", {
        total_questions: questions.length,
      });
    }

    setAnswers((previous) => ({
      ...previous,
      [currentQuestion.id]: optionId,
    }));
  }

  // Move to next question
  function handleNext() {
    if (!selectedAnswer) return;

    if (!isLastQuestion) {
      setCurrentIndex((previous) =>
        Math.min(previous + 1, questions.length - 1),
      );

      return;
    }

    const selectedStyles: LearningStyle[] = [];

    for (const question of questions) {
      const selectedOption = question.options.find(
        (option) => option.id === answers[question.id],
      );

      if (!selectedOption) return;

      selectedStyles.push(selectedOption.style);
    }

    const calculatedResult = calculateResult(selectedStyles);

    setResult(calculatedResult);

    // Track quiz completion
    if (!hasCompletedQuiz.current) {
      hasCompletedQuiz.current = true;

      trackEvent("CompleteQuiz", {
        total_questions: questions.length,
        answered_questions: selectedStyles.length,
      });
    }

    setStage("lead");

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  // Return to previous question
  function handlePrevious() {
    setCurrentIndex((previous) => Math.max(previous - 1, 0));
  }

  // Return from form to last question
  function handleBackToQuestions() {
    setStage("questions");
    setCurrentIndex(questions.length - 1);
    setResult(null);
  }

  // Submit dummy lead form
  function handleLeadSubmit(data: LeadData) {
    if (!result || hasSubmittedLead.current) return;

    hasSubmittedLead.current = true;

    setParticipantName(data.name);

    // Track successful form submission.
    // Name and email are not included.
    trackEvent("Lead", {
      form_completed: true,
      form_type: "quiz_result",
    });

    setStage("result");

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  // Restart quiz
  function handleRestart() {
    setCurrentIndex(0);
    setAnswers({});
    setResult(null);
    setParticipantName("");
    setStage("questions");

    // Reset tracking for the next attempt
    hasStartedQuiz.current = false;
    hasCompletedQuiz.current = false;
    hasSubmittedLead.current = false;
    hasViewedResult.current = false;

    window.scrollTo({
      top: 0,
      behavior: "instant",
    });
  }

  return (
    <div className="min-h-screen bg-background">
      <PageTracker event="ViewContent" />

      <QuizHeader />

      <main className="mx-auto max-w-3xl px-5 py-10 md:px-8 md:py-16">
        {stage === "questions" && (
          <>
            <QuizProgress
              currentQuestion={currentIndex + 1}
              totalQuestions={questions.length}
            />

            <AnimatePresence mode="wait">
              <QuestionCard
                key={currentQuestion.id}
                question={currentQuestion}
                selectedAnswer={selectedAnswer}
                isFirstQuestion={isFirstQuestion}
                isLastQuestion={isLastQuestion}
                onSelect={handleSelect}
                onNext={handleNext}
                onPrevious={handlePrevious}
              />
            </AnimatePresence>
          </>
        )}

        {stage === "lead" && result && (
          <LeadForm
            onSubmit={handleLeadSubmit}
            onBack={handleBackToQuestions}
          />
        )}

        {stage === "result" && result && (
          <QuizResult
            name={participantName}
            result={result}
            onRestart={handleRestart}
          />
        )}

        <p className="mt-8 text-center text-xs leading-relaxed text-muted">
          BelajarPas merupakan kuis refleksi sederhana, bukan tes psikologi yang
          tervalidasi.
        </p>
      </main>
    </div>
  );
}
