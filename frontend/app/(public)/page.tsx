"use client";

import Link from "next/link";
import Image from "next/image";
import { GlobeHemisphereEast, MapPin, Truck } from "@phosphor-icons/react";
import TrackSearch from "@/components/public/TrackSearch";

const stats = [
  { label: "Active routes", value: "1,480" },
  { label: "On-time delivery", value: "98.1%" },
  { label: "Proofs captured", value: "32k" },
];

const services = [
  { title: "Express", detail: "Urgent delivery with priority handling when every minute counts." },
  { title: "Standard", detail: "Cost-efficient coverage with reliable SLAs and proactive updates." },
  { title: "International", detail: "Global reach with automated customs clearance and compliance." },
];

const capabilities = [
  { title: "Track", detail: "Real-time tracking, ETA confidence, and proof of delivery.", icon: MapPin },
  { title: "Deliver", detail: "Express, standard, international, and freight lanes.", icon: Truck },
  { title: "Control", detail: "Dispatch workflows, exceptions, and driver coordination.", icon: GlobeHemisphereEast },
];

const reasons = [
  { title: "Predictable performance", detail: "SLA-backed delivery with proactive exception handling." },
  { title: "Transparent updates", detail: "Live status, scans, and proof of delivery in one view." },
  { title: "Enterprise ready", detail: "Role-based access, audit trails, and reporting." },
];

const sectionImages = {
  hero: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=3200&q=90",
  track: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=3200&q=90",
  capabilities: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=3200&q=90",
  services: "https://images.unsplash.com/photo-1465447142348-e9952c393450?auto=format&fit=crop&w=3200&q=90",
  why: "https://images.unsplash.com/photo-1494412685616-a5d310fbb07d?auto=format&fit=crop&w=3200&q=90",
  support: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=3200&q=90",
};

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.42em] text-slate-500">
      {children}
    </p>
  );
}

function SectionTitle({ title, desc }: { title: string; desc?: string }) {
  return (
    <div className="max-w-2xl space-y-3">
      <h2 className="font-heading text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h2>
      {desc ? <p className="text-sm leading-relaxed text-slate-600">{desc}</p> : null}
    </div>
  );
}

function Divider() {
  return (
    <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-200/70 to-transparent" />
  );
}

/**
 * CONSISTENT LAYOUT:
 * - Always 50/50 on desktop (lg:grid-cols-2)
 * - Always stacked on mobile
 * - Choose left/right with imageSide
 * - Full-bleed image, no border/box
 */
function SplitSection({
  imageSrc,
  imageAlt,
  imageSide = "right",
  children,
  overlay = true,
}: {
  imageSrc: string;
  imageAlt: string;
  imageSide?: "left" | "right";
  children: React.ReactNode;
  overlay?: boolean;
}) {
  const Media = (
    <div className="relative min-h-[320px] w-full lg:min-h-[560px]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        quality={92}
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
      {overlay ? (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-black/15 to-transparent" />
      ) : null}
    </div>
  );

  const Content = (
    <div className="flex w-full items-center bg-white">
      <div className="mx-auto w-full max-w-7xl px-6 py-14 sm:py-16">
        {children}
      </div>
    </div>
  );

  return (
    <section className="w-full">
      <div className="grid w-full lg:grid-cols-2">
        {imageSide === "left" ? (
          <>
            {Media}
            {Content}
          </>
        ) : (
          <>
            {Content}
            {Media}
          </>
        )}
      </div>
    </section>
  );
}

