import type { Question } from "@/types/quiz";

export const questions: Question[] = [
  {
    id: 1,
    text: "Saat mempelajari materi baru, apa yang biasanya kamu sukai?",
    options: [
      {
        id: "1a",
        text: "Melihat gambar atau diagram",
        style: "visual",
      },
      {
        id: "1b",
        text: "Mendengarkan penjelasan",
        style: "auditory",
      },
      {
        id: "1c",
        text: "Mencoba secara langsung",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 2,
    text: "Bagaimana kamu biasanya mengingat informasi penting?",
    options: [
      {
        id: "2a",
        text: "Mengulang informasi dengan suara",
        style: "auditory",
      },
      {
        id: "2b",
        text: "Mempraktikkan informasi tersebut",
        style: "kinesthetic",
      },
      {
        id: "2c",
        text: "Membayangkan gambar atau tulisan",
        style: "visual",
      },
    ],
  },
  {
    id: 3,
    text: "Saat belajar menggunakan aplikasi baru, apa yang kamu lakukan?",
    options: [
      {
        id: "3a",
        text: "Langsung mencoba fitur-fiturnya",
        style: "kinesthetic",
      },
      {
        id: "3b",
        text: "Melihat panduan bergambar",
        style: "visual",
      },
      {
        id: "3c",
        text: "Mendengarkan penjelasan tutorial",
        style: "auditory",
      },
    ],
  },
  {
    id: 4,
    text: "Aktivitas belajar mana yang paling menarik bagimu?",
    options: [
      {
        id: "4a",
        text: "Membuat mind map dan catatan berwarna",
        style: "visual",
      },
      {
        id: "4b",
        text: "Melakukan eksperimen atau simulasi",
        style: "kinesthetic",
      },
      {
        id: "4c",
        text: "Berdiskusi dengan teman",
        style: "auditory",
      },
    ],
  },
  {
    id: 5,
    text: "Saat mempersiapkan ujian, kegiatan apa yang kamu sukai?",
    options: [
      {
        id: "5a",
        text: "Membaca materi dengan suara keras",
        style: "auditory",
      },
      {
        id: "5b",
        text: "Membuat rangkuman visual",
        style: "visual",
      },
      {
        id: "5c",
        text: "Mengerjakan latihan soal",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 6,
    text: "Ketika mempelajari keterampilan baru, kamu lebih suka...",
    options: [
      {
        id: "6a",
        text: "Berlatih dan mencoba sendiri",
        style: "kinesthetic",
      },
      {
        id: "6b",
        text: "Mendengarkan arahan seseorang",
        style: "auditory",
      },
      {
        id: "6c",
        text: "Mengamati contoh dan ilustrasi",
        style: "visual",
      },
    ],
  },
  {
    id: 7,
    text: "Media belajar apa yang paling sering kamu pilih?",
    options: [
      {
        id: "7a",
        text: "Infografis dan diagram",
        style: "visual",
      },
      {
        id: "7b",
        text: "Podcast dan rekaman penjelasan",
        style: "auditory",
      },
      {
        id: "7c",
        text: "Simulasi dan latihan interaktif",
        style: "kinesthetic",
      },
    ],
  },
  {
    id: 8,
    text: "Bagaimana kamu biasanya menjelaskan materi kepada teman?",
    options: [
      {
        id: "8a",
        text: "Memberikan contoh melalui praktik",
        style: "kinesthetic",
      },
      {
        id: "8b",
        text: "Menjelaskan dengan kata-kata",
        style: "auditory",
      },
      {
        id: "8c",
        text: "Menggambar atau membuat sketsa",
        style: "visual",
      },
    ],
  },
];
