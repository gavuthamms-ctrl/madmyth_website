import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, CheckCircle2, Cpu, ShieldCheck, Star } from "lucide-react";

import { Icon } from "@/components/brand/icon";
import { ComponentCard, ProjectCard } from "@/components/commerce/cards";
import { Container, LightSection } from "@/components/layout/primitives";
import { MarketingShell } from "@/components/layout/shells";
import {
  CustomizationWorkbenchControls,
  MarketplaceWorkbenchControls,
} from "@/components/marketing/WorkbenchControls";
import { ScrollBridge } from "@/components/scene/ScrollBridge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/feedback";
import { HOMEPAGE_CONTENT } from "@/config/homepage.content";
import { SITE_CONFIG } from "@/config/site";
import { loadHomepagePublicData } from "@/lib/data/homepage";

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
  description: SITE_CONFIG.description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: SITE_CONFIG.locale,
    siteName: SITE_CONFIG.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description: SITE_CONFIG.description,
  },
};

/**
 * MADMYTH Marketing Homepage — Complete 8-Scene Experience
 *
 * - Server-rendered content renders immediately (first paint & LCP never wait on WebGL).
 * - MarketingShell uses bg-transparent so the persistent layout <SceneCanvas /> shines through.
 * - Real published Supabase rows render when present; honest empty states appear otherwise.
 * - Zero fake reviews, zero synthetic metrics, zero partner logos.
 */
