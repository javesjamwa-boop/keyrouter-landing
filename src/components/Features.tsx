"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Bring your own keys",
    desc: "Use your existing API keys from any provider. No middleman pricing — you pay what the provider charges, nothing more.",
  },
  {
    title: "Automatic failover",
    desc: "When a key returns 429 or hits its quota, the next key in your priority list takes over. Your app gets a clean 200.",
  },
  {
    title: "Single endpoint",
    desc: "One base URL for all 7 providers. Fully OpenAI SDK compatible — change one line and ship.",
  },
  {
    title: "Request logging",
    desc: "Every request logged with model, tokens, cost estimate, latency, and failover count. Full visibility into your AI spend.",
  },
  {
    title: "Encrypted at rest",
    desc: "API keys stored with encryption in Supabase. Never exposed in logs, API responses, or the dashboard after entry.",
  },
  {
    title: "Priority routing",
    desc: "Control which keys are tried first. Use cheap keys as primary, premium as fallback — you define the logic.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 px-6">
      <div className="max-w-[1080px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="mb-12"
        >
          <p className="text-[13px] font-semibold text-accent mb-2">Features</p>
          <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.15]">
            Everything you need to<br className="hidden sm:block" /> manage your AI keys
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.3 }}
            >
              <h3 className="font-semibold text-[14px] mb-1.5 tracking-[-0.01em]">{f.title}</h3>
              <p className="text-[13px] text-muted leading-[1.65]">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
