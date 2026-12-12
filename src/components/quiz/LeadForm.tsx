"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  CheckCircle2,
  UserRound,
  Mail,
  ArrowRight,
  ShieldCheck,
  ArrowLeft,
} from "lucide-react";

import type { LeadData } from "@/types/quiz";

interface LeadFormProps {
  onSubmit: (data: LeadData) => void;
  onBack: () => void;
}

export default function LeadForm({ onSubmit, onBack }: LeadFormProps) {
  const reduceMotion = useReducedMotion();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError("Nama minimal terdiri dari 2 karakter.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError("Masukkan format email yang valid.");
      return;
    }

    setError("");

    onSubmit({
      name: name.trim(),
      email: email.trim(),
    });
  }

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.4 }}
      className="rounded-[28px] border border-purple-100 bg-white p-6 shadow-xl shadow-purple-100/50 md:p-10"
    >
      {/* Heading */}
      <div className="mb-8 text-center">
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 size={42} />
        </div>

        <span className="inline-flex rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-600">
          8 dari 8 pertanyaan selesai
        </span>

        <h1 className="mt-5 text-3xl font-extrabold md:text-4xl">
          Hasilmu sudah siap!
        </h1>

        <p className="mx-auto mt-4 max-w-md leading-relaxed text-muted">
          Satu langkah lagi untuk mengetahui preferensi belajarmu dan menemukan
          tips yang bisa kamu coba.
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="name" className="mb-2 block text-sm font-semibold">
            Nama
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-purple-100">
            <UserRound size={20} className="shrink-0 text-muted" />

            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError("");
              }}
              placeholder="Contoh: Budi"
              maxLength={60}
              autoComplete="off"
              required
              className="w-full bg-transparent py-4 text-sm outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-semibold">
            Email
          </label>

          <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 focus-within:border-primary focus-within:ring-2 focus-within:ring-purple-100">
            <Mail size={20} className="shrink-0 text-muted" />

            <input
              id="email"
              type="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              placeholder="budi@example.com"
              maxLength={120}
              autoComplete="off"
              required
              className="w-full bg-transparent py-4 text-sm outline-none"
            />
          </div>
        </div>

        {error && (
          <p
            role="alert"
            className="rounded-xl bg-red-50 p-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {/* Privacy Information */}
        <div className="flex items-start gap-3 rounded-xl bg-primary-light p-4">
          <ShieldCheck size={22} className="shrink-0 text-primary" />

          <p className="text-xs leading-relaxed text-muted">
            BelajarPas merupakan aplikasi simulasi. Gunakan nama dan email
            dummy. Data tidak dikirim ke server atau disimpan dalam database.
          </p>
        </div>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-3 rounded-xl bg-primary px-6 py-4 font-bold text-white transition-colors hover:bg-violet-700"
        >
          Lihat Hasil Saya
          <ArrowRight size={20} />
        </button>

        <button
          type="button"
          onClick={onBack}
          className="mx-auto flex items-center gap-2 text-sm font-medium text-muted hover:text-primary"
        >
          <ArrowLeft size={16} />
          Kembali ke Pertanyaan
        </button>
      </form>
    </motion.div>
  );
}
