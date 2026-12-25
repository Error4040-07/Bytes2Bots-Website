"use client";

import { useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./Icons";

/** Copies the contact value; label crossfades through a brief blur. */
export function CopyControl({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const [swapping, setSwapping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      return;
    }
    setSwapping(true);
    timer.current = setTimeout(() => {
      setCopied(true);
      setSwapping(false);
      timer.current = setTimeout(() => setCopied(false), 2000);
    }, 120);
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="btn inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-2 font-mono text-[11px] font-medium tracking-[0.04em] text-muted uppercase hover:border-line-strong hover:text-ink"
      aria-live="polite"
    >
      <span
        className="label-swap inline-flex items-center gap-1.5"
        data-swapping={swapping || undefined}
      >
        {copied ? (
          <>
            <CheckIcon className="h-3.5 w-3.5 text-accent" />
            Copied
          </>
        ) : (
          <>
            <CopyIcon />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
