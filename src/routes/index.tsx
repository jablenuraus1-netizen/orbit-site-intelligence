import type { CSSProperties, FormEvent, MouseEvent as ReactMouseEvent } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUp, BrainCircuit, ChartLine, ChevronLeft, ChevronRight, Menu, Pause, Play, Rocket, ScanSearch, Star, X, type LucideIcon } from "lucide-react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "D4S — AI-Powered SEO & Digital Marketing Agency" },
      { name: "description", content: "D4S combines predictive search models with senior strategists to grow rankings, traffic and revenue across Google and AI answers." },
      { property: "og:title", content: "D4S — AI-Powered SEO & Digital Marketing Agency" },
      { property: "og:description", content: "D4S combines predictive search models with senior strategists to grow rankings, traffic and revenue across Google and AI answers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  const { curtain, handleAnchorClick } = useCurtainNavigation();
  return (
    <div className="contents" onClick={handleAnchorClick}>
      <style>{capturedCSS}</style>
      <a className={"\x73r-only \x66ocus:\x6eot-sr-only \x66ocus:\x66ixed focus:top-3 focus:left-3 focus:z-80 focus:rounded-lg \x66ocus:\x62g-primary focus:px-4 focus:py-2 focus:text-primary-foreground"} href="#services">Skip to content</a>
      <div className="pointer-events-none fixed inset-0 z-90" aria-hidden="true">
        <div className={"absolute \x69nset-x-0 top-0 h-1/2 \x61nimate-intro-top bg-background"} />
        <div className={"absolute \x69nset-x-0 bottom-0 h-1/2 \x61nimate-intro-bottom bg-background"} />
        <div className={"\x62g-gradient-neon absolute \x69nset-x-0 top-1/2 h-px \x6frigin-left \x61nimate-intro-line \x73hadow-glow-cyan"} />
      </div>
      <ScrollProgressBar />
      <NeonCursor />
      <CardPointerGlow />
      <div className="d4s-grain" aria-hidden="true" />
      <ImportedHeader />
      <main style={{ opacity: "1" }}>
        <ImportedSectionOutrankTomorrowWithAI />
        <ImportedSectionResultsInNumbers />
        <ImportedSectionSixSystemsOneGrowth />
        <ImportedSectionWatchYourGrowthAs />
        <ImportedSectionStrategistsWhoThinkIn />
        <ImportedSectionProofMeasuredInCompounding />
        <ImportedSectionBuiltDifferentFromA />
        <ImportedSectionFromFirstScanTo />
        <ImportedSectionClientTestimonials />
        <ImportedSectionClearPlansSeriousReturns />
        <ImportedSectionQuestionsAnswered />
        <ImportedSectionLetSMapYour />
      </main>
      <ImportedFooter />
      <CurtainOverlay curtain={curtain} />
    </div>
  );
}

function ImportedHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hovered, setHovered] = useState<string | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const item of NAV_ITEMS) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);
  const shown = hovered ?? active;
  return (
    <header className={"fixed \x69nset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"} style={{ opacity: "1", transform: "none" }}>
      <div className={scrolled || menuOpen ? "mx-auto max-w-6xl rounded-2xl \x62order \x62order-transparent transition-all duration-500" + " glass shadow-panel" : "mx-auto max-w-6xl rounded-2xl \x62order \x62order-transparent transition-all duration-500"}>
        <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-5">
          <a className="rounded-lg" aria-label="D4S home" href="#top">
            <span className="inline-flex items-center gap-2.5">
              <svg className="size-9 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                <defs>
                  <linearGradient id="d4s-mark" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--neon-cyan)" />
                    <stop offset="0.5" stopColor="var(--neon-blue)" />
                    <stop offset="1" stopColor="var(--neon-violet)" />
                  </linearGradient>
                </defs>
                <g className={"\x6frigin-center \x61nimate-spin-slow"}>
                  <path d="M24 4 41.3 14v20L24 44 6.7 34V14Z" fill="none" stroke="url(#d4s-mark)" strokeWidth="1.8" strokeLinejoin="round" strokeDasharray="6 5" />
                </g>
                <path d="M15 19.5 24 14l9 5.500v9L24 34l-9-5.500ZM24 24l-9-4.500M24 24l9-4.500M24 24v10" fill="none" stroke="url(#d4s-mark)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle className={"\x6frigin-center \x61nimate-pulse-glow \x66ill-neon-cyan/\x325"} cx="24" cy="24" r="6" />
                <circle className={"\x66ill-neon-cyan"} cx="24" cy="24" r="3" />
              </svg>
              <span className="font-display text-xl font-semibold tracking-tight text-foreground">D4<span className="text-gradient">S</span></span>
            </span>
          </a>
          <nav className={"hidden \x6cg:\x62lock"} aria-label="Main" onMouseLeave={() => setHovered(null)}>
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    className={shown === item.id ? "relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-foreground" : "relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground"}
                    aria-current={active === item.id ? "true" : undefined}
                    href={`#${item.id}`}
                    onMouseEnter={() => setHovered(item.id)}
                  >
                    {item.label}
                    {shown === item.id ? <span className={"\x62g-gradient-neon absolute \x69nset-x-3.\x35 -bottom-0.5 h-0.5 rounded-full \x73hadow-glow-cyan"} /> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <span className={"hidden \x73m:\x69nline-flex"} style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-10 rounded-md px-6"} href="#contact">Book a strategy call</a>
            </span>
            <button ref={menuButton} className={"glass inline-flex size-11 items-center justify-center rounded-xl text-foreground \x6cg:\x68idden"} type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} onClick={() => setMenuOpen((value) => !value)}>
              {menuOpen ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="d4s-menu-in overflow-hidden lg:hidden" id="mobile-menu" aria-label="Mobile">
            <ul className="space-y-1 border-t border-border px-3 py-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a className="flex min-h-12 items-center rounded-xl px-3 text-base font-medium text-foreground transition-colors hover:bg-secondary" href={`#${item.id}`} onClick={() => setMenuOpen(false)}>{item.label}</a>
                </li>
              ))}
              <li className="pt-2">
                <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-full \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-12 px-7 text-base w-full"} href="#contact" onClick={() => setMenuOpen(false)}>Book a strategy call</a>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}

function ImportedSectionOutrankTomorrowWithAI() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28" id="top">
      <div className="d4s-orbs" aria-hidden="true">
        <span className="d4s-orb d4s-orb--a" style={{ top: "18%", right: "-8%" }} />
        <span className="d4s-orb d4s-orb--b" style={{ bottom: "-10%", left: "-6%" }} />
      </div>
      <div className="absolute inset-0 -z-10" style={{ opacity: "1", transform: "none" }}>
        <div className={"\x67rid-bg absolute inset-0"} />
        <HeroNetworkCanvas className="absolute inset-0" />
      </div>
      <div className="absolute inset-0 -z-10" style={{ transform: "none" }}>
        <div className={"pointer-events-none absolute rounded-full \x62lur-3xl -top-32 left-[8%] size-112 \x61nimate-pulse-glow \x62g-neon-blue/\x325"} aria-hidden="true" />
        <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/3 right-[-6%] size-104 \x61nimate-float-slow \x62g-neon-violet/\x325"} aria-hidden="true" />
        <div className={"pointer-events-none absolute rounded-full \x62lur-3xl bottom-0 left-1/3 size-80 \x62g-neon-cyan/\x315"} aria-hidden="true" />
      </div>
      <div className={"absolute \x69nset-x-0 bottom-0 -z-10 h-40 \x62g-linear-to-b \x66rom-transparent \x74o-background"} aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className={"d4s-hero-copy min-w-0 text-center \x6cg:\x74ext-left"}>
          <p className="glass eyebrow inline-flex items-center gap-2 rounded-full px-4 py-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 \x61nimate-pulse-glow rounded-full \x62g-neon-cyan"} />Neural search intelligence</p>
          <h1 className="d4s-h1 mt-6" style={{ opacity: "1", transform: "none" }}>Outrank tomorrow with <span className={"text-gradient \x61nimate-gradient"}>AI&#8209;powered SEO</span></h1>
          <p className="d4s-hero-sub mx-auto lg:mx-0" style={{ opacity: "1", transform: "none" }}>D4S blends predictive search models with senior strategists to grow your rankings, traffic and revenue across Google and the AI answers your customers now trust.</p>
          <div className={"d4s-hero-ctas flex flex-col items-center justify-center gap-3 \x73m:\x66lex-row \x6cg:\x6austify-start"} style={{ opacity: "1", transform: "none" }}>
            <span className="inline-flex w-full sm:w-auto" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-full \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-12 px-7 text-base w-full sm:w-auto"} href="#contact">Get your free AI audit <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </span>
            <span className="inline-flex w-full sm:w-auto" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 glass rounded-full font-semibold text-foreground transition-colors duration-300 \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan h-12 px-7 text-base w-full sm:w-auto"} href="#work"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /><circle cx="12" cy="12" r="10" /></svg> See client results</a>
            </span>
          </div>
          <ul className={"d4s-hero-trust flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground \x6cg:\x6austify-start"} style={{ opacity: "1", transform: "none" }}>
            <li className="inline-flex items-center gap-2"><svg className="size-4 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>No lock-in after 3 months</li>
            <li className="inline-flex items-center gap-2"><svg className="size-4 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>Forecast before you commit</li>
            <li className="inline-flex items-center gap-2"><svg className="size-4 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>Live reporting</li>
          </ul>
        </div>
        <div className="min-w-0 px-1 sm:px-6 lg:px-0" style={{ opacity: "1", transform: "none" }}>
          <div className={"\x70erspective-[\x31200px] mx-auto w-full max-w-xl"}>
            <div className={"relative \x74ransform-3d"} style={{ transform: "none" }}>
              <div className={"glass neon-border relative overflow-hidden rounded-3xl p-5 \x73hadow-panel sm:p-6"}>
                <div className="holo-sheen pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className={"absolute \x69nset-x-0 top-0 h-24 \x61nimate-scan \x62g-linear-to-b \x66rom-transparent \x76ia-neon-cyan/\x38 \x74o-transparent"} aria-hidden="true" />
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="eyebrow text-muted-foreground">Organic growth</p>
                    <p className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
                      <span className="tabular-nums">
                        <span aria-hidden="true">+312%</span>
                        <span className={"\x73r-only"}>+312%</span>
                      </span>
                    </p>
                  </div>
                  <span className={"inline-flex shrink-0 items-center gap-2 rounded-full \x62order \x62order-success/\x330 \x62g-success/\x310 px-3 py-1 text-xs font-medium text-success"}><span className={"size-1.5 \x61nimate-pulse-glow rounded-full \x62g-success"} />Live model</span>
                </div>
                <svg className="mt-5 h-36 w-full sm:h-44" viewBox="0 0 400 150" role="img" aria-label="Chart showing organic traffic rising steadily over twelve months">
                  <defs>
                    <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0" stopColor="var(--neon-violet)" />
                      <stop offset="0.5" stopColor="var(--neon-blue)" />
                      <stop offset="1" stopColor="var(--neon-cyan)" />
                    </linearGradient>
                    <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="var(--neon-cyan)" stopOpacity="0.3" />
                      <stop offset="1" stopColor="var(--neon-cyan)" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line className={"\x73troke-border"} x1="0" x2="400" y1="30" y2="30" strokeDasharray="3 6" />
                  <line className={"\x73troke-border"} x1="0" x2="400" y1="70" y2="70" strokeDasharray="3 6" />
                  <line className={"\x73troke-border"} x1="0" x2="400" y1="110" y2="110" strokeDasharray="3 6" />
                  <path style={{ opacity: "1" }} d="M0,128 C36,120 52,104 92,106 S150,82 190,84 S246,52 290,56 S350,26 400,12 L400,150 L0,150 Z" fill="url(#hero-area)" />
                  <path d="M0,128 C36,120 52,104 92,106 S150,82 190,84 S246,52 290,56 S350,26 400,12" fill="none" stroke="url(#hero-line)" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 0" {...({ pathLength: "1" } as any)} />
                  <circle className={"\x66ill-neon-cyan"} style={{ transform: "none", transformOrigin: "50% 50%", transformBox: "fill-box" } as CSSProperties} cx="400" cy="12" r="5" />
                </svg>
                <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
                  <div className={"min-w-0 rounded-xl \x62order \x62order-border \x62g-surface/\x370 p-3"}>
                    <dt className="text-[0.7rem] leading-tight text-muted-foreground sm:text-xs">Keywords in top 3</dt>
                    <dd className="mt-1 font-display text-base font-semibold sm:text-xl">
                      <span className="tabular-nums">
                        <span aria-hidden="true">1,284</span>
                        <span className={"\x73r-only"}>1,284</span>
                      </span>
                    </dd>
                    <dd className="mt-0.5 font-mono text-[0.7rem] text-success">+212</dd>
                  </div>
                  <div className={"min-w-0 rounded-xl \x62order \x62order-border \x62g-surface/\x370 p-3"}>
                    <dt className="text-[0.7rem] leading-tight text-muted-foreground sm:text-xs">Organic sessions</dt>
                    <dd className="mt-1 font-display text-base font-semibold sm:text-xl">
                      <span className="tabular-nums">
                        <span aria-hidden="true">86.4k</span>
                        <span className={"\x73r-only"}>86.4k</span>
                      </span>
                    </dd>
                    <dd className="mt-0.5 font-mono text-[0.7rem] text-success">+38%</dd>
                  </div>
                  <div className={"min-w-0 rounded-xl \x62order \x62order-border \x62g-surface/\x370 p-3"}>
                    <dt className="text-[0.7rem] leading-tight text-muted-foreground sm:text-xs">AI answer citations</dt>
                    <dd className="mt-1 font-display text-base font-semibold sm:text-xl">
                      <span className="tabular-nums">
                        <span aria-hidden="true">342</span>
                        <span className={"\x73r-only"}>342</span>
                      </span>
                    </dd>
                    <dd className="mt-0.5 font-mono text-[0.7rem] text-success">+64</dd>
                  </div>
                </dl>
              </div>
              <div className={"glass neon-border absolute -top-14 -left-2 hidden \x74ranslate-z-16 \x61nimate-float items-center gap-3 rounded-2xl px-4 py-3 \x73hadow-glow-violet \x73m:\x66lex lg:-left-10"}>
                <span className={"flex size-9 items-center justify-center rounded-xl \x62g-neon-violet/\x315 text-neon-violet"}>
                  <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 8V4H8" />
                    <rect width="16" height="12" x="4" y="8" rx="2" />
                    <path d="M2 14h2" />
                    <path d="M20 14h2" />
                    <path d="M15 13v2" />
                    <path d="M9 13v2" />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">AI visibility score</span>
                  <span className="block font-display text-lg font-semibold">94 / 100</span>
                </span>
              </div>
              <div className={"glass neon-border absolute -right-2 -bottom-7 hidden \x74ranslate-z-24 \x61nimate-float-slow items-center gap-3 rounded-2xl px-4 py-3 \x73hadow-glow-cyan \x73m:\x66lex lg:-right-8"}>
                <span className={"flex size-9 items-center justify-center rounded-xl \x62g-neon-cyan/\x315 text-neon-cyan"}>
                  <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m21 21-4.34-4.34" />
                    <circle cx="11" cy="11" r="8" />
                  </svg>
                </span>
                <span>
                  <span className="block text-xs text-muted-foreground">"ai seo agency"</span>
                  <span className="flex items-center gap-1 font-display text-lg font-semibold">Rank #1 <svg className="size-4 text-success" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" /></svg></span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionResultsInNumbers() {
  return (
    <section className="relative px-5 py-10 sm:px-8" aria-label="Results in numbers">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        <div className="d4s-stat glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-cyan/\x310"} aria-hidden="true" />
          <p className="d4s-stat-num font-display text-neon-cyan">
            <span className="tabular-nums">
              <span aria-hidden="true">312%</span>
              <span className={"\x73r-only"}>312%</span>
            </span>
          </p>
          <p className="d4s-stat-label">Average organic traffic lift</p>
          <p className="d4s-stat-note">Across 12-month engagements</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-cyan/\x360"} aria-hidden="true" />
        </div>
        <div className="d4s-stat glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-blue/\x310"} aria-hidden="true" />
          <p className="d4s-stat-num font-display text-neon-blue">
            <span className="tabular-nums">
              <span aria-hidden="true">18,400+</span>
              <span className={"\x73r-only"}>18,400+</span>
            </span>
          </p>
          <p className="d4s-stat-label">Page-one keywords won</p>
          <p className="d4s-stat-note">Tracked across client portfolios</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-blue/\x360"} aria-hidden="true" />
        </div>
        <div className="d4s-stat glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-violet/\x310"} aria-hidden="true" />
          <p className="d4s-stat-num font-display text-neon-violet">
            <span className="tabular-nums">
              <span aria-hidden="true">$48M</span>
              <span className={"\x73r-only"}>$48M</span>
            </span>
          </p>
          <p className="d4s-stat-label">Revenue attributed to search</p>
          <p className="d4s-stat-note">Measured in client analytics</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-violet/\x360"} aria-hidden="true" />
        </div>
        <div className="d4s-stat glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-cyan/\x310"} aria-hidden="true" />
          <p className="d4s-stat-num font-display text-neon-cyan">
            <span className="tabular-nums">
              <span aria-hidden="true">97%</span>
              <span className={"\x73r-only"}>97%</span>
            </span>
          </p>
          <p className="d4s-stat-label">Client retention rate</p>
          <p className="d4s-stat-note">Year over year</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-cyan/\x360"} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}

