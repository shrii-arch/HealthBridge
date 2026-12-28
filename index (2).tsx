import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/healthbridge-hero.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "HealthBridge | Safe, Secure, Trusted Rural Healthcare" },
      {
        name: "description",
        content:
          "HealthBridge connects rural and underserved communities with qualified, trusted healthcare organizations.",
      },
      {
        property: "og:title",
        content: "HealthBridge | Safe, Secure, Trusted Rural Healthcare",
      },
      {
        property: "og:description",
        content:
          "HealthBridge connects rural and underserved communities with qualified, trusted healthcare organizations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});

function Index() {
  return (
    <main className="min-h-full bg-background font-body text-foreground antialiased">
      {/* Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between border-b border-line bg-background/80 px-5 py-5 backdrop-blur-sm">
        <div className="flex flex-col">
          <span className="font-display text-lg font-semibold tracking-tight">
            HealthBridge
          </span>
          <span className="font-mono -mt-1 text-[9px] uppercase tracking-[0.2em] text-muted">
            Safe · Secure · Trusted
          </span>
        </div>
        <div className="flex size-8 items-center justify-center rounded-full border border-line">
          <div className="size-1.5 rounded-full bg-ember" />
        </div>
      </header>

      {/* Hero Section */}
      <section className="mx-auto w-full max-w-[440px] px-5 pt-8 pb-8 md:max-w-2xl">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-ember">
          (a) The Core Mission
        </p>
        <h1 className="font-display text-[2.4rem] font-semibold leading-[1.05] tracking-tight text-pretty md:text-[3rem]">
          Rural patients struggle to get the right healthcare at the right
          time.
        </h1>
        <div
          className="mt-6 h-[2px] w-24 origin-left bg-ember"
          style={{ animation: "stretch 0.8s cubic-bezier(0.32, 0.72, 0, 1) both" }}
        />
        <p className="mt-6 text-[16px] leading-relaxed text-muted text-pretty">
          Creating an accessible bridge between rural underserved people and
          qualified trusted organizations.
        </p>

        <div className="mt-8 flex flex-col gap-3">
          <a
            href="#status"
            className="w-full rounded-lg bg-ink py-4 text-center text-sm font-medium text-paper transition-transform active:scale-[0.98]"
          >
            View Field Reports
          </a>
          <a
            href="#quote"
            className="w-full rounded-lg border border-line py-4 text-center text-sm font-medium"
          >
            Read the Methodology
          </a>
        </div>
      </section>

      {/* Image Context */}
      <div className="mx-auto w-full max-w-[440px] px-5 md:max-w-2xl">
        <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-paper-2">
          <img
            src={heroImg}
            alt="Health worker walking a dusty rural path at sunrise carrying medical supplies"
            width={944}
            height={704}
            className="size-full object-cover"
          />
        </div>
      </div>

      {/* Metrics */}
      <section id="status" className="mx-auto w-full max-w-[440px] px-5 pt-12 pb-6 md:max-w-2xl">
        <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          (b) Current Disparity Status
        </p>
        <div className="stagger grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line">
          <div className="bg-paper p-5">
            <div className="font-mono text-3xl font-medium tracking-tighter">
              104<span className="ml-0.5 text-ember text-xl">km</span>
            </div>
            <p className="mt-2 text-[11px] uppercase leading-tight tracking-wider text-muted">
              Avg distance to specialized care
            </p>
          </div>
          <div className="bg-paper p-5">
            <div className="font-mono text-3xl font-medium tracking-tighter">
              14<span className="ml-0.5 text-ember text-xl">%</span>
            </div>
            <p className="mt-2 text-[11px] uppercase leading-tight tracking-wider text-muted">
              Regions with emergency response
            </p>
          </div>
          <div className="bg-paper p-5">
            <div className="font-mono text-3xl font-medium tracking-tighter">
              3.2<span className="ml-0.5 text-ember text-xl">x</span>
            </div>
            <p className="mt-2 text-[11px] uppercase leading-tight tracking-wider text-muted">
              Urban vs Rural mortality gap
            </p>
          </div>
          <div className="bg-paper p-5">
            <div className="font-mono text-3xl font-medium tracking-tighter">
              920<span className="ml-0.5 text-ember text-xl">+</span>
            </div>
            <p className="mt-2 text-[11px] uppercase leading-tight tracking-wider text-muted">
              Active field bridge points
            </p>
          </div>
        </div>
      </section>

      {/* Regional Map/List */}
      <section className="mx-auto w-full max-w-[440px] px-5 pt-8 md:max-w-2xl">
        <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          (c) Targeted Jurisdictions
        </p>
        <div className="space-y-4">
          <div className="group relative rounded-xl border border-line bg-paper-2/50 p-5 transition-colors active:bg-paper-2">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div
                  className="mt-1 size-2 rounded-full bg-ember"
                  style={{ animation: "pulseDot 2s infinite" }}
                />
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    North-West Corridor
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Primary focus: Maternal health bridging
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] text-ember">ACTIVE</span>
            </div>
          </div>
          <div className="group relative rounded-xl border border-line bg-paper-2/50 p-5">
            <div className="flex items-start justify-between">
              <div className="flex gap-3">
                <div className="mt-1 size-2 rounded-full bg-ink/20" />
                <div>
                  <h3 className="font-display text-lg font-semibold">
                    Arid Basin Districts
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Primary focus: Mobile diagnostic units
                  </p>
                </div>
              </div>
              <span className="font-mono text-[10px] text-muted">PENDING</span>
            </div>
          </div>
        </div>
      </section>

      {/* Statement Section */}
      <section id="quote" className="mx-auto w-full max-w-[440px] px-5 pt-12 pb-16 md:max-w-2xl">
        <div className="rounded-2xl bg-ember p-6 text-paper shadow-2xl shadow-ember/20">
          <p className="mb-4 font-mono text-[9px] uppercase tracking-[0.2em] opacity-80">
            (d) The Plain Truth
          </p>
          <p className="font-display text-xl font-medium leading-relaxed italic">
            &ldquo;The distance between a patient and a doctor should not be
            measured in miles, but in the efficiency of the bridge we build
            between them.&rdquo;
          </p>
          <div className="mt-6 flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-widest">
              Bridge Report 2025
            </span>
            <button
              type="button"
              className="flex size-10 items-center justify-center rounded-full bg-paper/20 text-paper"
              aria-label="Read the full report"
            >
              &rarr;
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto w-full max-w-[440px] border-t border-line px-5 pt-10 pb-12 md:max-w-2xl">
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <span className="font-display text-xl font-bold tracking-tighter italic">
              HealthBridge
            </span>
            <div className="flex gap-4">
              <span className="size-5 rounded bg-ink/5" aria-hidden="true" />
              <span className="size-5 rounded bg-ink/5" aria-hidden="true" />
            </div>
          </div>
          <p className="font-mono text-[11px] leading-relaxed text-muted">
            A digital artifact documenting the efforts to connect rural
            communities with specialized care networks.
          </p>
          <div className="text-[10px] uppercase tracking-tighter text-muted/50">
            &copy; 2025 HealthBridge. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
