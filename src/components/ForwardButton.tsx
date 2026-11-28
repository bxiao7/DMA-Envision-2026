"use client";

import { useState } from "react";
import { content } from "@/config/content";

export function ForwardButton() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    const link = window.location.origin + window.location.pathname;
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = link;
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }
  const t = content.playbook.nextStep;
  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-full border border-white/30 px-7 py-4 font-display text-lg font-semibold text-paper transition hover:border-paper hover:bg-white/10"
    >
      {copied ? t.forwardCopied : t.forwardButton}
    </button>
  );
}