function ImportedSectionSixSystemsOneGrowth() {
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="services">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/4 -left-40 size-112 \x62g-neon-violet/\x312"} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Services</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Six systems. <span className="text-gradient">One growth engine.</span></h2>
          <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>Every service runs on the same intelligence layer, so insights from one channel sharpen all the others.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <div className={"glass neon-border spotlight relative rounded-2xl group flex flex-col p-7 sm:col-span-2 lg:col-span-4 \x73m:\x67rid sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] \x73m:\x69tems-center sm:gap-8"} style={{ "--spot": "var(--neon-cyan)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex items-start justify-between">
                <span className={"flex size-14 items-center justify-center rounded-2xl \x62order transition-all duration-500 \x67roup-hover:\x73cale-110 \x67roup-hover:\x72otate-6 \x62g-neon-cyan/\x310 \x62order-neon-cyan/\x330 text-neon-cyan \x73hadow-glow-cyan"}>
                  <svg className="size-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 20v2" />
                    <path d="M12 2v2" />
                    <path d="M17 20v2" />
                    <path d="M17 2v2" />
                    <path d="M2 12h2" />
                    <path d="M2 17h2" />
                    <path d="M2 7h2" />
                    <path d="M20 12h2" />
                    <path d="M20 17h2" />
                    <path d="M20 7h2" />
                    <path d="M7 20v2" />
                    <path d="M7 2v2" />
                    <rect x="4" y="4" width="16" height="16" rx="2" />
                    <rect x="8" y="8" width="8" height="8" rx="1" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-muted-foreground">01</span>
              </div>
              <h3 className="mt-6 font-semibold text-2xl">Technical SEO Engineering</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Crawl, render and index diagnostics that remove every barrier between your site and search engines.</p>
              <ul className={"mt-5 gap-2 text-sm \x74ext-foreground/\x390 grid"}>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Core Web Vitals tuning</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Schema &amp; site architecture</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Log-file crawl analysis</li>
              </ul>
              <a className={"mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all \x67roup-hover:\x67ap-3 text-neon-cyan"} href="#contact">Discuss this service <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></a>
            </div>
            <div className="mt-7 min-w-0 sm:mt-0">
              <div className={"grid grid-cols-3 gap-3 rounded-2xl \x62order \x62order-border \x62g-surface/\x360 p-4 sm:grid-cols-1 sm:gap-4 lg:grid-cols-3"} aria-hidden="true">
                <div className={"flex flex-col items-center gap-1.5 \x73m:\x66lex-row sm:gap-3 \x6cg:\x66lex-col lg:gap-1.5"}>
                  <svg className={"size-14 \x2drotate-90"} viewBox="0 0 56 56">
                    <circle className={"\x73troke-secondary"} cx="28" cy="28" r="22" fill="none" strokeWidth="5" />
                    <circle className={"\x73troke-neon-cyan"} style={{ strokeDashoffset: "11.0584" } as CSSProperties} cx="28" cy="28" r="22" fill="none" strokeWidth="5" strokeLinecap="round" strokeDasharray="138.23007675795088" strokeDashoffset="138.23007675795088" />
                  </svg>
                  <div className={"text-center \x73m:\x74ext-left \x6cg:\x74ext-center"}>
                    <p className="font-mono text-sm text-foreground">1.2s</p>
                    <p className="text-[0.7rem] text-muted-foreground">Load</p>
                  </div>
                </div>
                <div className={"flex flex-col items-center gap-1.5 \x73m:\x66lex-row sm:gap-3 \x6cg:\x66lex-col lg:gap-1.5"}>
                  <svg className={"size-14 \x2drotate-90"} viewBox="0 0 56 56">
                    <circle className={"\x73troke-secondary"} cx="28" cy="28" r="22" fill="none" strokeWidth="5" />
                    <circle className={"\x73troke-neon-cyan"} style={{ strokeDashoffset: "19.3522" } as CSSProperties} cx="28" cy="28" r="22" fill="none" strokeWidth="5" strokeLinecap="round" strokeDasharray="138.23007675795088" strokeDashoffset="138.23007675795088" />
                  </svg>
                  <div className={"text-center \x73m:\x74ext-left \x6cg:\x74ext-center"}>
                    <p className="font-mono text-sm text-foreground">84ms</p>
                    <p className="text-[0.7rem] text-muted-foreground">Response</p>
                  </div>
                </div>
                <div className={"flex flex-col items-center gap-1.5 \x73m:\x66lex-row sm:gap-3 \x6cg:\x66lex-col lg:gap-1.5"}>
                  <svg className={"size-14 \x2drotate-90"} viewBox="0 0 56 56">
                    <circle className={"\x73troke-secondary"} cx="28" cy="28" r="22" fill="none" strokeWidth="5" />
                    <circle className={"\x73troke-neon-cyan"} style={{ strokeDashoffset: "4.1469" } as CSSProperties} cx="28" cy="28" r="22" fill="none" strokeWidth="5" strokeLinecap="round" strokeDasharray="138.23007675795088" strokeDashoffset="138.23007675795088" />
                  </svg>
                  <div className={"text-center \x73m:\x74ext-left \x6cg:\x74ext-center"}>
                    <p className="font-mono text-sm text-foreground">0.02</p>
                    <p className="text-[0.7rem] text-muted-foreground">Stability</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col p-7 lg:col-span-2" style={{ "--spot": "var(--neon-violet)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex items-start justify-between">
                <span className={"flex size-14 items-center justify-center rounded-2xl \x62order transition-all duration-500 \x67roup-hover:\x73cale-110 \x67roup-hover:\x72otate-6 \x62g-neon-violet/\x310 \x62order-neon-violet/\x330 text-neon-violet \x73hadow-glow-violet"}>
                  <svg className="size-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                    <path d="M9 13a4.5 4.5 0 0 0 3-4" />
                    <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
                    <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
                    <path d="M6 18a4 4 0 0 1-1.967-.516" />
                    <path d="M12 13h4" />
                    <path d="M12 18h6a2 2 0 0 1 2 2v1" />
                    <path d="M12 8h8" />
                    <path d="M16 8V5a2 2 0 0 1 2-2" />
                    <circle cx="16" cy="13" r=".5" />
                    <circle cx="18" cy="3" r=".5" />
                    <circle cx="20" cy="21" r=".5" />
                    <circle cx="20" cy="8" r=".5" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-muted-foreground">02</span>
              </div>
              <h3 className="mt-6 font-semibold text-xl">AI Content Engine</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Editor-led content, accelerated by models trained on your brand voice and your market's search intent.</p>
              <ul className={"mt-5 gap-2 text-sm \x74ext-foreground/\x390 grid"}>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Topic cluster mapping</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Expert-reviewed drafts</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Continuous content refresh</li>
              </ul>
              <a className={"mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all \x67roup-hover:\x67ap-3 text-neon-violet"} href="#contact">Discuss this service <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></a>
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col p-7 lg:col-span-2" style={{ "--spot": "var(--neon-blue)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex items-start justify-between">
                <span className={"flex size-14 items-center justify-center rounded-2xl \x62order transition-all duration-500 \x67roup-hover:\x73cale-110 \x67roup-hover:\x72otate-6 \x62g-neon-blue/\x310 \x62order-neon-blue/\x330 text-neon-blue \x73hadow-glow-blue"}>
                  <svg className="size-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34" />
                    <path d="M4 6h.01" />
                    <path d="M2.29 9.62A10 10 0 1 0 21.31 8.35" />
                    <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67" />
                    <path d="M12 18h.01" />
                    <path d="M17.99 11.66A6 6 0 0 1 15.77 16.67" />
                    <circle cx="12" cy="12" r="2" />
                    <path d="m13.41 10.59 5.66-5.66" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-muted-foreground">03</span>
              </div>
              <h3 className="mt-6 font-semibold text-xl">Predictive Keyword Intelligence</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Forecast demand before it peaks and claim the queries your competitors have not noticed yet.</p>
              <ul className={"mt-5 gap-2 text-sm \x74ext-foreground/\x390 grid"}>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Demand forecasting</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Intent classification</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Competitor gap radar</li>
              </ul>
              <a className={"mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all \x67roup-hover:\x67ap-3 text-neon-blue"} href="#contact">Discuss this service <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></a>
            </div>
          </div>
          <div className={"glass neon-border spotlight relative rounded-2xl group flex flex-col p-7 sm:col-span-2 lg:col-span-4 \x73m:\x67rid sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] \x73m:\x69tems-center sm:gap-8"} style={{ "--spot": "var(--neon-cyan)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex items-start justify-between">
                <span className={"flex size-14 items-center justify-center rounded-2xl \x62order transition-all duration-500 \x67roup-hover:\x73cale-110 \x67roup-hover:\x72otate-6 \x62g-neon-cyan/\x310 \x62order-neon-cyan/\x330 text-neon-cyan \x73hadow-glow-cyan"}>
                  <svg className="size-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                    <path d="M20 2v4" />
                    <path d="M22 4h-4" />
                    <circle cx="4" cy="20" r="2" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-muted-foreground">04</span>
              </div>
              <h3 className="mt-6 font-semibold text-2xl">AI Search Optimization</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Earn citations in AI answers and overviews, so your brand is named wherever people ask questions.</p>
              <ul className={"mt-5 gap-2 text-sm \x74ext-foreground/\x390 grid"}>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Answer-engine visibility</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Entity &amp; knowledge graph work</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-cyan" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>AI citation tracking</li>
              </ul>
              <a className={"mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all \x67roup-hover:\x67ap-3 text-neon-cyan"} href="#contact">Discuss this service <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></a>
            </div>
            <div className="mt-7 min-w-0 sm:mt-0">
              <div className={"rounded-2xl \x62order \x62order-border \x62g-surface/\x360 p-4"} aria-hidden="true">
                <p className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1.5 text-xs text-muted-foreground"}>Best platform for AI search?</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-neon-cyan"><svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" /></svg> AI answer</div>
                <div className={"mt-2 \x73pace-y-1.\x35"}>
                  <span className={"block h-1.5 \x6frigin-left rounded-full \x62g-foreground/\x325"} style={{ width: "100%", transform: "none" }} />
                  <span className={"block h-1.5 \x6frigin-left rounded-full \x62g-foreground/\x325"} style={{ width: "86%", transform: "none" }} />
                  <span className={"block h-1.5 \x6frigin-left rounded-full \x62g-foreground/\x325"} style={{ width: "60%", transform: "none" }} />
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  <span className={"rounded-full \x62order \x62order-neon-cyan/\x350 \x62g-neon-cyan/\x310 px-2.5 py-1 font-mono text-[0.7rem] text-neon-cyan \x73hadow-glow-cyan"}>Your brand · cited</span>
                  <span className={"rounded-full \x62order \x62order-border px-2.5 py-1 font-mono text-[0.7rem] text-muted-foreground"}>Source 2</span>
                </div>
              </div>
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col p-7 lg:col-span-3" style={{ "--spot": "var(--neon-blue)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex items-start justify-between">
                <span className={"flex size-14 items-center justify-center rounded-2xl \x62order transition-all duration-500 \x67roup-hover:\x73cale-110 \x67roup-hover:\x72otate-6 \x62g-neon-blue/\x310 \x62order-neon-blue/\x330 text-neon-blue \x73hadow-glow-blue"}>
                  <svg className="size-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="16" y="16" width="6" height="6" rx="1" />
                    <rect x="2" y="16" width="6" height="6" rx="1" />
                    <rect x="9" y="2" width="6" height="6" rx="1" />
                    <path d="M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3" />
                    <path d="M12 12V8" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-muted-foreground">05</span>
              </div>
              <h3 className="mt-6 font-semibold text-xl">Authority &amp; Digital PR</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Data-led stories and partnerships that earn links from publications your buyers already trust.</p>
              <ul className={"mt-5 gap-2 text-sm \x74ext-foreground/\x390 flex flex-wrap gap-x-5"}>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Editorial link earning</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Original data studies</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-blue" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Brand mention reclamation</li>
              </ul>
              <a className={"mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all \x67roup-hover:\x67ap-3 text-neon-blue"} href="#contact">Discuss this service <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></a>
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col p-7 lg:col-span-3" style={{ "--spot": "var(--neon-violet)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex min-w-0 grow flex-col">
              <div className="flex items-start justify-between">
                <span className={"flex size-14 items-center justify-center rounded-2xl \x62order transition-all duration-500 \x67roup-hover:\x73cale-110 \x67roup-hover:\x72otate-6 \x62g-neon-violet/\x310 \x62order-neon-violet/\x330 text-neon-violet \x73hadow-glow-violet"}>
                  <svg className="size-7" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
                    <path d="M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14" />
                    <path d="M8 6v8" />
                  </svg>
                </span>
                <span className="font-mono text-xs text-muted-foreground">06</span>
              </div>
              <h3 className="mt-6 font-semibold text-xl">Performance Media &amp; CRO</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Paid search, paid social and conversion testing tuned by the same signals that power your SEO.</p>
              <ul className={"mt-5 gap-2 text-sm \x74ext-foreground/\x390 flex flex-wrap gap-x-5"}>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Search &amp; social campaigns</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Landing page experiments</li>
                <li className="flex items-center gap-2.5"><svg className="size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>Full-funnel attribution</li>
              </ul>
              <a className={"mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all \x67roup-hover:\x67ap-3 text-neon-violet"} href="#contact">Discuss this service <svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionWatchYourGrowthAs() {
  const [metricId, setMetricId] = useState(METRICS[0].id);
  const [hovered, setHovered] = useState<number | null>(null);
  const [feedRunning, setFeedRunning] = useState(false);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    setFeedRunning(!prefersReducedMotion());
  }, []);
  useEffect(() => {
    if (!feedRunning) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), FEED_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [feedRunning]);
  const metric = METRICS.find((option) => option.id === metricId) ?? METRICS[0];
  const chart = useMemo(() => buildChart(metric.series), [metric]);
  const accent = ACCENT_CLASS[metric.accent];
  const color = ACCENT_VAR[metric.accent];
  const pointIndex = hovered ?? metric.series.length - 1;
  const point = chart.points[pointIndex];
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="platform">
      <div className="d4s-orbs" aria-hidden="true">
        <span className="d4s-orb d4s-orb--a" style={{ top: "10%", left: "-12%" }} />
        <span className="d4s-orb d4s-orb--b" style={{ bottom: "0%", right: "-10%" }} />
      </div>
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/3 right-[-12%] size-120 \x62g-neon-cyan/\x310"} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Live dashboard</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Watch your growth <span className="text-gradient">as it happens</span></h2>
          <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>Every client gets a live view of rankings, traffic and AI visibility. Explore this sample: switch the metric and move across the chart.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <div className="glass neon-border spotlight relative rounded-2xl flex flex-col p-5 sm:col-span-2 sm:p-7 lg:col-span-4 lg:row-span-2" style={{ "--spot": color, opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">{metric.label} · 12 months</p>
                <p className={`mt-2 font-display text-4xl font-semibold sm:text-5xl ${accent.text}`}>
                  <span className="tabular-nums">{formatMetric(metric, metric.total)}</span>
                </p>
                <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-success"><ArrowUp className="size-3.5" aria-hidden="true" /> {metric.delta}</p>
              </div>
              <div className={"flex flex-wrap gap-1 rounded-3xl \x62order \x62order-border \x62g-surface/\x370 p-1"} role="group" aria-label="Choose a metric">
                {METRICS.map((option) => {
                  const pressed = option.id === metric.id;
                  return (
                    <button
                      key={option.id}
                      className={pressed ? "relative min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm text-primary-foreground" : "relative min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm text-muted-foreground hover:text-foreground"}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => {
                        setMetricId(option.id);
                        setHovered(null);
                      }}
                    >
                      {pressed ? <span className={"\x62g-gradient-neon absolute inset-0 rounded-full \x73hadow-glow-cyan"} /> : null}
                      <span className="relative">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="relative mt-6 min-h-56 grow sm:min-h-72">
              <svg
                className="absolute inset-0 size-full touch-pan-y"
                viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                preserveAspectRatio="none"
                role="img"
                aria-label={`${metric.label} over twelve months, rising from ${formatMetric(metric, metric.series[0] ?? 0)} to ${formatMetric(metric, metric.total)}`}
                onPointerMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  const ratio = (event.clientX - rect.left) / rect.width;
                  setHovered(Math.max(0, Math.min(metric.series.length - 1, Math.round(ratio * (metric.series.length - 1)))));
                }}
                onPointerLeave={() => setHovered(null)}
              >
                <defs>
                  <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor={color} stopOpacity="0.32" />
                    <stop offset="1" stopColor={color} stopOpacity="0" />
                  </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((ratio) => (
                  <line key={ratio} className={"\x73troke-border"} x1="0" x2={CHART_W} y1={CHART_H * ratio} y2={CHART_H * ratio} strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
                ))}
                <path style={{ transition: `d 0.9s ${EASE}` }} fill="url(#dash-area)" d={chart.area} />
                <path style={{ transition: `d 0.9s ${EASE}, stroke 0.4s ease-out` }} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" d={chart.line} />
                {point ? <line style={{ transform: `translateX(${point.x}px)`, transition: "transform 0.25s ease-out" }} x1="0" x2="0" y1="0" y2={CHART_H} stroke={color} strokeOpacity="0.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" /> : null}
              </svg>
              {point ? (
                <div className="pointer-events-none absolute top-0 left-0" style={{ left: `${(point.x / CHART_W) * 100}%`, top: `${(point.y / CHART_H) * 100}%`, transition: "left 0.25s ease-out, top 0.25s ease-out" }} aria-hidden="true">
                  <span className={`absolute -top-1.5 -left-1.5 size-3 rounded-full ring-4 ring-background ${accent.dot} ${accent.glow}`} />
                  <span className={pointIndex > metric.series.length / 2 ? "glass absolute bottom-4 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap right-2" : "glass absolute bottom-4 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap left-2"}>
                    <span className="block text-muted-foreground">{MONTHS[pointIndex]}</span>
                    <span className="block font-mono text-sm text-foreground">{formatMetric(metric, metric.series[pointIndex] ?? 0)}</span>
                  </span>
                </div>
              ) : null}
            </div>
            <div className="mt-3 flex justify-between px-1 font-mono text-[0.65rem] text-muted-foreground" aria-hidden="true">
              {MONTHS.map((month, monthIndex) => (
                <span key={month} className={[monthIndex % 2 === 1 ? "hidden sm:inline" : "", monthIndex === pointIndex ? "text-foreground" : ""].filter(Boolean).join(" ") || undefined}>{month}</span>
              ))}
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl flex items-center gap-5 p-6 lg:col-span-2" style={{ "--spot": "var(--neon-violet)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="relative size-28 shrink-0">
              <svg className={"size-full \x2drotate-90"} viewBox="0 0 120 120" aria-hidden="true">
                <defs>
                  <linearGradient id="dash-score" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--neon-cyan)" />
                    <stop offset="1" stopColor="var(--neon-violet)" />
                  </linearGradient>
                </defs>
                <circle className={"\x73troke-secondary"} cx="60" cy="60" r="52" fill="none" strokeWidth="9" />
                <circle style={{ strokeDashoffset: "19.6035" } as CSSProperties} cx="60" cy="60" r="52" fill="none" stroke="url(#dash-score)" strokeWidth="9" strokeLinecap="round" strokeDasharray="326.7256359733385" strokeDashoffset="326.7256359733385" />
              </svg>
              <p className="absolute inset-0 flex items-center justify-center font-display text-3xl font-semibold">
                <span className="tabular-nums">
                  <span aria-hidden="true">94</span>
                  <span className={"\x73r-only"}>94</span>
                </span>
              </p>
            </div>
            <div className="min-w-0">
              <h3 className="text-base font-semibold">AI visibility score</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">Share of tracked questions where the brand is named</p>
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl p-6 lg:col-span-2" style={{ "--spot": "var(--neon-blue)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <h3 className="text-base font-semibold">Where visits come from</h3>
            <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
              <div className="relative size-28">
                <svg className={"size-full \x2drotate-90"} viewBox="0 0 42 42" aria-hidden="true">
                  <circle className={"\x73troke-secondary"} cx="21" cy="21" r="15.915" fill="none" strokeWidth="5" />
                  <circle className="transition-[stroke-width,opacity] duration-300" style={{ strokeDasharray: "56.5, 43.5" } as CSSProperties} cx="21" cy="21" r="15.915" fill="none" stroke="var(--neon-cyan)" strokeWidth="5" strokeDashoffset="0" opacity="1" strokeDasharray="0 100" />
                  <circle className="transition-[stroke-width,opacity] duration-300" style={{ strokeDasharray: "22.5, 77.5" } as CSSProperties} cx="21" cy="21" r="15.915" fill="none" stroke="var(--neon-violet)" strokeWidth="5" strokeDashoffset="-58" opacity="1" strokeDasharray="0 100" />
                  <circle className="transition-[stroke-width,opacity] duration-300" style={{ strokeDasharray: "16.5, 83.5" } as CSSProperties} cx="21" cy="21" r="15.915" fill="none" stroke="var(--neon-blue)" strokeWidth="5" strokeDashoffset="-82" opacity="1" strokeDasharray="0 100" />
                </svg>
                <p className="absolute inset-0 flex items-center justify-center font-display text-xl font-semibold" aria-hidden="true">58%</p>
              </div>
              <ul className={"min-w-0 \x73pace-y-1"}>
                <li className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors \x68over:\x62g-secondary/\x360"}>
                  <span className={"size-2 rounded-full \x62g-neon-cyan"} />
                  <span className="truncate text-muted-foreground">Organic search</span>
                  <span className="font-mono text-foreground">58%</span>
                </li>
                <li className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors \x68over:\x62g-secondary/\x360"}>
                  <span className={"size-2 rounded-full \x62g-neon-violet"} />
                  <span className="truncate text-muted-foreground">AI answers</span>
                  <span className="font-mono text-foreground">24%</span>
                </li>
                <li className={"grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors \x68over:\x62g-secondary/\x360"}>
                  <span className={"size-2 rounded-full \x62g-neon-blue"} />
                  <span className="truncate text-muted-foreground">Referral &amp; PR</span>
                  <span className="font-mono text-foreground">18%</span>
                </li>
              </ul>
            </div>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl p-6 lg:col-span-3" style={{ "--spot": "var(--neon-cyan)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <h3 className="text-base font-semibold">Biggest ranking climbs</h3>
            <ul className={"mt-4 \x73pace-y-3.\x35"}>
              <li>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                  <span className="truncate text-foreground">ai seo agency</span>
                  <span className="font-mono text-xs text-muted-foreground">#9 → <span className="text-sm text-neon-cyan">#1</span></span>
                </div>
                <div className={"mt-1.5 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                  <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "none" }} />
                </div>
              </li>
              <li>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                  <span className="truncate text-foreground">technical seo audit</span>
                  <span className="font-mono text-xs text-muted-foreground">#11 → <span className="text-sm text-neon-cyan">#2</span></span>
                </div>
                <div className={"mt-1.5 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                  <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "scaleX(0.954545)" }} />
                </div>
              </li>
              <li>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                  <span className="truncate text-foreground">predictive keyword research</span>
                  <span className="font-mono text-xs text-muted-foreground">#14 → <span className="text-sm text-neon-cyan">#3</span></span>
                </div>
                <div className={"mt-1.5 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                  <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "scaleX(0.909091)" }} />
                </div>
              </li>
              <li>
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
                  <span className="truncate text-foreground">answer engine optimization</span>
                  <span className="font-mono text-xs text-muted-foreground">#22 → <span className="text-sm text-neon-cyan">#4</span></span>
                </div>
                <div className={"mt-1.5 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                  <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "scaleX(0.863636)" }} />
                </div>
              </li>
            </ul>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl p-6 lg:col-span-3" style={{ "--spot": "var(--neon-violet)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex items-center justify-between gap-3">
              <h3 className="inline-flex min-w-0 items-center gap-2 text-base font-semibold">
                <svg className={feedRunning ? "size-4 shrink-0 text-neon-violet \x61nimate-pulse-glow" : "size-4 shrink-0 text-neon-violet"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
                  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
                  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
                  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
                <span className="truncate">Model activity</span>
              </h3>
              <button className="glass inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-foreground transition-colors hover:text-neon-cyan" type="button" onClick={() => setFeedRunning((value) => !value)}>
                {feedRunning ? <Pause className="size-3.5" aria-hidden="true" /> : <Play className="size-3.5" aria-hidden="true" />}
                {feedRunning ? "Pause feed" : "Play feed"}
              </button>
            </div>
            <ul className={"mt-4 \x73pace-y-2"}>
              {FEED_AGES.map((age, row) => {
                const position = tick - row + FEED_ITEMS.length * 1000;
                return (
                  <li key={tick - row} className={row === 0 && tick > 0 ? "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl \x62order \x62order-border \x62g-surface/\x360 px-3 py-2.5 text-sm" + " d4s-feed-in" : "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl \x62order \x62order-border \x62g-surface/\x360 px-3 py-2.5 text-sm"} style={{ opacity: 1 - row * 0.12, transition: "opacity 0.45s ease-out" }}>
                    <span className="truncate text-foreground">{FEED_ITEMS[position % FEED_ITEMS.length] ?? ""}</span>
                    <span className="font-mono text-[0.7rem] text-muted-foreground">{age}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <p className="mt-5 text-center text-xs text-muted-foreground">Sample data shown for illustration.</p>
      </div>
    </section>
  );
}

function ImportedSectionStrategistsWhoThinkIn() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="about">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div className="relative mx-auto w-full max-w-md lg:max-w-none" style={{ opacity: "1", transform: "none" }}>
          <div className="relative aspect-square" style={{ transform: "translateY(50px)" }}>
            <div className={"absolute inset-[6%] rounded-full \x62g-neon-blue/\x320 \x62lur-3xl"} aria-hidden="true" />
            <div className={"absolute inset-0 \x61nimate-spin-slow rounded-full \x62order \x62order-dashed \x62order-neon-cyan/\x330"} aria-hidden="true" />
            <div className={"absolute inset-[7%] \x61nimate-spin-reverse rounded-full \x62order \x62order-neon-violet/\x325"} aria-hidden="true">
              <span className={"absolute top-1/2 -left-1.5 size-3 rounded-full \x62g-neon-violet \x73hadow-glow-violet"} />
              <span className={"absolute -top-1.5 left-1/2 size-3 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />
            </div>
            <img className={"absolute inset-[4%] size-[92%] \x61nimate-float-slow rounded-full object-cover \x6dask-[\x72adial-gradient(\x63ircle,#\x3000_52%,\x74ransparent_72%)]"} src="/site-assets/373a84cb1a6f7fa3.webp" alt="Glowing sphere of connected neural nodes surrounded by floating data panels" width="900" height="900" loading="lazy" />
          </div>
          <div className={"glass neon-border absolute bottom-2 left-0 \x61nimate-float rounded-2xl px-4 py-3 sm:left-2"}>
            <p className="text-xs text-muted-foreground">Signals processed today</p>
            <p className="font-display text-xl font-semibold text-neon-cyan">4,218,907</p>
          </div>
          <div className={"glass neon-border absolute top-4 right-0 \x61nimate-float-slow rounded-2xl px-4 py-3 sm:right-2"}>
            <p className="text-xs text-muted-foreground">Model confidence</p>
            <p className="font-display text-xl font-semibold text-neon-violet">91%</p>
          </div>
        </div>
        <div className="min-w-0">
          <div className="max-w-2xl">
            <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />About D4S</p>
            <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Strategists who think in <span className="text-gradient">data and neurons</span></h2>
            <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>We are a team of search engineers, editors and data scientists. We built our own intelligence layer so brands can see where search is heading and get there first.</p>
          </div>
          <div className={"mt-9 \x73pace-y-5"}>
            <div className="flex gap-4" style={{ opacity: "1", transform: "none" }}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-xl \x62order \x62order-neon-cyan/\x330 \x62g-neon-cyan/\x310 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                  <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                  <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                  <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                  <circle cx="12" cy="12" r="3" />
                  <path d="m16 16-1.9-1.9" />
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">Signal over noise</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Our models read millions of search signals a day and surface the handful that move revenue.</p>
              </div>
            </div>
            <div className="flex gap-4" style={{ opacity: "1", transform: "none" }}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-xl \x62order \x62order-neon-cyan/\x330 \x62g-neon-cyan/\x310 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">Human-led, always</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Strategists and editors make every call. AI does the heavy lifting, never the thinking.</p>
              </div>
            </div>
            <div className="flex gap-4" style={{ opacity: "1", transform: "none" }}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-xl \x62order \x62order-neon-cyan/\x330 \x62g-neon-cyan/\x310 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                </svg>
              </span>
              <div className="min-w-0">
                <h3 className="text-base font-semibold">Transparent by default</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">A live dashboard shows what we shipped, what it changed and what comes next.</p>
              </div>
            </div>
          </div>
          <div className={"glass mt-9 \x73pace-y-4 rounded-2xl p-5"}>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0 text-muted-foreground">Search signals analysed daily</span>
                <span className="shrink-0 font-mono text-foreground">4.2M</span>
              </div>
              <div className={"mt-2 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "scaleX(0.92)" }} />
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0 text-muted-foreground">Recommendations shipped within a sprint</span>
                <span className="shrink-0 font-mono text-foreground">84%</span>
              </div>
              <div className={"mt-2 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "scaleX(0.84)" }} />
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className="flex items-baseline justify-between gap-4 text-sm">
                <span className="min-w-0 text-muted-foreground">Forecast accuracy on traffic models</span>
                <span className="shrink-0 font-mono text-foreground">91%</span>
              </div>
              <div className={"mt-2 h-1.5 overflow-hidden rounded-full \x62g-secondary"}>
                <div className={"\x62g-gradient-neon h-full \x6frigin-left rounded-full"} style={{ transform: "scaleX(0.91)" }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionProofMeasuredInCompounding() {
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="work">
      <div className={"\x67rid-bg absolute inset-0 opacity-60"} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Case studies</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Proof, measured in <span className="text-gradient">compounding growth</span></h2>
          <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>A look at how brands in three different markets turned search into their strongest channel.</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col overflow-hidden p-7" style={{ "--spot": "var(--neon-cyan)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="d4s-media mb-6">
              <div className={"size-full transition-transform duration-700 ease-out \x67roup-hover:\x73cale-105"}>
                <img className="size-full object-cover" style={{ opacity: "1", transform: "none" }} src="/site-assets/a3da2358305e7eb3.webp" alt="Glowing figure made of connected points with a heartbeat line and floating medical data panels" width="1200" height="750" loading="lazy" />
                <span className={"\x62g-gradient-neon absolute inset-0"} style={{ transform: "translateX(101%)" }} aria-hidden="true" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">Digital healthcare</p>
                <h3 className="mt-2 truncate text-2xl font-semibold">Lumen Health</h3>
              </div>
              <span className={"flex size-10 shrink-0 items-center justify-center rounded-full \x62order transition-transform duration-500 \x67roup-hover:\x72otate-45 \x62order-neon-cyan/\x330 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </div>
            <div className={"mt-6 rounded-xl \x62order \x62order-border \x62g-surface/\x360 p-3"}>
              <div className="flex items-center justify-between font-mono text-[0.7rem] text-muted-foreground">
                <span>Organic traffic · 12 months</span>
                <span className="text-neon-cyan">▲ trending</span>
              </div>
              <svg className="h-16 w-full" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="spark-0" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--neon-cyan)" stopOpacity="0.35" />
                    <stop offset="1" stopColor="var(--neon-cyan)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path style={{ opacity: "1" }} d="M0.0,56.0 L18.2,54.6 L36.4,55.3 L54.5,51.9 L72.7,49.1 L90.9,49.8 L109.1,43.7 L127.3,40.2 L145.5,35.4 L163.6,25.8 L181.8,19.7 L200.0,8.0 L200,60 L0,60 Z" fill="url(#spark-0)" />
                <path d="M0.0,56.0 L18.2,54.6 L36.4,55.3 L54.5,51.9 L72.7,49.1 L90.9,49.8 L109.1,43.7 L127.3,40.2 L145.5,35.4 L163.6,25.8 L181.8,19.7 L200.0,8.0" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="1 0" {...({ pathLength: "1" } as any)} />
              </svg>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <dd className="font-display text-3xl font-semibold text-neon-cyan">
                  <span className="tabular-nums">
                    <span aria-hidden="true">428%</span>
                    <span className={"\x73r-only"}>428%</span>
                  </span>
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">Organic sessions</dt>
              </div>
              <div className="min-w-0">
                <dd className="font-display text-3xl font-semibold text-neon-cyan">
                  <span className="tabular-nums">
                    <span aria-hidden="true">3.6x</span>
                    <span className={"\x73r-only"}>3.6x</span>
                  </span>
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">Booked consultations</dt>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Rebuilt site architecture and launched 140 clinician-reviewed topic hubs to own high-intent care queries.</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Technical SEO</li>
              <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Content engine</li>
            </ul>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col overflow-hidden p-7" style={{ "--spot": "var(--neon-blue)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="d4s-media mb-6">
              <div className={"size-full transition-transform duration-700 ease-out \x67roup-hover:\x73cale-105"}>
                <img className="size-full object-cover" style={{ opacity: "1", transform: "none" }} src="/site-assets/67cfb508a5d5cf9f.webp" alt="Glowing shopping bags and parcels in front of a rising chart" width="1200" height="750" loading="lazy" />
                <span className={"\x62g-gradient-neon absolute inset-0"} style={{ transform: "translateX(101%)" }} aria-hidden="true" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">E-commerce</p>
                <h3 className="mt-2 truncate text-2xl font-semibold">Northwind Commerce</h3>
              </div>
              <span className={"flex size-10 shrink-0 items-center justify-center rounded-full \x62order transition-transform duration-500 \x67roup-hover:\x72otate-45 \x62order-neon-blue/\x330 text-neon-blue"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </div>
            <div className={"mt-6 rounded-xl \x62order \x62order-border \x62g-surface/\x360 p-3"}>
              <div className="flex items-center justify-between font-mono text-[0.7rem] text-muted-foreground">
                <span>Organic traffic · 12 months</span>
                <span className="text-neon-blue">▲ trending</span>
              </div>
              <svg className="h-16 w-full" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="spark-1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--neon-blue)" stopOpacity="0.35" />
                    <stop offset="1" stopColor="var(--neon-blue)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path style={{ opacity: "1" }} d="M0.0,56.0 L18.2,55.2 L36.4,53.6 L54.5,54.4 L72.7,50.4 L90.9,46.4 L109.1,47.2 L127.3,40.0 L145.5,32.8 L163.6,28.0 L181.8,19.2 L200.0,8.0 L200,60 L0,60 Z" fill="url(#spark-1)" />
                <path d="M0.0,56.0 L18.2,55.2 L36.4,53.6 L54.5,54.4 L72.7,50.4 L90.9,46.4 L109.1,47.2 L127.3,40.0 L145.5,32.8 L163.6,28.0 L181.8,19.2 L200.0,8.0" fill="none" stroke="var(--neon-blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="1 0" {...({ pathLength: "1" } as any)} />
              </svg>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <dd className="font-display text-3xl font-semibold text-neon-blue">
                  <span className="tabular-nums">
                    <span aria-hidden="true">$2.9M</span>
                    <span className={"\x73r-only"}>$2.9M</span>
                  </span>
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">Added organic revenue</dt>
              </div>
              <div className="min-w-0">
                <dd className="font-display text-3xl font-semibold text-neon-blue">
                  <span className="tabular-nums">
                    <span aria-hidden="true">1,240+</span>
                    <span className={"\x73r-only"}>1,240+</span>
                  </span>
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">Top-3 rankings</dt>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Predictive keyword models guided a category overhaul across 12,000 products before peak season.</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Keyword intelligence</li>
              <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>CRO</li>
            </ul>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col overflow-hidden p-7" style={{ "--spot": "var(--neon-violet)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="d4s-media mb-6">
              <div className={"size-full transition-transform duration-700 ease-out \x67roup-hover:\x73cale-105"}>
                <img className="size-full object-cover" style={{ opacity: "1", transform: "none" }} src="/site-assets/53cf7b3d753c18a3.webp" alt="Glowing cloud of connected points above rows of servers" width="1200" height="750" loading="lazy" />
                <span className={"\x62g-gradient-neon absolute inset-0"} style={{ transform: "translateX(101%)" }} aria-hidden="true" />
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">B2B SaaS</p>
                <h3 className="mt-2 truncate text-2xl font-semibold">Vertex Cloud</h3>
              </div>
              <span className={"flex size-10 shrink-0 items-center justify-center rounded-full \x62order transition-transform duration-500 \x67roup-hover:\x72otate-45 \x62order-neon-violet/\x330 text-neon-violet"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M7 7h10v10" />
                  <path d="M7 17 17 7" />
                </svg>
              </span>
            </div>
            <div className={"mt-6 rounded-xl \x62order \x62order-border \x62g-surface/\x360 p-3"}>
              <div className="flex items-center justify-between font-mono text-[0.7rem] text-muted-foreground">
                <span>Organic traffic · 12 months</span>
                <span className="text-neon-violet">▲ trending</span>
              </div>
              <svg className="h-16 w-full" viewBox="0 0 200 60" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="spark-2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--neon-violet)" stopOpacity="0.35" />
                    <stop offset="1" stopColor="var(--neon-violet)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path style={{ opacity: "1" }} d="M0.0,56.0 L18.2,55.2 L36.4,53.7 L54.5,50.7 L72.7,51.4 L90.9,46.9 L109.1,43.8 L127.3,38.5 L145.5,35.4 L163.6,27.0 L181.8,18.7 L200.0,8.0 L200,60 L0,60 Z" fill="url(#spark-2)" />
                <path d="M0.0,56.0 L18.2,55.2 L36.4,53.7 L54.5,50.7 L72.7,51.4 L90.9,46.9 L109.1,43.8 L127.3,38.5 L145.5,35.4 L163.6,27.0 L181.8,18.7 L200.0,8.0" fill="none" stroke="var(--neon-violet)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" strokeDasharray="1 0" {...({ pathLength: "1" } as any)} />
              </svg>
            </div>
            <dl className="mt-6 grid grid-cols-2 gap-4">
              <div className="min-w-0">
                <dd className="font-display text-3xl font-semibold text-neon-violet">
                  <span className="tabular-nums">
                    <span aria-hidden="true">212%</span>
                    <span className={"\x73r-only"}>212%</span>
                  </span>
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">Qualified pipeline</dt>
              </div>
              <div className="min-w-0">
                <dd className="font-display text-3xl font-semibold text-neon-violet">
                  <span className="tabular-nums">
                    <span aria-hidden="true">64%</span>
                    <span className={"\x73r-only"}>64%</span>
                  </span>
                </dd>
                <dt className="mt-1 text-xs text-muted-foreground">AI answer share of voice</dt>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">Positioned the brand inside AI answers and comparison queries, doubling qualified pipeline from search.</p>
            <ul className="mt-auto flex flex-wrap gap-2 pt-6">
              <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>AI search</li>
              <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Digital PR</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionBuiltDifferentFromA() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="why">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-10 right-[-10%] size-120 \x62g-neon-blue/\x312"} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Why choose us</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Built different from a <span className="text-gradient">traditional agency</span></h2>
          <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>Less guesswork, faster shipping and a clear line from every task to revenue.</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="glass neon-border spotlight relative rounded-2xl p-6" style={{ opacity: "1", transform: "perspective(1100px)" }}>
              <span className={"flex size-12 items-center justify-center rounded-xl \x62order \x62g-neon-cyan/\x310 \x62order-neon-cyan/\x330 text-neon-cyan \x73hadow-glow-cyan"}>
                <svg className="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m12 14 4-4" />
                  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold">Speed to impact</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">First technical wins ship in week two, not quarter two.</p>
            </div>
            <div className="glass neon-border spotlight relative rounded-2xl p-6" style={{ opacity: "1", transform: "perspective(1100px)" }}>
              <span className={"flex size-12 items-center justify-center rounded-xl \x62order \x62g-neon-blue/\x310 \x62order-neon-blue/\x330 text-neon-blue \x73hadow-glow-blue"}>
                <svg className="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold">Revenue, not rankings</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Every roadmap item is tied to pipeline or sales you can measure.</p>
            </div>
            <div className="glass neon-border spotlight relative rounded-2xl p-6" style={{ opacity: "1", transform: "perspective(1100px)" }}>
              <span className={"flex size-12 items-center justify-center rounded-xl \x62order \x62g-neon-violet/\x310 \x62order-neon-violet/\x330 text-neon-violet \x73hadow-glow-violet"}>
                <svg className="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="8" height="8" x="3" y="3" rx="2" />
                  <path d="M7 11v4a2 2 0 0 0 2 2h4" />
                  <rect width="8" height="8" x="13" y="13" rx="2" />
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold">One connected team</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">SEO, content, PR and paid media plan from one shared signal layer.</p>
            </div>
            <div className="glass neon-border spotlight relative rounded-2xl p-6" style={{ opacity: "1", transform: "perspective(1100px)" }}>
              <span className={"flex size-12 items-center justify-center rounded-xl \x62order \x62g-neon-cyan/\x310 \x62order-neon-cyan/\x330 text-neon-cyan \x73hadow-glow-cyan"}>
                <svg className="size-6" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                  <path d="m19 9-5 5-4-4-3 3" />
                </svg>
              </span>
              <h3 className="mt-5 text-lg font-semibold">Forecasts you can plan on</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Traffic and revenue projections before you commit a budget.</p>
            </div>
          </div>
          <div className="glass neon-border relative rounded-2xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3" style={{ opacity: "1", transform: "none" }}>
              <h3 className="text-lg font-semibold">D4S vs. a traditional agency</h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5"><span className={"size-2 rounded-full \x62g-neon-cyan"} />D4S</span>
                <span className="inline-flex items-center gap-1.5"><span className={"size-2 rounded-full \x62g-muted-foreground/\x350"} />Traditional</span>
              </div>
            </div>
            <div className={"mt-7 \x73pace-y-7"}>
              <div style={{ opacity: "1", transform: "none" }}>
                <p className="text-sm font-medium">Time to first measurable results</p>
                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3">
                  <div className={"h-2 overflow-hidden rounded-full \x62g-secondary"}>
                    <div className={"h-full rounded-full \x62g-gradient-neon \x73hadow-glow-cyan"} style={{ width: "88%" }} />
                  </div>
                  <span className="text-right font-mono text-xs text-neon-cyan">6 weeks</span>
                </div>
                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3">
                  <div className={"h-2 overflow-hidden rounded-full \x62g-secondary"}>
                    <div className={"h-full rounded-full \x62g-muted-foreground/\x340"} style={{ width: "38%" }} />
                  </div>
                  <span className="text-right font-mono text-xs text-muted-foreground">5 months</span>
                </div>
              </div>
              <div style={{ opacity: "1", transform: "none" }}>
                <p className="text-sm font-medium">Content velocity per month</p>
                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3">
                  <div className={"h-2 overflow-hidden rounded-full \x62g-secondary"}>
                    <div className={"h-full rounded-full \x62g-gradient-neon \x73hadow-glow-cyan"} style={{ width: "94%" }} />
                  </div>
                  <span className="text-right font-mono text-xs text-neon-cyan">40+ assets</span>
                </div>
                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3">
                  <div className={"h-2 overflow-hidden rounded-full \x62g-secondary"}>
                    <div className={"h-full rounded-full \x62g-muted-foreground/\x340"} style={{ width: "31%" }} />
                  </div>
                  <span className="text-right font-mono text-xs text-muted-foreground">8 assets</span>
                </div>
              </div>
              <div style={{ opacity: "1", transform: "none" }}>
                <p className="text-sm font-medium">Reporting transparency</p>
                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3">
                  <div className={"h-2 overflow-hidden rounded-full \x62g-secondary"}>
                    <div className={"h-full rounded-full \x62g-gradient-neon \x73hadow-glow-cyan"} style={{ width: "100%" }} />
                  </div>
                  <span className="text-right font-mono text-xs text-neon-cyan">Live</span>
                </div>
                <div className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3">
                  <div className={"h-2 overflow-hidden rounded-full \x62g-secondary"}>
                    <div className={"h-full rounded-full \x62g-muted-foreground/\x340"} style={{ width: "45%" }} />
                  </div>
                  <span className="text-right font-mono text-xs text-muted-foreground">Monthly PDF</span>
                </div>
              </div>
            </div>
            <p className="mt-7 text-xs text-muted-foreground" style={{ opacity: "1", transform: "none" }}>Illustrative comparison based on typical engagement timelines.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionFromFirstScanTo() {
  const gridRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const found = stepRefs.current.findIndex((node) => node === entry.target);
          if (found >= 0) setActive(found);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const node of stepRefs.current) if (node) observer.observe(node);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const update = () => {
      const grid = gridRef.current;
      if (!grid) return;
      const rect = grid.getBoundingClientRect();
      const value = rect.height > 0 ? (window.innerHeight * 0.6 - rect.top) / rect.height : 0;
      setProgress(Math.min(1, Math.max(0, Math.round(value * 500) / 500)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  const current = PROCESS_STEPS[active] ?? PROCESS_STEPS[0];
  if (!current) return null;
  const CurrentIcon = current.icon;
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="process">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Workflow</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>From first scan to <span className="text-gradient">scaled growth</span> in four steps</h2>
          <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>A clear, repeatable process, so you always know what is happening and why.</p>
        </div>
        <div ref={gridRef} className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className={"hidden \x6cg:\x62lock"} aria-hidden="true">
            <div className="glass neon-border sticky top-28 flex h-[min(34rem,calc(100vh-9rem))] flex-col overflow-hidden rounded-3xl p-8">
              <div className={"\x67rid-bg absolute inset-0 opacity-70"} />
              <div className="relative flex items-center justify-between font-mono text-xs">
                <span key={active} className="d4s-fade-up text-neon-violet">STEP 0{active + 1} · {current.duration}</span>
                <span className="flex gap-1.5">
                  {PROCESS_STEPS.map((step, index) => (
                    <span key={step.title} className={index === active ? "h-1 rounded-full transition-all duration-500 w-8 \x62g-neon-cyan \x73hadow-glow-cyan" : "h-1 rounded-full transition-all duration-500 w-3 bg-border"} />
                  ))}
                </span>
              </div>
              <div className="relative flex min-h-0 grow items-center justify-center">
                <span key={active} className="text-gradient absolute -right-1 -bottom-4 font-display text-[11rem] leading-none font-semibold" style={{ opacity: "0.22", transform: "none" }}>{active + 1}</span>
                <div className={"relative aspect-square \x70erspective-[\x3900px] h-full max-h-64"}>
                  <div className={"absolute inset-[12%] rounded-full \x62g-neon-blue/\x320 \x62lur-3xl"} aria-hidden="true" />
                  <div className={"absolute inset-0 \x74ransform-3d"} style={{ transform: `rotateX(${18 - 30 * progress}deg) rotateY(${-30 + 330 * progress}deg)`, transition: "transform 0.2s ease-out" }} aria-hidden="true">
                    <span className={"absolute inset-0 \x61nimate-holo-ring rounded-full \x62order \x62order-neon-cyan/\x360 \x73hadow-glow-cyan [--tilt:rotateX(72deg)]"}>
                      <span className={"absolute -top-1.5 left-1/2 size-3 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />
                    </span>
                    <span className={"absolute inset-[9%] \x61nimate-holo-ring-reverse rounded-full \x62order \x62order-neon-violet/\x360 \x73hadow-glow-violet [--tilt:rotateY(70deg)]"}>
                      <span className={"absolute top-1/2 -left-1.5 size-3 rounded-full \x62g-neon-violet \x73hadow-glow-violet"} />
                    </span>
                    <span className={"absolute inset-[18%] \x61nimate-holo-ring rounded-full \x62order \x62order-dashed \x62order-neon-blue/\x360 [--tilt:rotateX(48deg)_rotateY(42deg)]"}>
                      <span className={"absolute -bottom-1 left-1/2 size-2 rounded-full \x62g-neon-blue \x73hadow-glow-blue"} />
                    </span>
                    <span className={"glass absolute top-[14%] right-[6%] h-10 w-16 \x74ranslate-z-24 rounded-lg \x62order-neon-cyan/\x340 opacity-70"} />
                    <span className={"glass absolute bottom-[16%] left-[4%] h-12 w-20 \x2dtranslate-z-20 rounded-lg \x62order-neon-violet/\x340 opacity-60"} />
                  </div>
                  <div className={"holo-core absolute inset-[31%] flex \x61nimate-float-slow items-center justify-center rounded-full text-foreground"}>
                    <span key={active} className="d4s-fade-up">
                      <CurrentIcon className="size-8" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
              <div key={active} className="d4s-fade-up relative flex items-end justify-between gap-6">
                <p className="font-display text-3xl font-semibold">{current.title}</p>
                <p className="shrink-0 text-right">
                  <span className="block font-display text-3xl font-semibold text-neon-cyan">{current.stat.value}</span>
                  <span className="block text-xs text-muted-foreground">{current.stat.label}</span>
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-6 w-px bg-border" aria-hidden="true">
              <div className={"\x62g-gradient-neon size-full \x6frigin-top \x73hadow-glow-cyan"} style={{ transform: `scaleY(${progress})`, transition: "transform 0.2s ease-out" }} />
            </div>
            <ol className={"relative \x73pace-y-12 \x6cg:\x73pace-y-0"}>
              {PROCESS_STEPS.map((step, index) => {
                const isActive = index === active;
                const Icon = step.icon;
                return (
                  <li
                    key={step.title}
                    ref={(node) => {
                      stepRefs.current[index] = node;
                    }}
                    className="relative flex flex-col justify-center pl-18 lg:min-h-[58vh]"
                  >
                    <div className={isActive ? "transition-opacity duration-500" : "transition-opacity duration-500 lg:opacity-45"}>
                      <span className={isActive ? "absolute top-0 left-0 flex size-12 items-center justify-center rounded-full \x62order bg-background transition-all duration-500 lg:top-1/2 \x6cg:\x2dtranslate-y-1/\x32 \x73cale-110 \x62order-neon-cyan text-neon-cyan \x73hadow-glow-cyan" : "absolute top-0 left-0 flex size-12 items-center justify-center rounded-full \x62order bg-background transition-all duration-500 lg:top-1/2 \x6cg:\x2dtranslate-y-1/\x32 \x62order-neon-cyan/\x330 \x74ext-neon-cyan/\x370"}>
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <p className="font-mono text-xs text-neon-violet">STEP 0{index + 1} · {step.duration}</p>
                      <h3 className="mt-2 text-xl font-semibold lg:text-3xl">{step.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">{step.text}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {step.outputs.map((output) => (
                          <li key={output} className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>{output}</li>
                        ))}
                      </ul>
                      <p className={"mt-5 text-sm text-muted-foreground \x6cg:\x68idden"}><span className="font-display text-lg font-semibold text-neon-cyan">{step.stat.value}</span> {step.stat.label}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionClientTestimonials() {
  const count = TESTIMONIALS.length;
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(false);
  const dragStart = useRef<number | null>(null);
  useEffect(() => {
    setPlaying(!prefersReducedMotion());
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setDirection(1);
      setIndex((value) => (value + 1) % count);
    }, TESTIMONIAL_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [playing, count, index]);
  const go = (next: number, towards: number) => {
    setDirection(towards);
    setIndex((next + count) % count);
  };
  const testimonial = TESTIMONIALS[index] ?? TESTIMONIALS[0];
  if (!testimonial) return null;
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="testimonials" aria-label="Client testimonials">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/3 left-1/2 size-136 \x2dtranslate-x-1/\x32 \x62g-neon-violet/\x312"} aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Testimonials</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Trusted by teams who <span className="text-gradient">measure everything</span></h2>
        </div>
        <div className="glass neon-border relative mt-14 overflow-hidden rounded-3xl p-7 sm:p-12">
          <svg className={"absolute top-6 right-6 size-16 \x74ext-neon-cyan/\x315 sm:size-24"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
            <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
          </svg>
          <div className="relative min-h-80 sm:min-h-72" aria-live={playing ? "off" : "polite"}>
            <figure
              key={index}
              className="d4s-testimonial-in cursor-grab touch-pan-y select-none active:cursor-grabbing"
              style={{ "--d4s-from": `${direction * 60}px`, touchAction: "pan-y" } as CSSProperties}
              draggable="false"
              onPointerDown={(event) => {
                dragStart.current = event.clientX;
              }}
              onPointerUp={(event) => {
                const start = dragStart.current;
                dragStart.current = null;
                if (start === null) return;
                const offset = event.clientX - start;
                if (offset < -60) go(index + 1, 1);
                else if (offset > 60) go(index - 1, -1);
              }}
              onPointerCancel={() => {
                dragStart.current = null;
              }}
            >
              <div className="flex gap-1 text-neon-cyan" role="img" aria-label="Rated 5 out of 5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="d4s-pullquote mt-6">“{testimonial.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="bg-gradient-neon flex size-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-primary-foreground">{testimonial.initials}</span>
                <span className="min-w-0">
                  <span className="block font-semibold">{testimonial.name}</span>
                  <span className="block text-sm text-muted-foreground">{testimonial.role}</span>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className={"relative mt-8 flex flex-wrap items-center justify-between gap-4 \x62order-t \x62order-border pt-6"}>
            <div className="flex items-center gap-1">
              {TESTIMONIALS.map((item, dot) => (
                <button key={item.name} className="flex size-8 items-center justify-center" type="button" aria-label={`Show testimonial ${dot + 1} of ${count}`} aria-current={dot === index ? "true" : undefined} onClick={() => go(dot, dot > index ? 1 : -1)}>
                  <span className={dot === index ? "h-1.5 rounded-full transition-all duration-500 \x62g-gradient-neon w-8 \x73hadow-glow-cyan" : "h-1.5 rounded-full transition-all duration-500 w-2.5 \x62g-muted-foreground/\x340"} />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:text-neon-cyan" type="button" onClick={() => setPlaying((value) => !value)}>
                {playing ? <Pause className="size-4" aria-hidden="true" /> : <Play className="size-4" aria-hidden="true" />}
                {playing ? "Pause" : "Play"}
              </button>
              <button className={"glass inline-flex size-11 items-center justify-center rounded-full transition-colors \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan"} type="button" aria-label="Previous testimonial" onClick={() => go(index - 1, -1)}>
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button className={"glass inline-flex size-11 items-center justify-center rounded-full transition-colors \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan"} type="button" aria-label="Next testimonial" onClick={() => go(index + 1, 1)}>
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionClearPlansSeriousReturns() {
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="pricing">
      <div className="d4s-orbs" aria-hidden="true">
        <span className="d4s-orb d4s-orb--a" style={{ top: "20%", left: "50%", marginLeft: "-17rem" }} />
        <span className="d4s-orb d4s-orb--b" style={{ bottom: "-6%", right: "-8%" }} />
      </div>
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Pricing</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Clear plans. <span className="text-gradient">Serious returns.</span></h2>
          <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>Every plan includes a forecast, a live dashboard and a named strategist. No setup fees.</p>
        </div>
        <div className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          <div className="glass neon-border spotlight relative rounded-2xl flex flex-col p-8" style={{ opacity: "1", transform: "perspective(1100px)" }}>
            <h3 className="eyebrow text-neon-cyan">Launch</h3>
            <p className="mt-5 flex items-baseline gap-1">
              <span className="font-display text-5xl font-semibold">$1,900</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">For growing brands building a solid search foundation.</p>
            <span className={"my-7 block h-px \x62g-linear-to-r \x66rom-transparent \x76ia-border \x74o-transparent"} aria-hidden="true" />
            <ul className={"\x73pace-y-3 text-sm"}>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-cyan/\x310 text-neon-cyan"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Full technical audit</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-cyan/\x310 text-neon-cyan"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>20 tracked keyword clusters</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-cyan/\x310 text-neon-cyan"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>4 AI-assisted articles a month</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-cyan/\x310 text-neon-cyan"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Monthly strategy call</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-cyan/\x310 text-neon-cyan"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Live reporting dashboard</span>
              </li>
            </ul>
            <span className="inline-flex mt-auto w-full pt-9" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 glass rounded-full font-semibold text-foreground transition-colors duration-300 \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan h-12 px-7 text-base w-full"} href="#contact">Start with Launch</a>
            </span>
          </div>
          <div className={"glass neon-border spotlight relative rounded-2xl flex flex-col p-8 \x73hadow-panel lg:-my-4 lg:py-12 \x62efore:\x6fpacity-100"} style={{ opacity: "1", transform: "perspective(1100px)" }}>
            <span className={"\x62g-gradient-neon absolute -top-3.5 left-1/2 inline-flex \x2dtranslate-x-1/\x32 items-center gap-1.5 rounded-full px-4 py-1 text-xs font-semibold whitespace-nowrap text-primary-foreground \x73hadow-glow-cyan"}><svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" /><path d="M20 2v4" /><path d="M22 4h-4" /><circle cx="4" cy="20" r="2" /></svg> Most popular</span>
            <h3 className="eyebrow text-neon-blue">Growth</h3>
            <p className="mt-5 flex items-baseline gap-1">
              <span className="font-display text-5xl font-semibold">$4,500</span>
              <span className="text-sm text-muted-foreground">/month</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">For teams ready to make search their main growth channel.</p>
            <span className={"my-7 block h-px \x62g-linear-to-r \x66rom-transparent \x76ia-border \x74o-transparent"} aria-hidden="true" />
            <ul className={"\x73pace-y-3 text-sm"}>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-blue/\x310 text-neon-blue"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Everything in Launch</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-blue/\x310 text-neon-blue"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Predictive keyword intelligence</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-blue/\x310 text-neon-blue"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>12 expert-reviewed articles a month</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-blue/\x310 text-neon-blue"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Digital PR &amp; link earning</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-blue/\x310 text-neon-blue"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>AI search visibility tracking</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-blue/\x310 text-neon-blue"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Fortnightly sprint reviews</span>
              </li>
            </ul>
            <span className="inline-flex mt-auto w-full pt-9" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-full \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-12 px-7 text-base w-full"} href="#contact">Choose Growth</a>
            </span>
          </div>
          <div className="glass neon-border spotlight relative rounded-2xl flex flex-col p-8" style={{ opacity: "1", transform: "perspective(1100px)" }}>
            <h3 className="eyebrow text-neon-violet">Scale</h3>
            <p className="mt-5 flex items-baseline gap-1">
              <span className="font-display text-5xl font-semibold">Custom</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">For enterprises and multi-market brands with complex needs.</p>
            <span className={"my-7 block h-px \x62g-linear-to-r \x66rom-transparent \x76ia-border \x74o-transparent"} aria-hidden="true" />
            <ul className={"\x73pace-y-3 text-sm"}>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-violet/\x310 text-neon-violet"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Everything in Growth</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-violet/\x310 text-neon-violet"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Dedicated strategist &amp; engineer</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-violet/\x310 text-neon-violet"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>International &amp; multi-site SEO</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-violet/\x310 text-neon-violet"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Paid media &amp; CRO programme</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-violet/\x310 text-neon-violet"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Custom data integrations</span>
              </li>
              <li className="flex items-start gap-3">
                <span className={"mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full \x62g-neon-violet/\x310 text-neon-violet"}>
                  <svg className="size-3" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </span>
                <span className={"\x74ext-foreground/\x390"}>Quarterly executive forecasts</span>
              </li>
            </ul>
            <span className="inline-flex mt-auto w-full pt-9" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 glass rounded-full font-semibold text-foreground transition-colors duration-300 \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan h-12 px-7 text-base w-full"} href="#contact">Talk to us</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionQuestionsAnswered() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="faq">
      <div className="mx-auto max-w-3xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />FAQ</p>
          <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Questions, <span className="text-gradient">answered</span></h2>
        </div>
        <div className="mt-12">
          <div className={"\x73pace-y-3"}>
            {FAQS.map((item, index) => {
              const open = openIndex === index;
              const state = open ? "open" : "closed";
              return (
                <div key={item.q} style={{ opacity: "1", transform: "none" }}>
                  <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state={state}>
                    <h3 className="flex" data-state={state}>
                      <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-controls={`faq-panel-${index}`} aria-expanded={open} data-state={state} id={`faq-trigger-${index}`} onClick={() => setOpenIndex(open ? null : index)}>{item.q}<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                    </h3>
                    <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} data-state={state} id={`faq-panel-${index}`} hidden={!open} role="region" aria-labelledby={`faq-trigger-${index}`}>
                      {open ? <div className="pt-0 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">{item.a}</div> : null}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLetSMapYour() {
  const [budget, setBudget] = useState(BUDGETS[1] ?? "");
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [sent, setSent] = useState(false);
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (field: ContactField) => {
      const value = data.get(field);
      return typeof value === "string" ? value : "";
    };
    const found = validateContact({ name: read("name"), email: read("email"), website: read("website"), message: read("message") });
    setErrors(found);
    setSent(Object.keys(found).length === 0);
  };
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="contact">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl bottom-[-20%] left-[-10%] size-128 \x62g-neon-cyan/\x312"} aria-hidden="true" />
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-[-10%] right-[-10%] size-112 \x62g-neon-violet/\x314"} aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <div className="max-w-2xl">
            <p className="eyebrow d4s-eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Contact</p>
            <h2 className="d4s-h2" style={{ opacity: "1", transform: "none" }}>Let's map your <span className="text-gradient">search advantage</span></h2>
            <p className="d4s-sub" style={{ opacity: "1", transform: "none" }}>Tell us about your goals and we will come back with a free AI-powered audit and a growth forecast.</p>
          </div>
          <div className={"mt-10 \x73pace-y-4"}>
            <div className="glass flex items-center gap-4 rounded-2xl p-4" style={{ opacity: "1", transform: "none" }}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-xl \x62g-neon-cyan/\x310 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="truncate font-medium">hello@d4s.agency</p>
              </div>
            </div>
            <div className="glass flex items-center gap-4 rounded-2xl p-4" style={{ opacity: "1", transform: "none" }}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-xl \x62g-neon-cyan/\x310 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Phone</p>
                <p className="truncate font-medium">+1 (555) 014-2040</p>
              </div>
            </div>
            <div className="glass flex items-center gap-4 rounded-2xl p-4" style={{ opacity: "1", transform: "none" }}>
              <span className={"flex size-11 shrink-0 items-center justify-center rounded-xl \x62g-neon-cyan/\x310 text-neon-cyan"}>
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Where we work</p>
                <p className="truncate font-medium">Remote-first · Serving clients worldwide</p>
              </div>
            </div>
          </div>
        </div>
        <form className={"glass neon-border relative rounded-3xl p-6 \x73hadow-panel sm:p-9"} style={{ opacity: "1", transform: "none" }} noValidate onSubmit={handleSubmit}>
          <p className={"flex items-start gap-2.5 rounded-xl \x62order \x62order-neon-violet/\x330 \x62g-neon-violet/\x310 px-4 py-3 text-sm \x74ext-foreground/\x390"}>
            <svg className="mt-0.5 size-4 shrink-0 text-neon-violet" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 16v-4" />
              <path d="M12 8h.01" />
            </svg>
            <span>Demo form: it is not connected yet, so messages are not sent or saved.</span>
          </p>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="name">Your name</label>
              <input className={"flex w-full \x62order px-3 py-1 \x73hadow-sm \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x66ile:\x74ext-foreground \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 h-12 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base"} id="name" autoComplete="name" placeholder="Alex Morgan" maxLength={100} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-error" : undefined} name="name" />
              {errors.name ? <p className="text-sm text-destructive" id="name-error">{errors.name}</p> : null}
            </div>
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="email">Work email</label>
              <input className={"flex w-full \x62order px-3 py-1 \x73hadow-sm \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x66ile:\x74ext-foreground \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 h-12 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base"} type="email" id="email" autoComplete="email" placeholder="alex@company.com" maxLength={255} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-error" : undefined} name="email" />
              {errors.email ? <p className="text-sm text-destructive" id="email-error">{errors.email}</p> : null}
            </div>
          </div>
          <div className="mt-5">
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="website">Website (optional)</label>
              <input className={"flex w-full \x62order px-3 py-1 \x73hadow-sm \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x66ile:\x74ext-foreground \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 h-12 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base"} id="website" inputMode="url" autoComplete="url" placeholder="company.com" maxLength={255} name="website" />
              {errors.website ? <p className="text-sm text-destructive" id="website-error">{errors.website}</p> : null}
            </div>
          </div>
          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Monthly budget</legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {BUDGETS.map((option) => (
                <button key={option} className={budget === option ? "min-h-11 rounded-full \x62order px-4 text-sm font-medium transition-all duration-300 \x62order-neon-cyan \x62g-neon-cyan/\x315 text-neon-cyan \x73hadow-glow-cyan" : "min-h-11 rounded-full \x62order px-4 text-sm font-medium transition-all duration-300 \x62order-input \x62g-surface/\x370 text-muted-foreground \x68over:\x62order-neon-blue/\x350 hover:text-foreground"} type="button" aria-pressed={budget === option} onClick={() => setBudget(option)}>{option}</button>
              ))}
            </div>
          </fieldset>
          <div className="mt-5">
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="message">What would you like to achieve?</label>
              <textarea className={"flex w-full \x62order px-3 \x73hadow-sm \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base h-auto min-h-32 py-3"} id="message" name="message" rows={5} maxLength={1000} placeholder="We want to grow organic revenue in our main market..." aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-error" : undefined} />
              {errors.message ? <p className="text-sm text-destructive" id="message-error">{errors.message}</p> : null}
            </div>
          </div>
          <span className="inline-flex mt-7 w-full" style={{ transform: "none" }}>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-full \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-12 px-7 text-base w-full"} type="submit">Request my free audit <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></svg></button>
          </span>
          <p className="mt-4 min-h-5 text-sm text-neon-cyan" role="status" aria-live="polite">{sent ? "Your details look good, but this demo form is not connected yet, so nothing was sent." : ""}</p>
        </form>
      </div>
    </section>
  );
}

function ImportedFooter() {
  return (
    <footer className={"relative \x62order-t \x62order-border px-5 pt-14 pb-8 sm:px-8"}>
      <div className={"\x62g-gradient-neon absolute \x69nset-x-0 -top-px mx-auto h-px max-w-3xl opacity-70"} aria-hidden="true" />
      <div className="mx-auto max-w-6xl">
        <nav className="d4s-footer-grid" aria-label="Footer">
          <div className="d4s-footer-brand max-w-sm">
            <span className="inline-flex items-center gap-2.5">
              <svg className="size-9 shrink-0" viewBox="0 0 48 48" aria-hidden="true">
                <defs>
                  <linearGradient id="d4s-mark" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--neon-cyan)" />
                    <stop offset="0.5" stopColor="var(--neon-blue)" />
                    <stop offset="1" stopColor="var(--neon-violet)" />
                  </linearGradient>
                </defs>
                <g className={"\x6frigin-center \x61nimate-spin-slow"}>
                  <path d="M24 4 41.3 14v20L24 44 6.7 34V14Z" fill="none" stroke="url(#d4s-mark)" strokeWidth="1.8" strokeLinejoin="round" strokeDasharray="6 5" />
                </g>
                <path d="M15 19.5 24 14l9 5.500v9L24 34l-9-5.500ZM24 24l-9-4.500M24 24l9-4.500M24 24v10" fill="none" stroke="url(#d4s-mark)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                <circle className={"\x6frigin-center \x61nimate-pulse-glow \x66ill-neon-cyan/\x325"} cx="24" cy="24" r="6" />
                <circle className={"\x66ill-neon-cyan"} cx="24" cy="24" r="3" />
              </svg>
              <span className="font-display text-xl font-semibold tracking-tight text-foreground">D4<span className="text-gradient">S</span></span>
            </span>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">AI-powered SEO &amp; digital marketing. We help ambitious brands win search today and in the AI-first era ahead.</p>
          </div>
          <div>
            <p className="d4s-footer-heading">Explore</p>
            <ul className="mt-4 space-y-1">
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#services">Services</a>
                </li>
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#work">Work</a>
                </li>
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#process">Process</a>
                </li>
              </ul>
          </div>
          <div>
            <p className="d4s-footer-heading">Company</p>
            <ul className="mt-4 space-y-1">
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#about">About</a>
                </li>
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#testimonials">Testimonials</a>
                </li>
              </ul>
          </div>
          <div>
            <p className="d4s-footer-heading">Get started</p>
            <ul className="mt-4 space-y-1">
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#pricing">Pricing</a>
                </li>
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#faq">FAQ</a>
                </li>
                <li>
                  <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#contact">Contact</a>
                </li>
              </ul>
          </div>
        </nav>
        <div className={"mt-12 flex flex-col-reverse items-start justify-between gap-4 \x62order-t \x62order-border pt-6 \x73m:\x66lex-row \x73m:\x69tems-center"}>
          <p className="text-sm text-muted-foreground">© 2026 D4S. All rights reserved.</p>
          <a className={"glass inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan"} href="#top">Back to top <svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg></a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Data and helpers for the interactive parts of the page ---------- */

type Accent = "cyan" | "blue" | "violet";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const NAV_ITEMS = [
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "process", label: "Process" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

const ACCENT_CLASS: Record<Accent, { text: string; dot: string; glow: string }> = {
  cyan: { text: "text-neon-cyan", dot: "bg-neon-cyan", glow: "shadow-glow-cyan" },
  blue: { text: "text-neon-blue", dot: "bg-neon-blue", glow: "shadow-glow-blue" },
  violet: { text: "text-neon-violet", dot: "bg-neon-violet", glow: "shadow-glow-violet" },
};

const ACCENT_VAR: Record<Accent, string> = {
  cyan: "var(--neon-cyan)",
  blue: "var(--neon-blue)",
  violet: "var(--neon-violet)",
};

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

type Metric = {
  id: string;
  label: string;
  total: number;
  decimals?: number;
  suffix?: string;
  delta: string;
  accent: Accent;
  series: number[];
};

const METRICS: [Metric, ...Metric[]] = [
  { id: "traffic", label: "Organic traffic", total: 86.4, decimals: 1, suffix: "k", delta: "+38% vs last quarter", accent: "cyan", series: [22, 24, 27, 26, 31, 36, 41, 47, 52, 61, 72, 86.4] },
  { id: "rankings", label: "Top-3 rankings", total: 1284, delta: "+212 this quarter", accent: "blue", series: [410, 455, 470, 540, 610, 690, 760, 850, 930, 1040, 1150, 1284] },
  { id: "citations", label: "AI citations", total: 342, delta: "+64 this month", accent: "violet", series: [40, 48, 61, 75, 92, 118, 140, 171, 205, 248, 296, 342] },
];

const CHART_W = 600;
const CHART_H = 240;
const CHART_PAD = { top: 18, bottom: 26, x: 10 };

function buildChart(series: number[]) {
  const max = Math.max(...series);
  const min = Math.min(...series) * 0.6;
  const range = max - min || 1;
  const stepX = (CHART_W - CHART_PAD.x * 2) / Math.max(series.length - 1, 1);
  const points = series.map((value, index) => ({
    x: CHART_PAD.x + index * stepX,
    y: CHART_PAD.top + (1 - (value - min) / range) * (CHART_H - CHART_PAD.top - CHART_PAD.bottom),
  }));
  let line = "";
  points.forEach((point, index) => {
    const previous = points[index - 1];
    if (!previous) {
      line = `M${point.x.toFixed(1)},${point.y.toFixed(1)}`;
      return;
    }
    const mid = ((previous.x + point.x) / 2).toFixed(1);
    line += ` C${mid},${previous.y.toFixed(1)} ${mid},${point.y.toFixed(1)} ${point.x.toFixed(1)},${point.y.toFixed(1)}`;
  });
  return { points, line, area: `${line} L${CHART_W - CHART_PAD.x},${CHART_H} L${CHART_PAD.x},${CHART_H} Z` };
}

function formatMetric(metric: Metric, value: number) {
  return `${value.toLocaleString("en-US", { maximumFractionDigits: metric.decimals ?? 0 })}${metric.suffix ?? ""}`;
}

const FEED_ITEMS = [
  "Spotted rising demand for “ai overview seo”",
  "Refreshed 12 articles that were losing clicks",
  "Fixed 38 crawl errors on product pages",
  "New citation in an AI answer for “best seo platform”",
  "Forecast updated: +9% sessions next month",
  "Earned a link from an industry publication",
  "Flagged a competitor gaining on 6 keywords",
];
const FEED_AGES = ["Just now", "2 min ago", "9 min ago", "24 min ago"];
const FEED_INTERVAL_MS = 2800;

const PROCESS_STEPS: { icon: LucideIcon; title: string; duration: string; text: string; outputs: string[]; stat: { value: string; label: string } }[] = [
  { icon: ScanSearch, title: "Neural audit", duration: "Week 1–2", text: "We scan your site, market and competitors to map every gap and opportunity.", outputs: ["Crawl & index map", "Competitor gap report", "Quick-win list"], stat: { value: "400+", label: "checks run on your site" } },
  { icon: BrainCircuit, title: "Strategy model", duration: "Week 2–3", text: "Forecasts turn findings into a prioritised roadmap with projected revenue impact.", outputs: ["12-month traffic forecast", "Prioritised roadmap", "Revenue projection"], stat: { value: "12 mo", label: "forecast before you commit" } },
  { icon: Rocket, title: "Launch sprints", duration: "Week 4+", text: "Engineers, editors and PR ship improvements in focused two-week sprints.", outputs: ["Technical fixes shipped", "Content published", "Links earned"], stat: { value: "2 wk", label: "sprint cycles" } },
  { icon: ChartLine, title: "Learn & scale", duration: "Ongoing", text: "Live data retrains the plan, doubling down on what compounds.", outputs: ["Live dashboard", "Monthly model retrain", "Quarterly forecast review"], stat: { value: "24/7", label: "performance tracking" } },
];

const TESTIMONIALS = [
  { quote: "D4S showed us in the first month which pages would move revenue. Twelve months on, organic is our largest sales channel.", name: "Maya Okafor", role: "VP Marketing, Lumen Health", initials: "MO" },
  { quote: "The forecasting is uncanny. We planned our whole peak season around their keyword model and it landed within four percent.", name: "Daniel Reyes", role: "Head of Growth, Northwind Commerce", initials: "DR" },
  { quote: "They are the first agency that made AI search feel like an opportunity. We are now cited in answers our competitors are not.", name: "Priya Shah", role: "CMO, Vertex Cloud", initials: "PS" },
  { quote: "Clear reporting, fast sprints and a team that actually understands engineering constraints. It feels like an in-house squad.", name: "Tomas Lindqvist", role: "Founder, Arcline Studio", initials: "TL" },
];
const TESTIMONIAL_INTERVAL_MS = 6500;

const FAQS = [
  { q: "How quickly will we see results?", a: "Technical fixes often show movement within four to six weeks. Compounding growth in traffic and revenue typically builds from month three onward, and we share a forecast before you commit." },
  { q: "How do you use AI in your work?", a: "AI handles analysis at a scale people cannot: clustering keywords, forecasting demand, spotting technical issues and drafting briefs. Strategists and editors review and approve everything before it ships." },
  { q: "Will AI-written content hurt our rankings?", a: "Search engines reward helpful, original content regardless of how it was drafted. Every piece we publish is fact-checked, edited by a subject specialist and written in your brand voice." },
  { q: "Do you optimise for AI answers as well as classic search?", a: "Yes. We track how often your brand is cited in AI answers and overviews, and structure content, entities and authority signals to increase that share." },
  { q: "Is there a minimum contract?", a: "Engagements start with a three-month term so the work has time to compound. After that, plans run month to month with thirty days' notice." },
  { q: "Can you work alongside our in-house team?", a: "Absolutely. Many clients have marketers or developers in-house. We plug into your tools, share one backlog and hand over documentation for everything we build." },
];

const BUDGETS = ["Under $2k", "$2k – $5k", "$5k – $10k", "$10k+"];

type ContactField = "name" | "email" | "website" | "message";

function validateContact(values: Record<ContactField, string>) {
  const errors: Partial<Record<ContactField, string>> = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();
  if (name.length < 1) errors.name = "Please enter your name.";
  else if (name.length > 100) errors.name = "Name is too long.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 255) errors.email = "Please enter a valid email address.";
  if (values.website.trim().length > 255) errors.website = "Website is too long.";
  if (message.length < 10) errors.message = "Tell us a little more (at least 10 characters).";
  else if (message.length > 1000) errors.message = "Please keep it under 1000 characters.";
  return errors;
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ---------- Page-wide effects ---------- */

function ScrollProgressBar() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return <div className={"\x62g-gradient-neon fixed \x69nset-x-0 top-0 z-60 h-0.5 \x6frigin-left \x73hadow-glow-cyan"} style={{ transform: `scaleX(${progress})`, transition: "transform 0.15s linear" }} aria-hidden="true" />;
}

/** Desktop-only neon cursor: a dot that tracks the pointer and a ring that trails it. Off on touch and reduced motion. */
function NeonCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const root = document.documentElement;
    const target = { x: -100, y: -100 };
    const trail = { x: -100, y: -100 };
    let hot = false;
    let frame = 0;
    const tick = () => {
      trail.x += (target.x - trail.x) * 0.18;
      trail.y += (target.y - trail.y) * 0.18;
      if (ring.current) ring.current.style.transform = `translate3d(${trail.x}px, ${trail.y}px, 0)`;
      frame = Math.abs(target.x - trail.x) + Math.abs(target.y - trail.y) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      target.x = event.clientX;
      target.y = event.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`;
      const element = event.target instanceof Element ? event.target : null;
      const next = !!element?.closest("a, button, input, textarea, select, label, summary, [role='button'], [role='tab']");
      if (next !== hot) {
        hot = next;
        root.classList.toggle("d4s-cursor-hot", hot);
        if (inner.current) inner.current.style.transform = `scale(${hot ? 1.8 : 1})`;
      }
      root.classList.add("d4s-cursor-on");
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const leave = () => root.classList.remove("d4s-cursor-on");
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      root.classList.remove("d4s-cursor-on", "d4s-cursor-hot");
    };
  }, []);
  return (
    <>
      <div ref={ring} className="d4s-cursor-ring" aria-hidden="true">
        <span ref={inner} className="d4s-cursor-ring-inner" />
      </div>
      <div ref={dot} className="d4s-cursor-dot" aria-hidden="true" />
    </>
  );
}

/** Feeds the pointer position to the card border and spotlight glow (desktop only). */
function CardPointerGlow() {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let current: HTMLElement | null = null;
    const move = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target.closest<HTMLElement>(".neon-border, .spotlight") : null;
      if (current && current !== element) {
        current.style.removeProperty("--mx");
        current.style.removeProperty("--my");
      }
      current = element;
      if (!element) return;
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      element.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return null;
}

type Curtain = { label: string; phase: "in" | "out" };
const CURTAIN_STRIPS = [0, 1, 2, 3, 4];
const CURTAIN_HOLD_MS = 620;
const CURTAIN_EXIT_MS = 680;

/** In-page links play a short curtain transition before jumping to their section. */
function useCurtainNavigation() {
  const [curtain, setCurtain] = useState<Curtain | null>(null);
  const busy = useRef(false);
  const run = useRef(0);
  const timers = useRef<number[]>([]);
  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const handleAnchorClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (prefersReducedMotion()) return;
    const link = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null;
    const id = link?.getAttribute("href")?.slice(1);
    const section = id ? document.getElementById(id) : null;
    if (!id || !section) return;
    event.preventDefault();
    if (busy.current) return;
    busy.current = true;
    const current = ++run.current;
    setCurtain({ label: NAV_ITEMS.find((item) => item.id === id)?.label ?? (id === "contact" ? "Contact" : "D4S"), phase: "in" });
    timers.current.push(
      window.setTimeout(() => {
        section.scrollIntoView({ behavior: "instant", block: "start" });
        window.history.pushState(null, "", `#${id}`);
        if (!section.hasAttribute("tabindex")) section.setAttribute("tabindex", "-1");
        section.focus({ preventScroll: true });
        setCurtain((value) => (value ? { ...value, phase: "out" } : value));
        busy.current = false;
        timers.current.push(
          window.setTimeout(() => {
            if (run.current === current) setCurtain(null);
          }, CURTAIN_EXIT_MS),
        );
      }, CURTAIN_HOLD_MS),
    );
  };

  return { curtain, handleAnchorClick };
}

function CurtainOverlay({ curtain }: { curtain: Curtain | null }) {
  if (!curtain) return null;
  const leaving = curtain.phase === "out";
  return (
    <div className="pointer-events-none fixed inset-0 z-90 flex" aria-hidden="true">
      {CURTAIN_STRIPS.map((strip) => (
        <span
          key={strip}
          className="relative h-full flex-1 bg-surface"
          style={{
            transformOrigin: leaving ? "center top" : "center bottom",
            animation: leaving
              ? `d4s-curtain-out 0.45s ${EASE} ${strip * 0.045}s both`
              : `d4s-curtain-in 0.4s ${EASE} ${strip * 0.045}s both`,
          }}
        >
          <span className="bg-gradient-neon absolute inset-x-0 top-0 h-0.5 shadow-glow-cyan" />
          <span className="bg-gradient-neon absolute inset-x-0 bottom-0 h-0.5 shadow-glow-violet" />
        </span>
      ))}
      <p
        className="text-gradient absolute inset-0 flex items-center justify-center font-display text-4xl font-semibold sm:text-6xl"
        style={{ animation: leaving ? "d4s-curtain-label-out 0.2s ease-out both" : `d4s-curtain-label-in 0.35s ${EASE} 0.22s both` }}
      >
        {curtain.label}
      </p>
    </div>
  );
}

/** Rotating 3D network of points behind the hero, drawn on a canvas. */
function HeroNetworkCanvas({ className, density = 1 }: { className?: string; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rootStyle = getComputedStyle(document.documentElement);
    const colors = ["--neon-cyan", "--neon-blue", "--neon-violet"].map((name) => rootStyle.getPropertyValue(name).trim());
    const reduced = prefersReducedMotion();
    const pointer = { x: -9999, y: -9999, active: false };
    const FOCAL = 2.6;
    const REACH = 170;
    let width = 0;
    let height = 0;
    let nodes: { x: number; y: number; z: number; r: number; c: number }[] = [];
    let edges: [number, number][] = [];
    let pulses: { edge: number; t: number; speed: number }[] = [];
    let projected: { x: number; y: number; s: number; depth: number }[] = [];
    let spin = 0.6;
    let yaw = 0;
    let pitch = 0.18;
    let frame = 0;
    let visible = true;

    const build = () => {
      const count = Math.max(34, Math.min(120, Math.round(((width * height) / 11000) * density)));
      nodes = Array.from({ length: count }, () => {
        const y = Math.random() * 2 - 1;
        const angle = Math.random() * Math.PI * 2;
        const radius = 0.45 + Math.random() * 0.55;
        const ring = Math.sqrt(1 - y * y);
        return { x: Math.cos(angle) * ring * radius, y: y * radius, z: Math.sin(angle) * ring * radius, r: 1.1 + Math.random() * 1.7, c: Math.floor(Math.random() * colors.length) };
      });
      const seen = new Set<string>();
      edges = [];
      nodes.forEach((node, index) => {
        const nearest = nodes
          .map((other, j) => ({ j, d: Math.hypot(node.x - other.x, node.y - other.y, node.z - other.z) }))
          .filter((entry) => entry.j !== index && entry.d < 0.62)
          .sort((a, b) => a.d - b.d)
          .slice(0, 3);
        for (const entry of nearest) {
          const key = index < entry.j ? `${index}-${entry.j}` : `${entry.j}-${index}`;
          if (seen.has(key)) continue;
          seen.add(key);
          edges.push([index, entry.j]);
        }
      });
      pulses = Array.from({ length: Math.min(edges.length, Math.round(count / 5)) }, () => ({ edge: Math.floor(Math.random() * edges.length), t: Math.random(), speed: 0.006 + Math.random() * 0.01 }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height * 0.46;
      const spreadX = Math.max(width * 0.6, 320);
      const spreadY = Math.max(height * 0.52, 260);
      if (!reduced) {
        spin += 0.0016;
        const targetYaw = pointer.active ? (pointer.x / width - 0.5) * 0.9 : 0;
        const targetPitch = pointer.active ? 0.18 + (pointer.y / height - 0.5) * 0.5 : 0.18;
        yaw += (targetYaw - yaw) * 0.04;
        pitch += (targetPitch - pitch) * 0.04;
      }
      const turn = spin + yaw;
      const cosT = Math.cos(turn);
      const sinT = Math.sin(turn);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      projected = nodes.map((node) => {
        const x = node.x * cosT + node.z * sinT;
        const z = node.z * cosT - node.x * sinT;
        const y = node.y * cosP - z * sinP;
        const depthZ = z * cosP + node.y * sinP;
        const scale = FOCAL / (FOCAL + depthZ);
        return { x: cx + x * scale * spreadX, y: cy + y * scale * spreadY, s: scale, depth: (1 - depthZ) / 2 };
      });
      ctx.lineWidth = 1;
      for (const [from, to] of edges) {
        const a = projected[from];
        const b = projected[to];
        const node = nodes[from];
        if (!a || !b || !node) continue;
        ctx.globalAlpha = 0.07 + ((a.depth + b.depth) / 2) * 0.3;
        ctx.strokeStyle = colors[node.c] ?? "";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }
      for (const pulse of pulses) {
        if (!reduced) {
          pulse.t += pulse.speed;
          if (pulse.t > 1) {
            pulse.t = 0;
            pulse.edge = Math.floor(Math.random() * edges.length);
          }
        }
        const edge = edges[pulse.edge];
        if (!edge) continue;
        const a = projected[edge[0]];
        const b = projected[edge[1]];
        if (!a || !b) continue;
        const depth = a.depth + (b.depth - a.depth) * pulse.t;
        ctx.globalAlpha = 0.35 + depth * 0.6;
        ctx.fillStyle = colors[0] ?? "";
        ctx.beginPath();
        ctx.arc(a.x + (b.x - a.x) * pulse.t, a.y + (b.y - a.y) * pulse.t, 1.2 + depth * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      projected.forEach((point, index) => {
        const node = nodes[index];
        if (!node) return;
        const distance = Math.hypot(point.x - pointer.x, point.y - pointer.y);
        const pull = distance < REACH ? 1 - distance / REACH : 0;
        if (pull > 0) {
          ctx.globalAlpha = pull * 0.7;
          ctx.strokeStyle = colors[0] ?? "";
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        const radius = node.r * point.s * (1 + pull * 0.9);
        ctx.fillStyle = colors[node.c] ?? "";
        ctx.globalAlpha = 0.05 + point.depth * 0.16;
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius * 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.25 + point.depth * 0.75;
        ctx.beginPath();
        ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      if (visible && !reduced) frame = requestAnimationFrame(loop);
    };
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      build();
      if (reduced) draw();
    };
    const move = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = event.pointerType === "mouse" && pointer.y > -100 && pointer.y < rect.height + 100;
    };
    const observer = new IntersectionObserver(([entry]) => {
      const now = entry?.isIntersecting ?? true;
      if (now && !visible && !reduced) {
        visible = true;
        frame = requestAnimationFrame(loop);
      }
      visible = now;
    });
    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    if (!reduced) frame = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, [density]);
  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none size-full${className ? ` ${className}` : ""}`} />;
}
