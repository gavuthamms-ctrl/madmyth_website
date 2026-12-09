"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast rounded-[var(--radius-md)] border border-line bg-ink-900 text-cream-50 shadow-lg",
          description: "text-cream-400",
          actionButton: "bg-signal text-ink-950 rounded-[var(--radius-sm)] font-medium",
          cancelButton: "bg-ink-800 text-cream-50 border border-line rounded-[var(--radius-sm)]",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
