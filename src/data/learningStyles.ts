import type { LearningStyle } from "@/types/quiz";

interface LearningStyleInfo {
  title: string;
  description: string;
  tips: string[];
  color: string;
  background: string;
  border: string;
  barColor: string;
}

export const learningStyles: Record<LearningStyle, LearningStyleInfo> = {
  visual: {
    title: "Visual",
    description:
      "Kamu cenderung menyukai informasi yang disajikan melalui gambar, diagram, ilustrasi, dan catatan visual.",

    tips: [
      "Gunakan mind map untuk merangkum materi.",
      "Manfaatkan diagram, infografis, dan ilustrasi.",
      "Buat catatan dengan warna yang terorganisir.",
      "Coba menggambar konsep dari ingatanmu.",
    ],

    color: "text-violet-600",
    background: "bg-violet-50",
    border: "border-violet-100",
    barColor: "bg-violet-600",
  },

  auditory: {
    title: "Auditori",
    description:
      "Kamu cenderung menikmati proses belajar melalui penjelasan lisan, diskusi, dan berbagai media audio.",

    tips: [
      "Coba mendengarkan podcast edukasi.",
      "Jelaskan kembali materi dengan kata-katamu sendiri.",
      "Diskusikan materi bersama teman.",
      "Gunakan rekaman suara untuk meninjau materi.",
    ],

    color: "text-amber-600",
    background: "bg-amber-50",
    border: "border-amber-100",
    barColor: "bg-amber-500",
  },

  kinesthetic: {
    title: "Kinestetik",
    description:
      "Kamu cenderung menikmati proses belajar melalui pengalaman langsung, latihan, dan aktivitas praktik.",

    tips: [
      "Pelajari materi melalui latihan dan praktik.",
      "Coba membuat proyek kecil dari materi yang dipelajari.",
      "Gunakan simulasi atau eksperimen yang sesuai.",
      "Uji pemahaman dengan mengerjakan latihan soal.",
    ],

    color: "text-emerald-600",
    background: "bg-emerald-50",
    border: "border-emerald-100",
    barColor: "bg-emerald-500",
  },
};
