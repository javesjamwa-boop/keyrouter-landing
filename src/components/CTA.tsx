"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="py-20 px-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
        className="max-w-[480px] mx-auto text-center"
      >
        <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.15]">
          Free to start.<br />No credit card.
        </h2>
        <p className="text-[14px] text-muted mt-3 leading-[1.65]">
          KeyRouter is free and open source. Add your own API keys,
          route through our proxy, and stop worrying about rate limits.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href="/dashboard#signup"
            className="inline-flex items-center justify-center bg-accent hover:bg-accent-hover text-white font-semibold text-[14px] px-5 py-[10px] rounded-[6px] transition-colors duration-150 shadow-sm"
          >
            Get started for free →
          </a>
          <a
            href="https://github.com/javesjamwa-boop/keyrouter"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-border text-foreground font-medium text-[14px] px-5 py-[10px] rounded-[6px] hover:bg-surface transition-colors duration-150"
          >
            View on GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}