export default async function MarketingHomePage() {
  const {
    hero,
    universe,
    discovery,
    customization,
    marketplace,
    process: processContent,
    trust,
    whyMadmyth,
    technologies,
    faq,
    conclusion,
  } = HOMEPAGE_CONTENT;

  const { projects, components, reviews } = await loadHomepagePublicData();

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://madmyth.in";
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    url: siteUrl,
    description: SITE_CONFIG.description,
    areaServed: "IN",
  };

  return (
    <MarketingShell className="bg-transparent">
      <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      <ScrollBridge rootId="homepage-scroll-root" />

      <div id="homepage-scroll-root" className="relative">
        {/* ============================================================
            SCENE 1 — REVEAL (Hero, scroll 0.0 -> 0.125)
            ============================================================ */}
        <section
          id="scene-reveal"
          aria-labelledby="hero-heading"
          className="relative flex min-h-[calc(100dvh-4rem)] items-center border-b border-line/60 py-10 lg:py-16"
        >
          <Container>
            <div className="max-w-lg rounded-md border border-line bg-ink-950/90 p-6 sm:p-8">
              <p className="text-label text-signal-text">{hero.eyebrow}</p>
              <h1 id="hero-heading" className="text-display-l mt-3 text-cream-50">
                {hero.headline}
              </h1>
              <p className="text-body-l measure-body mt-4 text-cream-400">{hero.supporting}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button asChild variant="primary" size="lg">
                  <Link href={hero.primaryCta.href}>
                    <span>{hero.primaryCta.label}</span>
                    <Icon icon={ArrowRight} size="sm" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href={hero.secondaryCta.href}>{hero.secondaryCta.label}</Link>
                </Button>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-line pt-4">
                <Icon icon={ArrowDown} size="sm" className="text-signal-text" />
                <span className="text-mono-data text-cream-400">{hero.scrollCue}</span>
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================
            SCENE 2 — ENGINEERING UNIVERSE (Exploded View, 0.125 -> 0.25)
            ============================================================ */}
        <section
          id="scene-universe"
          aria-labelledby="universe-heading"
          className="relative flex min-h-dvh items-center border-b border-line/60 py-16 lg:py-24"
        >
          <Container>
            <div className="max-w-lg space-y-4">
              <div className="rounded-md border border-line bg-ink-900 p-6 sm:p-7">
                <p className="text-label text-signal-text">{universe.eyebrow}</p>
                <h2 id="universe-heading" className="text-h1 mt-3 text-cream-50">
                  {universe.heading}
                </h2>
                <p className="text-body measure-body mt-3 text-cream-400">{universe.body}</p>
                <p className="text-mono-data mt-5 border-t border-line pt-4 text-cream-400">
                  {universe.specCaption}
                </p>
              </div>

              <div className="grid gap-3">
                {universe.subPartCallouts.map((item) => (
                  <div
                    key={item.code}
                    className="flex items-start gap-4 rounded-md border border-line bg-ink-900 p-4 text-cream-50"
                  >
                    <span className="text-mono-data shrink-0 pt-0.5 text-signal-text">
                      {item.code}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-cream-50">{item.name}</h3>
                      <p className="mt-0.5 text-sm text-cream-400">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================
            SCENE 3 — PROJECT DISCOVERY (Featured Projects, 0.25 -> 0.375)
            ============================================================ */}
        <section
          id="scene-discovery"
          aria-labelledby="discovery-heading"
          className="relative flex min-h-dvh items-center border-b border-line/60 py-16 lg:py-24"
        >
          <Container>
            <div className={projects.length > 0 ? "space-y-6" : "max-w-lg space-y-5"}>
              <div className="max-w-lg rounded-md border border-line bg-ink-900 p-6 sm:p-7">
                <p className="text-label text-signal-text">{discovery.eyebrow}</p>
                <h2 id="discovery-heading" className="text-h1 mt-3 text-cream-50">
                  {discovery.heading}
                </h2>
                <p className="text-body measure-body mt-3 text-cream-400">{discovery.supporting}</p>
              </div>

              {projects.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {projects.map((project) => (
                    <ProjectCard
                      key={project.id}
                      title={project.title}
                      category={project.difficulty}
                      shortDescription={project.summary}
                      pricePaise={project.pricePaise}
                      availability={project.availability}
                      imageSrc={project.imageSrc}
                      actionLabel="Catalogue launching soon"
                    />
                  ))}
                </div>
              ) : (
                <EmptyState
                  title={discovery.emptyStateTitle}
                  description={discovery.emptyStateDescription}
                  action={
                    <Button asChild variant="secondary">
                      <Link href="#scene-customization">
                        <Icon icon={Cpu} size="sm" />
                        <span>Custom workbench</span>
                      </Link>
                    </Button>
                  }
                />
              )}
            </div>
          </Container>
        </section>

        {/* ============================================================
            SCENE 4 — CUSTOMIZATION (Dynamic Snap Workbench, 0.375 -> 0.5)
            ============================================================ */}
        <section
          id="scene-customization"
          aria-labelledby="customization-heading"
          className="relative flex min-h-dvh items-center border-b border-line/60 py-16 lg:py-24"
        >
          <Container>
            <div className="max-w-lg space-y-5">
              <div className="rounded-md border border-line bg-ink-900 p-6 sm:p-7">
                <p className="text-label text-signal-text">{customization.eyebrow}</p>
                <h2 id="customization-heading" className="text-h1 mt-3 text-cream-50">
                  {customization.heading}
                </h2>
                <p className="text-body measure-body mt-3 text-cream-400">
                  {customization.supporting}
                </p>
                <p className="text-mono-data mt-4 border-t border-line pt-4 text-cream-400">
                  {customization.playgroundHint}
                </p>
              </div>

              <div className="rounded-md border border-line bg-ink-900 p-6">
                <CustomizationWorkbenchControls />
              </div>
            </div>
          </Container>
        </section>

        {/* ============================================================
            SCENE 5 — MARKETPLACE (Dynamic Settle Bench + LightSection, 0.5 -> 0.625)
            ============================================================ */}
        <section
          id="scene-marketplace"
          aria-labelledby="marketplace-heading"
          className="relative min-h-dvh"
        >
          {/* Upper bench window keeping settling Rapier components visible */}
          <div className="flex min-h-[52dvh] items-center py-14 lg:py-16">
            <Container>
              <div className="max-w-lg rounded-md border border-line bg-ink-900 p-6 sm:p-7">
                <p className="text-label text-signal-text">{marketplace.eyebrow}</p>
                <h2 id="marketplace-heading" className="text-h1 mt-3 text-cream-50">
                  {marketplace.heading}
                </h2>
                <p className="text-body measure-body mt-3 text-cream-400">
                  {marketplace.supporting}
                </p>
                <div className="mt-5 border-t border-line pt-4">
                  <MarketplaceWorkbenchControls />
                </div>
              </div>
            </Container>
          </div>

          {/* Scoped Light Cream Surface (Design System §2: Components Marketplace) */}
          <LightSection spacing="md">
            <Container>
              <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="space-y-4 lg:col-span-5">
                  <p className="text-label text-signal-text">Popular Component Categories</p>
                  <h3 className="text-h2 text-foreground">
                    Verified parts with honest sourcing labels
                  </h3>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {marketplace.popularCategories.map((category) => (
                      <Badge key={category} variant="default">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-7">
                  {components.length > 0 ? (
                    <div className="grid gap-4 sm:grid-cols-2">
                      {components.map((component) => (
                        <ComponentCard
                          key={component.id}
                          name={component.name}
                          sku={component.sku}
                          pricePaise={component.pricePaise}
                          availability={component.availability}
                          imageSrc={component.imageSrc}
                          actionLabel="Catalogue launching soon"
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      title={marketplace.emptyStateTitle}
                      description={marketplace.emptyStateDescription}
                    />
                  )}
                </div>
              </div>
            </Container>
          </LightSection>
        </section>

        {/* ============================================================
            SCENE 6 — HOW MADMYTH WORKS (Step-by-step Reassembly, 0.625 -> 0.75)
            ============================================================ */}
        <section
          id="scene-process"
          aria-labelledby="process-heading"
          className="relative flex min-h-dvh items-center border-b border-line/60 py-16 lg:py-24"
        >
          <Container>
            <div className="max-w-lg space-y-5">
              <div className="rounded-md border border-line bg-ink-900 p-6 sm:p-7">
                <p className="text-label text-signal-text">{processContent.eyebrow}</p>
                <h2 id="process-heading" className="text-h1 mt-3 text-cream-50">
                  {processContent.heading}
                </h2>
              </div>

              <ol className="space-y-2.5">
                {processContent.steps.map((step) => (
                  <li
                    key={step.number}
                    className="flex items-start gap-4 rounded-md border border-line bg-ink-900 p-4"
                  >
                    <span className="text-mono-data shrink-0 pt-0.5 text-signal-text">
                      {step.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-cream-50">{step.title}</h3>
                      <p className="mt-0.5 text-sm text-cream-400">{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Container>
        </section>

        {/* ============================================================
            SCENE 7 — TRUST, QUALITY & VERIFIED REVIEWS (0.75 -> 0.875)
            ============================================================ */}
        <section
          id="scene-trust"
          aria-labelledby="trust-heading"
          className="relative flex min-h-dvh items-center border-b border-line/60 py-16 lg:py-24"
        >
          <Container>
            <div className="max-w-xl space-y-5">
              <div className="rounded-md border border-line bg-ink-900 p-6 sm:p-7">
                <p className="text-label text-signal-text">{trust.eyebrow}</p>
                <h2 id="trust-heading" className="text-h1 mt-3 text-cream-50">
                  {trust.heading}
                </h2>
                <p className="text-body measure-body mt-3 text-cream-400">{trust.supporting}</p>
              </div>

              <div className="grid gap-3">
                {trust.qaChecks.map((check) => (
                  <div
                    key={check.title}
                    className="flex items-start gap-3.5 rounded-md border border-line bg-ink-900 p-4"
                  >
                    <span className="mt-0.5 shrink-0 text-success" aria-hidden="true">
                      <Icon icon={ShieldCheck} size="md" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-cream-50">{check.title}</h3>
                      <p className="mt-1 text-sm text-cream-400">{check.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {reviews.length > 0 ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {reviews.map((review) => (
                    <article
                      key={review.id}
                      className="rounded-md border border-line bg-ink-900 p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className="inline-flex items-center gap-1 text-signal-text"
                          aria-label={`Rated ${review.rating} out of 5`}
                        >
                          <Icon icon={Star} size="sm" />
                          <span className="text-mono-data">{review.rating}.0 / 5</span>
                        </span>
                        {review.createdAt ? (
                          <span className="text-mono-data text-cream-400">{review.createdAt}</span>
                        ) : null}
                      </div>
                      <p className="mt-3 text-sm text-cream-50">{review.body}</p>
                    </article>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title={trust.reviewsEmptyTitle}
                  description={trust.reviewsEmptyDescription}
                />
              )}
            </div>
          </Container>
        </section>

        {/* ============================================================
            EDITORIAL PROOF BANDS (Why MADMYTH · Technologies · FAQ)
            Opaque ink-950 reading surface for clean scannability
            ============================================================ */}
        <div className="border-b border-line bg-ink-950">
          {/* Why MADMYTH */}
          <section
            id="why-madmyth"
            aria-labelledby="why-heading"
            className="border-b border-line py-16 lg:py-20"
          >
            <Container>
              <div className="max-w-2xl">
                <p className="text-label text-signal-text">{whyMadmyth.eyebrow}</p>
                <h2 id="why-heading" className="text-h1 mt-3 text-cream-50">
                  {whyMadmyth.heading}
                </h2>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {whyMadmyth.pillars.map((pillar) => (
                  <div key={pillar.title} className="rounded-md border border-line bg-ink-900 p-5">
                    <Icon icon={CheckCircle2} size="md" className="text-signal-text" />
                    <h3 className="text-h3 mt-3 text-cream-50">{pillar.title}</h3>
                    <p className="mt-2 text-sm text-cream-400">{pillar.description}</p>
                  </div>
                ))}
              </div>
            </Container>
          </section>

          {/* Featured Technologies */}
          <section
            id="featured-technologies"
            aria-labelledby="tech-heading"
            className="border-b border-line py-16 lg:py-20"
          >
            <Container>
              <div className="max-w-2xl">
                <p className="text-label text-signal-text">{technologies.eyebrow}</p>
                <h2 id="tech-heading" className="text-h1 mt-3 text-cream-50">
                  {technologies.heading}
                </h2>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {technologies.items.map((tech) => (
                  <div key={tech.name} className="rounded-md border border-line bg-ink-900 p-5">
                    <h3 className="text-base font-semibold text-cream-50">{tech.name}</h3>
                    <p className="mt-1.5 text-sm text-cream-400">{tech.note}</p>
                  </div>
                ))}
              </div>
            </Container>
          </section>

          {/* FAQ */}
          <section id="faq" aria-labelledby="faq-heading" className="py-16 lg:py-20">
            <Container>
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="text-label text-signal-text">{faq.eyebrow}</p>
                  <h2 id="faq-heading" className="text-h1 mt-3 text-cream-50">
                    {faq.heading}
                  </h2>
                </div>

                <div className="rounded-md border border-line bg-ink-900 px-6 py-2 lg:col-span-8">
                  <Accordion type="single" collapsible>
                    {faq.items.map((item, idx) => (
                      <AccordionItem
                        key={item.question}
                        value={`faq-${idx}`}
                        className="last:border-b-0"
                      >
                        <AccordionTrigger>{item.question}</AccordionTrigger>
                        <AccordionContent>{item.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </div>
            </Container>
          </section>
        </div>

        {/* ============================================================
            SCENE 8 — CONCLUSION / FINAL CTA (Dispatch Box Silhouette, 0.875 -> 1.0)
            ============================================================ */}
        <section
          id="scene-conclusion"
          aria-labelledby="conclusion-heading"
          className="relative flex min-h-[85dvh] items-center py-16 lg:py-24"
        >
          <Container>
            <div className="max-w-lg rounded-md border border-line bg-ink-950/90 p-6 sm:p-8">
              <p className="text-label text-signal-text">{conclusion.eyebrow}</p>
              <p className="text-mono-data mt-3 text-cream-400">{conclusion.tagline}</p>
              <h2 id="conclusion-heading" className="text-display-l mt-2 text-cream-50">
                {conclusion.heading}
              </h2>
              <p className="text-body measure-body mt-4 text-cream-400">{conclusion.supporting}</p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Button asChild variant="primary" size="lg">
                  <Link href="#scene-discovery">
                    <span>{conclusion.primaryCta}</span>
                    <Icon icon={ArrowRight} size="sm" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="#scene-customization">{conclusion.secondaryCta}</Link>
                </Button>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </MarketingShell>
  );
}
