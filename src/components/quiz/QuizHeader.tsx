import Link from "next/link";
import { BookOpen, X } from "lucide-react";

export default function QuizHeader() {
  return (
    <header className="border-b border-purple-100 bg-background">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
            <BookOpen size={23} />
          </div>

          <span className="font-heading text-2xl font-extrabold tracking-tight">
            Belajar<span className="text-primary">Pas.</span>
          </span>
        </Link>

        <span className="hidden text-sm font-medium text-muted sm:block">
          Kuis Preferensi Belajar
        </span>

        <Link
          href="/"
          aria-label="Keluar dari kuis"
          className="flex items-center gap-2 rounded-xl border border-purple-100 px-3 py-2 text-sm font-medium text-muted transition-colors hover:bg-primary-light hover:text-primary"
        >
          <X size={20} />
          <span className="hidden sm:inline">Keluar</span>
        </Link>
      </div>
    </header>
  );
}
