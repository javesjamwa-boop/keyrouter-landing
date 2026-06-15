"use client";

import { motion } from "framer-motion";

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, delay, ease: "easeOut" as const },
});

export default function Hero() {
  return (
    <section className="pt-[120px] pb-20 px-6">
      <div className="max-w-[680px] mx-auto text-center">
        <motion.div {...fade(0)}>
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-3 py-[5px] text-[12px] text-muted font-medium mb-7">
            <span className="w-[6px] h-[6px] rounded-full bg-emerald-500" />
            Open source · 7 providers supported
          </div>
        </motion.div>

        <motion.h1
          {...fade(0.04)}
          className="text-[42px] sm:text-[52px] font-bold tracking-[-0.035em] leading-[1.08] text-foreground"
        >
          Your AI keys.
          <br />
          <span className="text-accent">One endpoint.</span>
          <br />
          Zero downtime.
        </motion.h1>

        <motion.p
          {...fade(0.08)}
          className="mt-5 text-[16px] sm:text-[17px] text-muted leading-[1.6] max-w-[500px] mx-auto"
        >
          Route requests to OpenAI, Anthropic, Gemini, and 4 more through
          a single URL. When a key hits its limit, KeyRouter fails over
          instantly.
        </motion.p>

        <motion.div
          {...fade(0.12)}
          className="mt-7 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href="/dashboard#signup"
            className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white font-semibold text-[14px] px-5 py-[10px] rounded-[6px] transition-colors duration-150 shadow-sm"
          >
            Start for free →
          </a>
          <a
            href="#how-it-works"
            className="inline-flex items-center justify-center border border-border hover:border-muted/30 text-foreground font-medium text-[14px] px-5 py-[10px] rounded-[6px] transition-colors duration-150"
          >
            How it works
          </a>
        </motion.div>

        <motion.div {...fade(0.16)} className="flex items-center justify-center gap-5 mt-7 text-[12px] text-muted font-medium">
          <span className="flex items-center gap-1.5">
            <svg className="w-[14px] h-[14px] text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>
            No markup
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-[14px] h-[14px] text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>
            OpenAI compatible
          </span>
          <span className="flex items-center gap-1.5">
            <svg className="w-[14px] h-[14px] text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 13l4 4L19 7" /></svg>
            Keys encrypted
          </span>
        </motion.div>
      </div>

      {/* Code preview */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
        className="max-w-[600px] mx-auto mt-14"
      >
        <div className="bg-code-bg rounded-xl overflow-hidden shadow-2xl shadow-black/8 ring-1 ring-white/[0.05]">
          <div className="flex items-center gap-[6px] px-4 py-[10px] border-b border-white/[0.06]">
            <div className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
            <div className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
            <div className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
            <span className="ml-2 text-[11px] text-white/25 font-mono">app.ts</span>
          </div>
          <pre className="px-5 py-4 text-[13px] leading-[1.75] font-mono overflow-x-auto">
            <code>
              <span className="text-[#c678dd]">const</span>
              <span className="text-[#abb2bf]">{" client "}</span>
              <span className="text-[#56b6c2]">=</span>
              <span className="text-[#c678dd]">{" new "}</span>
              <span className="text-[#e5c07b]">OpenAI</span>
              <span className="text-[#abb2bf]">{"({"}</span>
              {"\n"}
              <span className="text-[#e06c75]">{"  baseURL"}</span>
              <span className="text-[#abb2bf]">{": "}</span>
              <span className="text-[#98c379]">{'"https://keyrouter.dev/v1/openai"'}</span>
              <span className="text-[#abb2bf]">{","}</span>
              {"\n"}
              <span className="text-[#e06c75]">{"  apiKey"}</span>
              <span className="text-[#abb2bf]">{":  "}</span>
              <span className="text-[#98c379]">{'"kr-a1b2c3d4e5f6"'}</span>
              {"\n"}
              <span className="text-[#abb2bf]">{"});"}</span>
              {"\n\n"}
              <span className="text-[#5c6370]">{"// That's it. Failover is automatic."}</span>
            </code>
          </pre>
        </div>
      </motion.div>
    </section>
  );
}
