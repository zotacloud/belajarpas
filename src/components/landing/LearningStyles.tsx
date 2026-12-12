"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Eye, Headphones, Hand, Sparkles } from "lucide-react";

const learningStyles = [
  {
    title: "Visual",
    subtitle: "Belajar dengan melihat",
    description:
      "Suka memahami informasi melalui gambar, diagram, warna, dan ilustrasi.",
    examples: ["Mind map", "Infografis", "Catatan visual"],
    icon: Eye,
    iconColor: "text-violet-600",
    iconBackground: "bg-violet-100",
    tagColor: "bg-violet-50 text-violet-700",
    borderColor: "border-violet-100",
  },
  {
    title: "Auditori",
    subtitle: "Belajar dengan mendengar",
    description:
      "Suka memahami informasi melalui penjelasan lisan, suara, dan diskusi.",
    examples: ["Diskusi", "Podcast", "Penjelasan lisan"],
    icon: Headphones,
    iconColor: "text-amber-600",
    iconBackground: "bg-amber-100",
    tagColor: "bg-amber-50 text-amber-700",
    borderColor: "border-amber-100",
  },
  {
    title: "Kinestetik",
    subtitle: "Belajar dengan melakukan",
    description:
      "Suka memahami informasi melalui pengalaman, aktivitas, dan praktik langsung.",
    examples: ["Eksperimen", "Simulasi", "Latihan praktik"],
    icon: Hand,
    iconColor: "text-emerald-600",
    iconBackground: "bg-emerald-100",
    tagColor: "bg-emerald-50 text-emerald-700",
    borderColor: "border-emerald-100",
  },
];

export default function LearningStyles() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Heading */}
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
            <Sparkles size={16} />
            Kenali Preferensimu
          </div>

          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
            Setiap orang punya{" "}
            <span className="text-primary">cara belajar yang berbeda.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-muted md:text-lg">
            Ada yang lebih suka melihat, mendengarkan, atau mencoba langsung.
            Yuk, eksplorasi berbagai cara belajar yang bisa kamu gunakan.
          </p>
        </div>

        {/* Learning Style Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {learningStyles.map((style, index) => {
            const Icon = style.icon;

            return (
              <motion.article
                key={style.title}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  delay: reduceMotion ? 0 : index * 0.15,
                }}
                whileHover={reduceMotion ? undefined : { y: -8 }}
                className={`rounded-3xl border bg-white p-7 shadow-sm transition-shadow hover:shadow-xl ${style.borderColor}`}
              >
                <div
                  className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${style.iconBackground} ${style.iconColor}`}
                >
                  <Icon size={30} />
                </div>

                <h3 className="text-2xl font-extrabold">{style.title}</h3>

                <p className={`mt-2 text-sm font-semibold ${style.iconColor}`}>
                  {style.subtitle}
                </p>

                <p className="mt-4 leading-relaxed text-muted">
                  {style.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {style.examples.map((example) => (
                    <span
                      key={example}
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${style.tagColor}`}
                    >
                      {example}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-muted">
          Setiap orang dapat menggunakan berbagai metode belajar. Preferensi ini
          bukan batasan kemampuan maupun diagnosis psikologis.
        </p>
      </div>
    </section>
  );
}
