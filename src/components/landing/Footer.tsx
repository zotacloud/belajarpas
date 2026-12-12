import Link from "next/link";
import { BookOpen, Heart } from "lucide-react";

const footerLinks = [
  { label: "Beranda", href: "/#home" },
  { label: "Tentang", href: "/#about" },
  { label: "Manfaat", href: "/#benefits" },
  { label: "Cara Kerja", href: "/#how-it-works" },
];

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-purple-100 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-10 py-12 md:flex-row">
          {/* Brand */}
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-white">
                <BookOpen size={23} />
              </div>

              <span className="font-heading text-2xl font-extrabold tracking-tight">
                Belajar<span className="text-primary">Pas.</span>
              </span>
            </Link>

            <p className="mt-5 text-sm leading-relaxed text-muted">
              Platform kuis sederhana untuk membantu pelajar dan mahasiswa
              mengenali preferensi belajar serta mengeksplorasi berbagai metode
              belajar.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-5 font-bold">Navigasi</h3>

            <div className="flex flex-col gap-3">
              {footerLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Information */}
          <div className="max-w-xs">
            <h3 className="mb-5 font-bold">Tentang Kuis</h3>

            <p className="text-sm leading-relaxed text-muted">
              BelajarPas merupakan kuis refleksi sederhana, bukan alat diagnosis
              atau tes psikologi yang tervalidasi.
            </p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-purple-100 py-6 text-center text-sm text-muted md:flex-row">
          <p>© 2026 BelajarPas. All rights reserved.</p>

          <p className="flex items-center gap-2">
            Dibuat dengan
            <Heart size={15} className="fill-primary text-primary" />
            untuk semangat belajar.
          </p>
        </div>
      </div>
    </footer>
  );
}
