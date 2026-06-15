"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const tabs = [
  {
    id: "js",
    label: "JavaScript",
    code: `import OpenAI from "openai";

const client = new OpenAI({
  baseURL: "https://keyrouter.dev/v1/openai",
  apiKey:  "kr-a1b2c3d4e5f6",
});

const res = await client.chat.completions.create({
  model: "gpt-4o",
  messages: [{ role: "user", content: "Hello!" }],
});

// If your key hits 429, KeyRouter retries
// with the next key. You get a clean 200.`,
  },
  {
    id: "py",
    label: "Python",
    code: `from openai import OpenAI

client = OpenAI(
    base_url="https://keyrouter.dev/v1/openai",
    api_key="kr-a1b2c3d4e5f6",
)

res = client.chat.completions.create(
    model="gpt-4o",
    messages=[{"role": "user", "content": "Hello!"}],
)`,
  },
  {
    id: "curl",
    label: "cURL",
    code: `curl https://keyrouter.dev/v1/openai/chat/completions \\
  -H "Authorization: Bearer kr-a1b2c3d4e5f6" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "Hello!"}
    ]
  }'`,
  },
];

export default function CodeExample() {
  const [active, setActive] = useState("js");
  const tab = tabs.find((t) => t.id === active)!;

  return (
    <section id="integration" className="py-20 px-6 bg-surface border-y border-border">
      <div className="max-w-[640px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3 }}
          className="text-center mb-10"
        >
          <p className="text-[13px] font-semibold text-accent mb-2">Integration</p>
          <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.15]">
            Drop-in replacement
          </h2>
          <p className="text-[14px] text-muted mt-2">
            Change one line. Your existing SDK calls just work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: 0.06 }}
        >
          <div className="bg-code-bg rounded-xl overflow-hidden shadow-lg shadow-black/5 ring-1 ring-white/[0.05]">
            <div className="flex items-center justify-between px-4 py-[9px] border-b border-white/[0.06]">
              <div className="flex items-center gap-[6px]">
                <div className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]" />
                <div className="w-[10px] h-[10px] rounded-full bg-[#febc2e]" />
                <div className="w-[10px] h-[10px] rounded-full bg-[#28c840]" />
              </div>
              <div className="flex">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActive(t.id)}
                    className={`px-2.5 py-1 text-[11px] font-medium rounded transition-colors duration-100 ${
                      active === t.id
                        ? "bg-white/10 text-white/80"
                        : "text-white/25 hover:text-white/45"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <pre className="p-5 text-[12.5px] leading-[1.7] font-mono text-[#abb2bf] overflow-x-auto">
              <code>{tab.code}</code>
            </pre>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
