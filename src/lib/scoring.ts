import type { LearningStyle, QuizScores, QuizResult } from "@/types/quiz";

export function calculateResult(answers: LearningStyle[]): QuizResult {
  const scores: QuizScores = {
    visual: 0,
    auditory: 0,
    kinesthetic: 0,
  };

  answers.forEach((answer) => {
    scores[answer] += 1;
  });

  const total = answers.length;

  const percentages: QuizScores = {
    visual: total ? (scores.visual / total) * 100 : 0,
    auditory: total ? (scores.auditory / total) * 100 : 0,
    kinesthetic: total ? (scores.kinesthetic / total) * 100 : 0,
  };

  const highestScore = Math.max(
    scores.visual,
    scores.auditory,
    scores.kinesthetic,
  );

  const styles: LearningStyle[] = ["visual", "auditory", "kinesthetic"];

  const dominantStyles = total
    ? styles.filter((style) => scores[style] === highestScore)
    : [];

  return {
    scores,
    percentages,
    dominantStyles,
  };
}
