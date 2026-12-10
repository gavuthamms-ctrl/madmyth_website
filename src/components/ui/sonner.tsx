"use client";

import { Toaster as Sonner, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: "group toast rounded-md border border-border bg-card text-card-foreground",
          description: "text-muted-foreground",
          actionButton: "bg-signal text-ink-950 rounded-sm font-medium",
          cancelButton: "bg-secondary text-secondary-foreground border border-border rounded-sm",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
