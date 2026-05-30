"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(form)
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setError(payload.message || "ไม่สามารถเข้าสู่ระบบได้");
      return;
    }

    router.replace(payload.next || "/admin/pin");
  }

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="film-panel w-full max-w-md rounded-2xl p-8"
      >
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.35em] text-sepia">
            Tinmeaw Foto
          </p>
          <h1 className="mt-4 font-display text-4xl text-paper">
            Admin Login
          </h1>
          <p className="mt-3 text-sm leading-6 text-smoke">
            เข้าสู่ระบบผู้ดูแลก่อนยืนยัน PIN สำหรับการใช้งานด่วน
          </p>
        </div>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-2 block text-sm text-smoke">Username</span>
            <input
              className="w-full rounded-xl border border-sepia/20 bg-black/25 px-4 py-3 text-paper outline-none transition focus:border-sepia"
              autoComplete="username"
              value={form.username}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  username: event.target.value
                }))
              }
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm text-smoke">Password</span>
            <input
              className="w-full rounded-xl border border-sepia/20 bg-black/25 px-4 py-3 text-paper outline-none transition focus:border-sepia"
              type="password"
              autoComplete="current-password"
              value={form.password}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  password: event.target.value
                }))
              }
            />
          </label>

          {error ? <p className="text-sm text-danger">{error}</p> : null}

          <button
            className="w-full rounded-xl bg-sepia px-4 py-3 font-semibold text-film transition hover:bg-[#e3c75f] disabled:cursor-not-allowed disabled:opacity-60"
            type="submit"
            disabled={loading}
          >
            {loading ? "กำลังตรวจสอบ..." : "เข้าสู่ระบบ"}
          </button>
        </form>
      </motion.section>
    </main>
  );
}
