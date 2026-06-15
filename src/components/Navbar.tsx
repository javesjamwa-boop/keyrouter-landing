"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-sm border-b border-border"
    >
      <nav className="max-w-[1080px] mx-auto px-6 h-[52px] flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-[22px] h-[22px] bg-accent rounded flex items-center justify-center">
            <span className="text-white text-[11px] font-bold leading-none">K</span>
          </div>
          <span className="font-semibold text-[14px] tracking-[-0.01em]">KeyRouter</span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-[13px] text-muted font-medium">
          <a href="#features" className="hover:text-foreground transition-colors duration-150">Features</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors duration-150">How it works</a>
          <a href="#integration" className="hover:text-foreground transition-colors duration-150">Integration</a>
          <a
            href="https://github.com/javesjamwa-boop/keyrouter"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground transition-colors duration-150"
          >
            GitHub
          </a>
        </div>

        <div className="hidden md:flex items-center gap-4">
          <a href="/dashboard" className="text-[13px] font-medium text-muted hover:text-foreground transition-colors duration-150">
            Log in
          </a>
          <a
            href="/dashboard#signup"
            className="text-[13px] font-semibold bg-accent text-white px-[14px] py-[6px] rounded-[6px] hover:bg-accent-hover transition-colors duration-150"
          >
            Get started
          </a>
        </div>

        <button onClick={() => setOpen(!open)} className="md:hidden p-1" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-border bg-white px-6 py-4 flex flex-col gap-2 text-[14px]">
          <a href="#features" className="text-muted py-1.5 font-medium">Features</a>
          <a href="#how-it-works" className="text-muted py-1.5 font-medium">How it works</a>
          <a href="#integration" className="text-muted py-1.5 font-medium">Integration</a>
          <a href="/dashboard#signup" className="bg-accent text-white text-center py-2 rounded-[6px] mt-2 font-semibold text-[13px]">
            Get started
          </a>
        </div>
      )}
    </motion.header>
  );
}
