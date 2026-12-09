import { notFound } from "next/navigation";

import { DevUiShowcase } from "@/components/layout/dev-ui-showcase";

export const dynamic = "force-dynamic";

export default function DevUiPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return <DevUiShowcase />;
}
