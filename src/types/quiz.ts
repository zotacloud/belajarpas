export type LearningStyle = "visual" | "auditory" | "kinesthetic";

export interface AnswerOption {
  id: string;
  text: string;
  style: LearningStyle;
}

export interface Question {
  id: number;
  text: string;
  options: AnswerOption[];
}

export interface QuizScores {
  visual: number;
  auditory: number;
  kinesthetic: number;
}

export interface LeadData {
  name: string;
  email: string;
}

export type QuizStage = "questions" | "lead" | "result";

export interface QuizResult {
  scores: QuizScores;
  dominantStyles: LearningStyle[];
  percentages: QuizScores;
}
