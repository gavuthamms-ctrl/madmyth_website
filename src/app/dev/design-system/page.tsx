import { notFound } from "next/navigation";

import { DesignSystemShowcase } from "@/components/dev/design-system-showcase";

export const dynamic = "force-dynamic";

export default function DevDesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <DesignSystemShowcase />;
}
