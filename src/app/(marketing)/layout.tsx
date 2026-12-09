/**
 * Marketing Route Group Layout
 *
 * ARCHITECTURAL BOUNDARY:
 * This layout is the ONLY place permitted to dynamically mount the Wave B
 * persistent 3D WebGL <Canvas> in Phase 12 (`ssr: false`).
 * Shop, auth, account, and admin layouts must NEVER load 3D code.
 */
export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div className="min-h-dvh bg-ink-950 text-cream-50">{children}</div>;
}
