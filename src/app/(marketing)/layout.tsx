import { SceneCanvas } from "@/components/scene/SceneCanvas";

/**
 * Marketing Route Group Layout
 *
 * ARCHITECTURAL BOUNDARY:
 * This layout is the ONLY place permitted to dynamically mount the persistent
 * 3D WebGL <Canvas> (ssr: false, deferred after first paint).
 * Shop, auth, account, and admin layouts must NEVER load 3D code.
 */
export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="relative min-h-dvh bg-ink-950 text-cream-50">
      <SceneCanvas />
      <div className="z-sticky relative">{children}</div>
    </div>
  );
}
