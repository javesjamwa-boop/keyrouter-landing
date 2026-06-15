"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const timeline = [
  {
    keys: [
      { id: "sk-proj-A...x4f", status: "active" as const },
      { id: "sk-proj-B...m2k", status: "idle" as const },
      { id: "sk-proj-C...p7r", status: "idle" as const },
    ],
    event: "→ Request routed to sk-proj-A...x4f",
    badge: "200",
    badgeClass: "bg-emerald-50 text-emerald-600 ring-emerald-200",
  },
  {
    keys: [
      { id: "sk-proj-A...x4f", status: "error" as const },
      { id: "sk-proj-B...m2k", status: "idle" as const },
      { id: "sk-proj-C...p7r", status: "idle" as const },
    ],
    event: "✕ sk-proj-A...x4f hit rate limit",
    badge: "429",
    badgeClass: "bg-red-50 text-red-500 ring-red-200",
  },
  {
    keys: [
      { id: "sk-proj-A...x4f", status: "error" as const },
      { id: "sk-proj-B...m2k", status: "active" as const },
      { id: "sk-proj-C...p7r", status: "idle" as const },
    ],
    event: "↻ Failover to sk-proj-B...m2k — success",
    badge: "200",
    badgeClass: "bg-emerald-50 text-emerald-600 ring-emerald-200",
  },
];

export default function FailoverDemo() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setStep((s) => (s + 1) % timeline.length), 2400);
    return () => clearInterval(t);
  }, []);

  const current = timeline[step];

  return (
    <section className="py-20 px-6">
      <div className="max-w-[1080px] mx-auto grid lg:grid-cols-2 gap-14 items-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
        >
          <p className="text-[13px] font-semibold text-accent mb-2">Automatic failover</p>
          <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.15]">
            429 errors?<br />Not your problem.
          </h2>
          <p className="text-[14px] text-muted mt-3 leading-[1.65] max-w-[400px]">
            When your primary key is rate limited, KeyRouter retries with the next key
            in your priority list — within the same request. Your application never sees the error.
          </p>
          <ul className="mt-5 space-y-2">
            {[
              "Detects 429 and quota errors",
              "Retries with next priority key",
              "App receives a clean 200",
              "Every failover is logged",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[13px] text-muted">
                <svg className="w-[13px] h-[13px] text-emerald-500 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.08 }}
        >
          <div className="border border-border rounded-xl p-5 bg-white shadow-sm">
            <div className="flex items-center justify-between mb-3.5">
              <span className="text-[11px] font-semibold text-muted/60 uppercase tracking-[0.06em]">
                Live Demo
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={step}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className={`text-[11px] font-bold font-mono px-2 py-0.5 rounded-full ring-1 ${current.badgeClass}`}
                >
                  {current.badge}
                </motion.span>
              </AnimatePresence>
            </div>

            <div className="space-y-1.5 mb-3.5">
              {current.keys.map((k) => (
                <motion.div
                  key={k.id}
                  layout
                  className={`flex items-center justify-between px-3 py-[9px] rounded-lg border text-[12px] font-mono transition-colors duration-200 ${
                    k.status === "active"
                      ? "border-emerald-200 bg-emerald-50/50"
                      : k.status === "error"
                      ? "border-red-200 bg-red-50/50"
                      : "border-border bg-surface"
                  }`}
                >
                  <span>{k.id}</span>
                  <span
                    className={`text-[10px] font-sans font-semibold uppercase tracking-wide ${
                      k.status === "active"
                        ? "text-emerald-600"
                        : k.status === "error"
                        ? "text-red-500"
                        : "text-muted/40"
                    }`}
                  >
                    {k.status === "active" ? "active" : k.status === "error" ? "429" : "standby"}
                  </span>
                </motion.div>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                className="bg-code-bg text-[#888] text-[11px] font-mono px-3 py-2 rounded-lg"
              >
                {current.event}
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-1 mt-4">
              {timeline.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStep(i)}
                  className={`h-[4px] rounded-full transition-all duration-200 ${
                    i === step ? "w-5 bg-accent" : "w-[6px] bg-border"
                  }`}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
