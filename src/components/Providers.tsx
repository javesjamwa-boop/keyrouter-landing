"use client";

import { motion } from "framer-motion";

const providers = [
  "OpenAI",
  "Anthropic",
  "Google Gemini",
  "Mistral",
  "Groq",
  "Qwen",
  "DeepSeek",
];

export default function Providers() {
  return (
    <section className="py-10 border-y border-border">
      <div className="max-w-[1080px] mx-auto px-6">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-x-7 gap-y-2"
        >
          <span className="text-[11px] text-muted/50 uppercase tracking-[0.08em] font-semibold">
            Works with
          </span>
          {providers.map((name, i) => (
            <motion.span
              key={name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="text-[13px] font-semibold text-muted/70 hover:text-foreground transition-colors duration-150 cursor-default"
            >
              {name}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