function StatRow() {
  return (
    <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
      {stats.map((s) => (
        <div key={s.label} className="min-w-[180px]">
          <p className="text-3xl font-semibold tracking-tight text-slate-950">{s.value}</p>
          <p className="mt-2 text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
            {s.label}
          </p>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="bg-white">
      {/* HERO */}
      <section className="relative w-full overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={sectionImages.hero}
            alt="Logistics network"
            fill
            priority
            quality={92}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-white/80 to-white/55" />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-18 sm:py-22">
          <div className="max-w-2xl">
            <Kicker>From port to porch</Kicker>
            <h1 className="mt-4 font-heading text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              Logistics intelligence at every mile.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              End-to-end visibility for local and international shipping—real-time tracking,
              proof of delivery, and exception alerts built in.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/track"
                className="rounded-full bg-action px-6 py-3 text-sm font-semibold text-white transition hover:bg-action-dark"
              >
                Track now
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-white/70 px-6 py-3 text-sm font-semibold text-slate-800 backdrop-blur transition hover:bg-white"
              >
                Contact sales
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                Real-time scans
              </span>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                Proof of delivery
              </span>
              <span className="rounded-full bg-white/70 px-3 py-1 text-xs font-semibold text-slate-700 backdrop-blur">
                Exception handling
              </span>
            </div>

            <StatRow />
          </div>
        </div>

        <Divider />
      </section>

      {/* TRACK (image RIGHT) */}
      <SplitSection imageSrc={sectionImages.track} imageAlt="Tracking preview" imageSide="right">
        <div className="max-w-2xl space-y-6">
          <Kicker>Tracking</Kicker>
          <SectionTitle
            title="Instant tracking"
            desc="Enter your tracking number for live status, ETA, and proof of delivery."
          />

          <div className="mt-3">
            <TrackSearch />
            <p className="mt-3 text-sm text-slate-600">
              Tip: Use your reference or tracking number. You’ll see scans, current status, and ETA
              in one timeline.
            </p>
          </div>
        </div>
      </SplitSection>

      <Divider />

      {/* CAPABILITIES (image LEFT) */}
      <SplitSection
        imageSrc={sectionImages.capabilities}
        imageAlt="Capabilities"
        imageSide="left"
      >
        <div className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <Kicker>Platform</Kicker>
            <SectionTitle
              title="Visibility from pickup to proof of delivery"
              desc="Track, deliver, and control operations with a single source of truth."
            />
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {capabilities.map((item) => (
              <div key={item.title} className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-50 text-action">
                    <item.icon size={20} weight="bold" />
                  </span>
                  <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                </div>
                <p className="text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </SplitSection>

      <Divider />

      {/* SERVICES (image RIGHT) */}
      <SplitSection imageSrc={sectionImages.services} imageAlt="Services" imageSide="right">
        <div className="space-y-8">
          <div className="max-w-2xl space-y-4">
            <Kicker>Services</Kicker>
            <SectionTitle
              title="Flexible shipping for growing businesses"
              desc="Choose the right speed and coverage with defined SLAs and proactive updates."
            />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="space-y-3">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  {service.title}
                </p>
                <p className="text-lg font-semibold tracking-tight text-slate-950">
                  {service.title} shipping
                </p>
                <p className="text-sm leading-relaxed text-slate-600">{service.detail}</p>
                <div className="pt-1">
                  <Link href="/services" className="text-sm font-semibold text-slate-950 hover:text-action">
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SplitSection>

      <Divider />

      {/* WHY (image LEFT) */}
      <SplitSection imageSrc={sectionImages.why} imageAlt="Why" imageSide="left">
        <div className="space-y-10">
          <div className="max-w-2xl space-y-4">
            <Kicker>Why Cactus</Kicker>
            <SectionTitle
              title="Built for speed, trust, and scale"
              desc="Production-grade workflows that help teams move faster and resolve exceptions sooner."
            />
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {reasons.map((item) => (
              <div key={item.title} className="space-y-2">
                <p className="text-sm font-semibold text-slate-950">{item.title}</p>
                <p className="text-sm leading-relaxed text-slate-600">{item.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-950">Tracking accuracy</p>
              <p className="text-sm leading-relaxed text-slate-600">
                99.9% tracking accuracy with scan-level audit history.
              </p>
            </div>
            <div className="space-y-2">
              <p className="text-sm font-semibold text-slate-950">Exception response</p>
              <p className="text-sm leading-relaxed text-slate-600">
                Fast triage with clear ownership, reasons, and next actions.
              </p>
            </div>
          </div>
        </div>
      </SplitSection>

      <Divider />

      {/* SUPPORT (image RIGHT) */}
      <SplitSection imageSrc={sectionImages.support} imageAlt="Support" imageSide="right">
        <div className="max-w-2xl space-y-6">
          <Kicker>Support</Kicker>
          <SectionTitle
            title="Need a hand with a shipment?"
            desc="Contact our support desk or browse FAQs for instant answers. We’ll help you resolve issues fast—before they turn into delays."
          />

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/contact"
              className="rounded-full bg-action px-5 py-3 text-sm font-semibold text-white transition hover:bg-action-dark"
            >
              Contact support
            </Link>
            <Link
              href="/support#faq"
              className="rounded-full bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:bg-slate-100"
            >
              View FAQ
            </Link>
          </div>
        </div>
      </SplitSection>
    </main>
  );
}
