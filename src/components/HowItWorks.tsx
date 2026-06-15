"use client";

import { motion } from "framer-motion";

const steps = [
  {
    num: "1",
    title: "Sign up & get your router key",
    desc: "Create a free account in 30 seconds. You receive a unique kr-xxxxx key — the only key your app needs.",
  },
  {
    num: "2",
    title: "Add your provider keys",
    desc: "Paste API keys from OpenAI, Anthropic, Gemini, or any supported provider. Set the priority order for failover.",
  },
  {
    num: "3",
    title: "Change one line, ship",
    desc: "Point your SDK's baseURL to KeyRouter's proxy. That's the entire integration. Failover is automatic from here.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 px-6 bg-surface border-y border-border">
      <div className="max-w-[1080px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="mb-12"
        >
          <p className="text-[13px] font-semibold text-accent mb-2">How it works</p>
          <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.15]">
            Set up in 2 minutes
          </h2>
          <p className="text-[14px] text-muted mt-2">No infrastructure to deploy. No SDK to install.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.3 }}
            >
              <div className="w-7 h-7 rounded-full bg-accent text-white text-[12px] font-bold flex items-center justify-center mb-3">
                {s.num}
              </div>
              <h3 className="font-semibold text-[14px] mb-1.5 tracking-[-0.01em]">{s.title}</h3>
              <p className="text-[13px] text-muted leading-[1.65]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
