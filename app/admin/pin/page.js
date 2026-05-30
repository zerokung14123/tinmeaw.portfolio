"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

const PIN_LENGTH = 4;
const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "clear", "0", "back"];

export default function AdminPinPage() {
  const router = useRouter();
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const dots = useMemo(
    () =>
      Array.from({ length: PIN_LENGTH }, (_, index) => (
        <span
          key={index}
          className={`h-3 w-3 rounded-full border border-sepia/50 ${
            index < pin.length ? "bg-sepia" : "bg-transparent"
          }`}
        />
      )),
    [pin.length]
  );

  function pressKey(key) {
    setError("");

    if (key === "clear") {
      setPin("");
      return;
    }

    if (key === "back") {
      setPin((current) => current.slice(0, -1));
      return;
    }

    setPin((current) =>
      current.length >= PIN_LENGTH ? current : `${current}${key}`
    );
  }

  async function submitPin() {
    if (pin.length !== PIN_LENGTH || loading) {
      return;
    }

    setLoading(true);
    setError("");

    const response = await fetch("/api/auth/pin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ pin })
    });

    const payload = await response.json();
    setLoading(false);

    if (!response.ok) {
      setPin("");
      setError(payload.message || "PIN ไม่ถูกต้อง");
      return;
    }

    router.replace(payload.next || "/admin/dashboard");
  }

  return (
    <main className="grid min-h-screen place-items-center px-6 py-12">
      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="film-panel w-full max-w-sm rounded-2xl p-8 text-center"
      >
        <p className="text-sm uppercase tracking-[0.35em] text-sepia">
          Quick Access
        </p>
        <h1 className="mt-4 font-display text-4xl text-paper">PIN Login</h1>

        <div className="mt-7 flex justify-center gap-4" aria-label="PIN status">
          {dots}
        </div>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className="h-16 rounded-xl border border-sepia/15 bg-black/25 text-xl font-semibold text-paper transition hover:border-sepia hover:bg-sepia/10 disabled:opacity-50"
              onClick={() => pressKey(key)}
              disabled={loading}
            >
              {key === "clear" ? "C" : key === "back" ? "Del" : key}
            </button>
          ))}
        </div>

        {error ? <p className="mt-5 text-sm text-danger">{error}</p> : null}

        <button
          type="button"
          className="mt-6 w-full rounded-xl bg-sepia px-4 py-3 font-semibold text-film transition hover:bg-[#e3c75f] disabled:cursor-not-allowed disabled:opacity-60"
          disabled={pin.length !== PIN_LENGTH || loading}
          onClick={submitPin}
        >
          {loading ? "กำลังตรวจสอบ..." : "ยืนยัน PIN"}
        </button>
      </motion.section>
    </main>
  );
}
