"use client";

import { useState } from "react";

export default function CopyButton({
  text,
  label = "Copy",
}: {
  text: string;
  label?: string;
}) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-live="polite"
      className="shrink-0 rounded-full border-[1.5px] border-navy px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-navy transition-colors duration-200 hover:bg-navy hover:text-white"
    >
      {state === "copied" ? "Copied ✓" : state === "failed" ? "Select & copy" : label}
    </button>
  );
}
