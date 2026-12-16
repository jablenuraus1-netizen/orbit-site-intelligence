import type { CSSProperties } from "react";
import { useEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/site.css?raw";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "D4S — AI-Powered SEO \u0026 Digital Marketing Agency" }] }),
  staticData: { importedDocument: { html: { "lang": "en" }, body: { "data-site-import-responsive-incomplete": "class-range-budget" } } },
  component: Index,
});

function Index() {
  useImportedLayout();
  return (
    <>
      <style>{capturedCSS}</style>
      <a className={"\x73r-only \x66ocus:\x6eot-sr-only \x66ocus:\x66ixed focus:top-3 focus:left-3 focus:z-80 focus:rounded-lg \x66ocus:\x62g-primary focus:px-4 focus:py-2 focus:text-primary-foreground"} href="#services">Skip to content</a>
      <div className="pointer-events-none fixed inset-0 z-90" aria-hidden="true">
        <div className={"absolute \x69nset-x-0 top-0 h-1/2 \x61nimate-intro-top bg-background"} style={{ visibility: "hidden", transform: "translateY(-101%)" }} />
        <div className={"absolute \x69nset-x-0 bottom-0 h-1/2 \x61nimate-intro-bottom bg-background"} style={{ visibility: "hidden", transform: "translateY(101%)" }} />
        <div className={"\x62g-gradient-neon absolute \x69nset-x-0 top-1/2 h-px \x6frigin-left \x61nimate-intro-line \x73hadow-glow-cyan"} style={{ transform: "scaleX(1)", opacity: "0" }} />
      </div>
      <div className={"\x62g-gradient-neon fixed \x69nset-x-0 top-0 z-60 h-0.5 \x6frigin-left \x73hadow-glow-cyan"} style={{ transform: "scaleX(0)" }} aria-hidden="true" />
      <div className="pointer-events-none fixed top-0 left-0 z-70" style={{ transform: "translateX(-100px) translateY(-100px)" }} aria-hidden="true">
        <div className={"-mt-4 -ml-4 size-8 rounded-full \x62order \x62order-neon-cyan \x73hadow-glow-cyan"} style={{ transform: "none", opacity: "0.55" }} />
      </div>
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
      <ImportedAsideEditWithLovable />
    </>
  );
}

function ImportedHeader() {
  return (
    <header className={"fixed \x69nset-x-0 top-0 z-50 px-3 pt-3 sm:px-6"} style={{ opacity: "1", transform: "none" }}>
      <div className={"mx-auto max-w-6xl rounded-2xl \x62order \x62order-transparent transition-all duration-500"} data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"glass\",\"shadow-panel\"],\"removed\":[],\"threshold\":648},\"mobile\":{\"added\":[\"glass\",\"shadow-panel\"],\"removed\":[],\"threshold\":633}}"}>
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
          <nav className={"hidden \x6cg:\x62lock"} aria-label="Main">
            <ul className="flex items-center gap-1">
              <li>
                <a className="relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":1296},\"mobile\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":1266}}"} href="#services">Services</a>
              </li>
              <li>
                <a className="relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":3888},\"mobile\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":6963}}"} href="#about">About</a>
              </li>
              <li>
                <a className="relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":5184},\"mobile\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":8229}}"} href="#work">Work</a>
              </li>
              <li>
                <a className="relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":7128},\"mobile\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":12668}}"} href="#process">Process</a>
              </li>
              <li>
                <a className="relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-muted-foreground hover:text-foreground" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":10368},\"mobile\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":15192}}"} href="#pricing">Pricing</a>
              </li>
              <li>
                <a className="relative block rounded-md px-3.5 py-2 text-sm font-medium transition-colors text-foreground" aria-current="true" data-site-import-scroll-header={"{\"desktop\":{\"added\":[\"text-foreground\"],\"removed\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"threshold\":11664},\"mobile\":{\"added\":[\"text-muted-foreground\",\"hover:text-foreground\"],\"removed\":[\"text-foreground\"],\"threshold\":1266}}"} href="#faq">FAQ<span className={"\x62g-gradient-neon absolute \x69nset-x-3.\x35 -bottom-0.5 h-0.5 rounded-full \x73hadow-glow-cyan"} style={{ opacity: "1" }} /></a>
              </li>
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <span className={"hidden \x73m:\x69nline-flex"} style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-10 rounded-md px-6"} href="#contact">Book a strategy call</a>
            </span>
            <button className={"glass inline-flex size-11 items-center justify-center rounded-xl text-foreground \x6cg:\x68idden"} type="button" aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu">
              <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 5h16" />
                <path d="M4 12h16" />
                <path d="M4 19h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

function ImportedSectionOutrankTomorrowWithAI() {
  return (
    <section className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28" id="top">
      <div className="absolute inset-0 -z-10" style={{ opacity: "1", transform: "none" }}>
        <div className={"\x67rid-bg absolute inset-0"} />
        <picture style={{ display: "contents" }}>
          <source media="(max-width: 767px)" srcSet="/site-assets/bd4509d91ef2fa0b.webp" />
          <img className="pointer-events-none size-full absolute inset-0" style={{ width: "100%", height: "100%" }} aria-hidden="true" width="1521" height="798" src="/site-assets/280991093d19f005.webp" data-site-import-static-fallback="canvas" alt="" />
        </picture>
      </div>
      <div className="absolute inset-0 -z-10" style={{ transform: "none" }}>
        <div className={"pointer-events-none absolute rounded-full \x62lur-3xl -top-32 left-[8%] size-112 \x61nimate-pulse-glow \x62g-neon-blue/\x325"} aria-hidden="true" />
        <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/3 right-[-6%] size-104 \x61nimate-float-slow \x62g-neon-violet/\x325"} aria-hidden="true" />
        <div className={"pointer-events-none absolute rounded-full \x62lur-3xl bottom-0 left-1/3 size-80 \x62g-neon-cyan/\x315"} aria-hidden="true" />
      </div>
      <div className={"absolute \x69nset-x-0 bottom-0 -z-10 h-40 \x62g-linear-to-b \x66rom-transparent \x74o-background"} aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className={"min-w-0 text-center \x6cg:\x74ext-left"}>
          <p className="glass eyebrow inline-flex items-center gap-2 rounded-full px-4 py-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 \x61nimate-pulse-glow rounded-full \x62g-neon-cyan"} />Neural search intelligence</p>
          <h1 className={"mt-6 text-[2.6rem] leading-[1.05] font-semibold text-balance sm:text-6xl \x6cg:\x74ext-[\x33.\x37rem]"} style={{ opacity: "1", transform: "none" }}>Outrank tomorrow with <span className={"text-gradient \x61nimate-gradient"}>AI-powered SEO</span></h1>
          <p className="mx-auto mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg lg:mx-0" style={{ opacity: "1", transform: "none" }}>D4S blends predictive search models with senior strategists to grow your rankings, traffic and revenue across Google and the AI answers your customers now trust.</p>
          <div className={"mt-9 flex flex-col items-center justify-center gap-3 \x73m:\x66lex-row \x6cg:\x6austify-start"} style={{ opacity: "1", transform: "none" }}>
            <span className="inline-flex w-full sm:w-auto" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-full \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-12 px-7 text-base w-full sm:w-auto"} href="#contact">Get your free AI audit <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg></a>
            </span>
            <span className="inline-flex w-full sm:w-auto" style={{ transform: "none" }}>
              <a className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 glass rounded-full font-semibold text-foreground transition-colors duration-300 \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan h-12 px-7 text-base w-full sm:w-auto"} href="#work"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z" /><circle cx="12" cy="12" r="10" /></svg> See client results</a>
            </span>
          </div>
          <ul className={"mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground \x6cg:\x6austify-start"} style={{ opacity: "1", transform: "none" }}>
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
                    <dt className="truncate text-[0.7rem] text-muted-foreground sm:text-xs">Keywords in top 3</dt>
                    <dd className="mt-1 font-display text-base font-semibold sm:text-xl">
                      <span className="tabular-nums">
                        <span aria-hidden="true">1,284</span>
                        <span className={"\x73r-only"}>1,284</span>
                      </span>
                    </dd>
                    <dd className="mt-0.5 font-mono text-[0.7rem] text-success">+212</dd>
                  </div>
                  <div className={"min-w-0 rounded-xl \x62order \x62order-border \x62g-surface/\x370 p-3"}>
                    <dt className="truncate text-[0.7rem] text-muted-foreground sm:text-xs">Organic sessions</dt>
                    <dd className="mt-1 font-display text-base font-semibold sm:text-xl">
                      <span className="tabular-nums">
                        <span aria-hidden="true">86.4k</span>
                        <span className={"\x73r-only"}>86.4k</span>
                      </span>
                    </dd>
                    <dd className="mt-0.5 font-mono text-[0.7rem] text-success">+38%</dd>
                  </div>
                  <div className={"min-w-0 rounded-xl \x62order \x62order-border \x62g-surface/\x370 p-3"}>
                    <dt className="truncate text-[0.7rem] text-muted-foreground sm:text-xs">AI answer citations</dt>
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
        <div className="glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-cyan/\x310"} aria-hidden="true" />
          <p className="font-display text-3xl font-semibold sm:text-5xl text-neon-cyan">
            <span className="tabular-nums">
              <span aria-hidden="true">312%</span>
              <span className={"\x73r-only"}>312%</span>
            </span>
          </p>
          <p className="mt-3 text-sm font-medium text-foreground sm:text-base">Average organic traffic lift</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Across 12-month engagements</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-cyan/\x360"} aria-hidden="true" />
        </div>
        <div className="glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-blue/\x310"} aria-hidden="true" />
          <p className="font-display text-3xl font-semibold sm:text-5xl text-neon-blue">
            <span className="tabular-nums">
              <span aria-hidden="true">18,400+</span>
              <span className={"\x73r-only"}>18,400+</span>
            </span>
          </p>
          <p className="mt-3 text-sm font-medium text-foreground sm:text-base">Page-one keywords won</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Tracked across client portfolios</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-blue/\x360"} aria-hidden="true" />
        </div>
        <div className="glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-violet/\x310"} aria-hidden="true" />
          <p className="font-display text-3xl font-semibold sm:text-5xl text-neon-violet">
            <span className="tabular-nums">
              <span aria-hidden="true">$48M</span>
              <span className={"\x73r-only"}>$48M</span>
            </span>
          </p>
          <p className="mt-3 text-sm font-medium text-foreground sm:text-base">Revenue attributed to search</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Measured in client analytics</p>
          <span className={"mt-5 block h-px w-full \x62g-linear-to-r \x66rom-transparent \x74o-transparent \x76ia-neon-violet/\x360"} aria-hidden="true" />
        </div>
        <div className="glass neon-border spotlight relative rounded-2xl overflow-hidden p-5 sm:p-7" style={{ opacity: "1", transform: "perspective(1100px)" }}>
          <span className={"absolute -top-10 -right-10 size-28 rounded-full \x62lur-2xl \x62g-neon-cyan/\x310"} aria-hidden="true" />
          <p className="font-display text-3xl font-semibold sm:text-5xl text-neon-cyan">
            <span className="tabular-nums">
              <span aria-hidden="true">97%</span>
              <span className={"\x73r-only"}>97%</span>
            </span>
          </p>
          <p className="mt-3 text-sm font-medium text-foreground sm:text-base">Client retention rate</p>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">Year over year</p>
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
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Services</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Six systems. <span className="text-gradient">One growth engine.</span></h2>
          <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>Every service runs on the same intelligence layer, so insights from one channel sharpen all the others.</p>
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
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="platform">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/3 right-[-12%] size-120 \x62g-neon-cyan/\x310"} aria-hidden="true" />
      <div className="relative mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Live dashboard</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Watch your growth <span className="text-gradient">as it happens</span></h2>
          <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>Every client gets a live view of rankings, traffic and AI visibility. Explore this sample: switch the metric and move across the chart.</p>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <div className="glass neon-border spotlight relative rounded-2xl flex flex-col p-5 sm:col-span-2 sm:p-7 lg:col-span-4 lg:row-span-2" style={{ "--spot": "var(--neon-cyan)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="eyebrow text-muted-foreground">Organic traffic · 12 months</p>
                <p className="mt-2 font-display text-4xl font-semibold sm:text-5xl text-neon-cyan">
                  <span className="tabular-nums">
                    <span aria-hidden="true">86.4k</span>
                    <span className={"\x73r-only"}>86.4k</span>
                  </span>
                </p>
                <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-success"><svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg> +38% vs last quarter</p>
              </div>
              <div className={"flex flex-wrap gap-1 rounded-3xl \x62order \x62order-border \x62g-surface/\x370 p-1"} role="group" aria-label="Choose a metric">
                <button className="relative min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm text-primary-foreground" type="button" aria-pressed="true">
                  <span className={"\x62g-gradient-neon absolute inset-0 rounded-full \x73hadow-glow-cyan"} style={{ opacity: "1" }} />
                  <span className="relative">Organic traffic</span>
                </button>
                <button className="relative min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm text-muted-foreground hover:text-foreground" type="button" aria-pressed="false">
                  <span className="relative">Top-3 rankings</span>
                </button>
                <button className="relative min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm text-muted-foreground hover:text-foreground" type="button" aria-pressed="false">
                  <span className="relative">AI citations</span>
                </button>
              </div>
            </div>
            <div className="relative mt-6 min-h-56 grow sm:min-h-72">
              <svg className="absolute inset-0 size-full touch-pan-y" viewBox="0 0 600 240" preserveAspectRatio="none" role="img" aria-label="Organic traffic over twelve months, rising from 22k to 86.4k">
                <defs>
                  <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="var(--neon-cyan)" stopOpacity="0.32" />
                    <stop offset="1" stopColor="var(--neon-cyan)" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line className={"\x73troke-border"} x1="0" x2="600" y1="60" y2="60" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
                <line className={"\x73troke-border"} x1="0" x2="600" y1="120" y2="120" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
                <line className={"\x73troke-border"} x1="0" x2="600" y1="180" y2="180" strokeDasharray="3 7" vectorEffect="non-scaling-stroke" />
                <path style={{ opacity: "1" }} fill="url(#dash-area)" d="M10.0,190.4 C36.4,190.4 36.4,185.1 62.7,185.1 C89.1,185.1 89.1,177.0 115.5,177.0 C141.8,177.0 141.8,179.7 168.2,179.7 C194.5,179.7 194.5,166.3 220.9,166.3 C247.3,166.3 247.3,153.0 273.6,153.0 C300.0,153.0 300.0,139.6 326.4,139.6 C352.7,139.6 352.7,123.5 379.1,123.5 C405.5,123.5 405.5,110.1 431.8,110.1 C458.2,110.1 458.2,86.0 484.5,86.0 C510.9,86.0 510.9,56.6 537.3,56.6 C563.6,56.6 563.6,18.0 590.0,18.0 L590,240 L10,240 Z" />
                <path fill="none" stroke="var(--neon-cyan)" strokeWidth="3" strokeLinecap="round" vectorEffect="non-scaling-stroke" d="M10.0,190.4 C36.4,190.4 36.4,185.1 62.7,185.1 C89.1,185.1 89.1,177.0 115.5,177.0 C141.8,177.0 141.8,179.7 168.2,179.7 C194.5,179.7 194.5,166.3 220.9,166.3 C247.3,166.3 247.3,153.0 273.6,153.0 C300.0,153.0 300.0,139.6 326.4,139.6 C352.7,139.6 352.7,123.5 379.1,123.5 C405.5,123.5 405.5,110.1 431.8,110.1 C458.2,110.1 458.2,86.0 484.5,86.0 C510.9,86.0 510.9,56.6 537.3,56.6 C563.6,56.6 563.6,18.0 590.0,18.0" strokeDasharray="1 0" {...({ pathLength: "1" } as any)} />
                <line style={{ transform: "translateX(590px)", transformOrigin: "50% 50%", transformBox: "fill-box" } as CSSProperties} x1="0" x2="0" y1="0" y2="240" stroke="var(--neon-cyan)" strokeOpacity="0.5" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
              </svg>
              <div className="pointer-events-none absolute top-0 left-0" style={{ left: "98.3333%", top: "7.5%", opacity: "1" }} aria-hidden="true">
                <span className={"absolute -top-1.5 -left-1.5 size-3 rounded-full \x72ing-4 \x72ing-background \x62g-neon-cyan \x73hadow-glow-cyan"} />
                <span className="glass absolute bottom-4 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap right-2">
                  <span className="block text-muted-foreground">Dec</span>
                  <span className="block font-mono text-sm text-foreground">86.4k</span>
                </span>
              </div>
            </div>
            <div className="mt-3 flex justify-between px-1 font-mono text-[0.65rem] text-muted-foreground" aria-hidden="true">
              <span>Jan</span>
              <span className={"hidden \x73m:\x69nline"}>Feb</span>
              <span>Mar</span>
              <span className={"hidden \x73m:\x69nline"}>Apr</span>
              <span>May</span>
              <span className={"hidden \x73m:\x69nline"}>Jun</span>
              <span>Jul</span>
              <span className={"hidden \x73m:\x69nline"}>Aug</span>
              <span>Sep</span>
              <span className={"hidden \x73m:\x69nline"}>Oct</span>
              <span>Nov</span>
              <span className={"hidden \x73m:\x69nline text-foreground"}>Dec</span>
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
                <svg className={"size-4 shrink-0 text-neon-violet \x61nimate-pulse-glow"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16.247 7.761a6 6 0 0 1 0 8.478" />
                  <path d="M19.075 4.933a10 10 0 0 1 0 14.134" />
                  <path d="M4.925 19.067a10 10 0 0 1 0-14.134" />
                  <path d="M7.753 16.239a6 6 0 0 1 0-8.478" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
                <span className="truncate">Model activity</span>
              </h3>
              <button className="glass inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-foreground transition-colors hover:text-neon-cyan" type="button"><svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" /></svg>Pause feed</button>
            </div>
            <ul className={"mt-4 \x73pace-y-2"}>
              <li className={"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl \x62order \x62order-border \x62g-surface/\x360 px-3 py-2.5 text-sm"} style={{ opacity: "1", transform: "none" }}>
                <span className="truncate text-foreground">Spotted rising demand for “ai overview seo”</span>
                <span className="font-mono text-[0.7rem] text-muted-foreground">Just now</span>
              </li>
              <li className={"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl \x62order \x62order-border \x62g-surface/\x360 px-3 py-2.5 text-sm"} style={{ opacity: "0.88", transform: "none", transformOrigin: "50% 50% 0px" } as CSSProperties}>
                <span className="truncate text-foreground">Flagged a competitor gaining on 6 keywords</span>
                <span className="font-mono text-[0.7rem] text-muted-foreground">2 min ago</span>
              </li>
              <li className={"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl \x62order \x62order-border \x62g-surface/\x360 px-3 py-2.5 text-sm"} style={{ opacity: "0.76", transform: "none", transformOrigin: "50% 50% 0px" } as CSSProperties}>
                <span className="truncate text-foreground">Earned a link from an industry publication</span>
                <span className="font-mono text-[0.7rem] text-muted-foreground">9 min ago</span>
              </li>
              <li className={"grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl \x62order \x62order-border \x62g-surface/\x360 px-3 py-2.5 text-sm"} style={{ opacity: "0.64", transform: "none", transformOrigin: "50% 50% 0px" } as CSSProperties}>
                <span className="truncate text-foreground">Forecast updated: +9% sessions next month</span>
                <span className="font-mono text-[0.7rem] text-muted-foreground">24 min ago</span>
              </li>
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
            <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />About D4S</p>
            <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Strategists who think in <span className="text-gradient">data and neurons</span></h2>
            <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>We are a team of search engineers, editors and data scientists. We built our own intelligence layer so brands can see where search is heading and get there first.</p>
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
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Case studies</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Proof, measured in <span className="text-gradient">compounding growth</span></h2>
          <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>A look at how brands in three different markets turned search into their strongest channel.</p>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          <div className="glass neon-border spotlight relative rounded-2xl group flex flex-col overflow-hidden p-7" style={{ "--spot": "var(--neon-cyan)", opacity: "1", transform: "perspective(1100px)" } as CSSProperties}>
            <div className="relative -mx-7 -mt-7 mb-6">
              <div className={"relative overflow-hidden aspect-16/10 transition-transform duration-700 ease-out \x67roup-hover:\x73cale-105"}>
                <img className="size-full object-cover" style={{ opacity: "1", transform: "none" }} src="/site-assets/a3da2358305e7eb3.webp" alt="Glowing figure made of connected points with a heartbeat line and floating medical data panels" width="1200" height="750" loading="lazy" />
                <span className={"\x62g-gradient-neon absolute inset-0"} style={{ transform: "translateX(101%)" }} aria-hidden="true" />
              </div>
              <div className={"absolute \x69nset-x-0 bottom-0 h-1/2 \x62g-linear-to-b \x66rom-transparent \x74o-card"} aria-hidden="true" />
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
            <div className="relative -mx-7 -mt-7 mb-6">
              <div className={"relative overflow-hidden aspect-16/10 transition-transform duration-700 ease-out \x67roup-hover:\x73cale-105"}>
                <img className="size-full object-cover" style={{ opacity: "1", transform: "none" }} src="/site-assets/67cfb508a5d5cf9f.webp" alt="Glowing shopping bags and parcels in front of a rising chart" width="1200" height="750" loading="lazy" />
                <span className={"\x62g-gradient-neon absolute inset-0"} style={{ transform: "translateX(101%)" }} aria-hidden="true" />
              </div>
              <div className={"absolute \x69nset-x-0 bottom-0 h-1/2 \x62g-linear-to-b \x66rom-transparent \x74o-card"} aria-hidden="true" />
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
            <div className="relative -mx-7 -mt-7 mb-6">
              <div className={"relative overflow-hidden aspect-16/10 transition-transform duration-700 ease-out \x67roup-hover:\x73cale-105"}>
                <img className="size-full object-cover" style={{ opacity: "1", transform: "none" }} src="/site-assets/53cf7b3d753c18a3.webp" alt="Glowing cloud of connected points above rows of servers" width="1200" height="750" loading="lazy" />
                <span className={"\x62g-gradient-neon absolute inset-0"} style={{ transform: "translateX(101%)" }} aria-hidden="true" />
              </div>
              <div className={"absolute \x69nset-x-0 bottom-0 h-1/2 \x62g-linear-to-b \x66rom-transparent \x74o-card"} aria-hidden="true" />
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
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Why choose us</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Built different from a <span className="text-gradient">traditional agency</span></h2>
          <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>Less guesswork, faster shipping and a clear line from every task to revenue.</p>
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
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="process">
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Workflow</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>From first scan to <span className="text-gradient">scaled growth</span> in four steps</h2>
          <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>A clear, repeatable process, so you always know what is happening and why.</p>
        </div>
        <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className={"hidden \x6cg:\x62lock"} aria-hidden="true">
            <div className="glass neon-border sticky top-28 flex h-[min(34rem,calc(100vh-9rem))] flex-col overflow-hidden rounded-3xl p-8">
              <div className={"\x67rid-bg absolute inset-0 opacity-70"} />
              <div className="relative flex items-center justify-between font-mono text-xs">
                <span className="text-neon-violet" style={{ opacity: "1", transform: "none" }}>STEP 03 · Week 4+</span>
                <span className="flex gap-1.5">
                  <span className="h-1 rounded-full transition-all duration-500 w-3 bg-border" />
                  <span className="h-1 rounded-full transition-all duration-500 w-3 bg-border" />
                  <span className={"h-1 rounded-full transition-all duration-500 w-8 \x62g-neon-cyan \x73hadow-glow-cyan"} />
                  <span className="h-1 rounded-full transition-all duration-500 w-3 bg-border" />
                </span>
              </div>
              <div className="relative flex min-h-0 grow items-center justify-center">
                <span className="text-gradient absolute -right-1 -bottom-4 font-display text-[11rem] leading-none font-semibold" style={{ opacity: "0.22", transform: "none" }}>3</span>
                <div className={"relative aspect-square \x70erspective-[\x3900px] h-full max-h-64"}>
                  <div className={"absolute inset-[12%] rounded-full \x62g-neon-blue/\x320 \x62lur-3xl"} aria-hidden="true" />
                  <div className={"absolute inset-0 \x74ransform-3d"} style={{ transform: "rotateX(18deg) rotateY(-30deg)" }} aria-hidden="true">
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
                    <span style={{ opacity: "1", transform: "none" }}>
                      <svg className="size-8" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
                        <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
                        <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative flex items-end justify-between gap-6" style={{ opacity: "1", filter: "blur(0px)", transform: "none" } as CSSProperties}>
                <p className="font-display text-3xl font-semibold">Launch sprints</p>
                <p className="shrink-0 text-right">
                  <span className="block font-display text-3xl font-semibold text-neon-cyan">2 wk</span>
                  <span className="block text-xs text-muted-foreground">sprint cycles</span>
                </p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute top-0 bottom-0 left-6 w-px bg-border" aria-hidden="true">
              <div className={"\x62g-gradient-neon size-full \x6frigin-top \x73hadow-glow-cyan"} style={{ transform: "scaleY(0)" }} />
            </div>
            <ol className={"relative \x73pace-y-12 \x6cg:\x73pace-y-0"}>
              <li className="relative flex flex-col justify-center pl-18 lg:min-h-[58vh]">
                <div className="transition-opacity duration-500 lg:opacity-45">
                  <span className={"absolute top-0 left-0 flex size-12 items-center justify-center rounded-full \x62order bg-background transition-all duration-500 lg:top-1/2 \x6cg:\x2dtranslate-y-1/\x32 \x62order-neon-cyan/\x330 \x74ext-neon-cyan/\x370"}>
                    <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
                      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
                      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
                      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
                      <circle cx="12" cy="12" r="3" />
                      <path d="m16 16-1.9-1.9" />
                    </svg>
                  </span>
                  <p className="font-mono text-xs text-neon-violet">STEP 01 · Week 1–2</p>
                  <h3 className="mt-2 text-xl font-semibold lg:text-3xl">Neural audit</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">We scan your site, market and competitors to map every gap and opportunity.</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Crawl &amp; index map</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Competitor gap report</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Quick-win list</li>
                  </ul>
                  <p className={"mt-5 text-sm text-muted-foreground \x6cg:\x68idden"}><span className="font-display text-lg font-semibold text-neon-cyan">400+</span> checks run on your site</p>
                </div>
              </li>
              <li className="relative flex flex-col justify-center pl-18 lg:min-h-[58vh]">
                <div className="transition-opacity duration-500 lg:opacity-45">
                  <span className={"absolute top-0 left-0 flex size-12 items-center justify-center rounded-full \x62order bg-background transition-all duration-500 lg:top-1/2 \x6cg:\x2dtranslate-y-1/\x32 \x62order-neon-cyan/\x330 \x74ext-neon-cyan/\x370"}>
                    <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                  <p className="font-mono text-xs text-neon-violet">STEP 02 · Week 2–3</p>
                  <h3 className="mt-2 text-xl font-semibold lg:text-3xl">Strategy model</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">Forecasts turn findings into a prioritised roadmap with projected revenue impact.</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>12-month traffic forecast</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Prioritised roadmap</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Revenue projection</li>
                  </ul>
                  <p className={"mt-5 text-sm text-muted-foreground \x6cg:\x68idden"}><span className="font-display text-lg font-semibold text-neon-cyan">12 mo</span> forecast before you commit</p>
                </div>
              </li>
              <li className="relative flex flex-col justify-center pl-18 lg:min-h-[58vh]">
                <div className="transition-opacity duration-500">
                  <span className={"absolute top-0 left-0 flex size-12 items-center justify-center rounded-full \x62order bg-background transition-all duration-500 lg:top-1/2 \x6cg:\x2dtranslate-y-1/\x32 \x73cale-110 \x62order-neon-cyan text-neon-cyan \x73hadow-glow-cyan"}>
                    <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09" />
                      <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
                      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05" />
                    </svg>
                  </span>
                  <p className="font-mono text-xs text-neon-violet">STEP 03 · Week 4+</p>
                  <h3 className="mt-2 text-xl font-semibold lg:text-3xl">Launch sprints</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">Engineers, editors and PR ship improvements in focused two-week sprints.</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Technical fixes shipped</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Content published</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Links earned</li>
                  </ul>
                  <p className={"mt-5 text-sm text-muted-foreground \x6cg:\x68idden"}><span className="font-display text-lg font-semibold text-neon-cyan">2 wk</span> sprint cycles</p>
                </div>
              </li>
              <li className="relative flex flex-col justify-center pl-18 lg:min-h-[58vh]">
                <div className="transition-opacity duration-500 lg:opacity-45">
                  <span className={"absolute top-0 left-0 flex size-12 items-center justify-center rounded-full \x62order bg-background transition-all duration-500 lg:top-1/2 \x6cg:\x2dtranslate-y-1/\x32 \x62order-neon-cyan/\x330 \x74ext-neon-cyan/\x370"}>
                    <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                      <path d="m19 9-5 5-4-4-3 3" />
                    </svg>
                  </span>
                  <p className="font-mono text-xs text-neon-violet">STEP 04 · Ongoing</p>
                  <h3 className="mt-2 text-xl font-semibold lg:text-3xl">Learn &amp; scale</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">Live data retrains the plan, doubling down on what compounds.</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Live dashboard</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Monthly model retrain</li>
                    <li className={"rounded-full \x62order \x62order-border \x62g-secondary/\x360 px-3 py-1 text-xs \x74ext-foreground/\x390"}>Quarterly forecast review</li>
                  </ul>
                  <p className={"mt-5 text-sm text-muted-foreground \x6cg:\x68idden"}><span className="font-display text-lg font-semibold text-neon-cyan">24/7</span> performance tracking</p>
                </div>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionClientTestimonials() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="testimonials" aria-label="Client testimonials">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-1/3 left-1/2 size-136 \x2dtranslate-x-1/\x32 \x62g-neon-violet/\x312"} aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Testimonials</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Trusted by teams who <span className="text-gradient">measure everything</span></h2>
        </div>
        <div className="glass neon-border relative mt-14 overflow-hidden rounded-3xl p-7 sm:p-12">
          <svg className={"absolute top-6 right-6 size-16 \x74ext-neon-cyan/\x315 sm:size-24"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
            <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
          </svg>
          <div className="relative min-h-72 sm:min-h-60" aria-live="off" data-site-import-desktop-variant="">
            <figure className="cursor-grab touch-pan-y active:cursor-grabbing select-none" style={{ opacity: "1", filter: "blur(0px)", transform: "none", touchAction: "pan-y" } as CSSProperties} draggable="false">
              <div className="flex gap-1 text-neon-cyan" role="img" aria-label="Rated 5 out of 5">
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <blockquote className="mt-6 font-display text-xl leading-snug font-medium text-balance sm:text-3xl">"They are the first agency that made AI search feel like an opportunity. We are now cited in answers our competitors are not."</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className={"\x62g-gradient-neon flex size-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-primary-foreground"}>PS</span>
                <span className="min-w-0">
                  <span className="block font-semibold">Priya Shah</span>
                  <span className="block text-sm text-muted-foreground">CMO, Vertex Cloud</span>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className="relative min-h-72 sm:min-h-60" style={{ "--site-import-responsive-display": "block" } as CSSProperties} aria-live="off" data-site-import-mobile-variant="">
            <figure className="cursor-grab touch-pan-y active:cursor-grabbing select-none" style={{ opacity: "1", filter: "blur(0px)", transform: "none", touchAction: "pan-y" } as CSSProperties} draggable="false">
              <div className="flex gap-1 text-neon-cyan" role="img" aria-label="Rated 5 out of 5">
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
                <svg className={"size-4 \x66ill-current"} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
                </svg>
              </div>
              <blockquote className="mt-6 font-display text-xl leading-snug font-medium text-balance sm:text-3xl">"The forecasting is uncanny. We planned our whole peak season around their keyword model and it landed within four percent."</blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className={"\x62g-gradient-neon flex size-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-primary-foreground"}>DR</span>
                <span className="min-w-0">
                  <span className="block font-semibold">Daniel Reyes</span>
                  <span className="block text-sm text-muted-foreground">Head of Growth, Northwind Commerce</span>
                </span>
              </figcaption>
            </figure>
          </div>
          <div className={"relative mt-8 flex flex-wrap items-center justify-between gap-4 \x62order-t \x62order-border pt-6"}>
            <div className="flex items-center gap-1">
              <button className="flex size-8 items-center justify-center" type="button" aria-label="Show testimonial 1 of 4">
                <span className={"h-1.5 rounded-full transition-all duration-500 w-2.5 \x62g-muted-foreground/\x340"} />
              </button>
              <button className="flex size-8 items-center justify-center" type="button" aria-label="Show testimonial 2 of 4">
                <span className={"h-1.5 rounded-full transition-all duration-500 w-2.5 \x62g-muted-foreground/\x340"} />
              </button>
              <button className="flex size-8 items-center justify-center" type="button" aria-label="Show testimonial 3 of 4" aria-current="true">
                <span className={"h-1.5 rounded-full transition-all duration-500 \x62g-gradient-neon w-8 \x73hadow-glow-cyan"} />
              </button>
              <button className="flex size-8 items-center justify-center" type="button" aria-label="Show testimonial 4 of 4">
                <span className={"h-1.5 rounded-full transition-all duration-500 w-2.5 \x62g-muted-foreground/\x340"} />
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:text-neon-cyan" type="button"><svg className="size-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="14" y="3" width="5" height="18" rx="1" /><rect x="5" y="3" width="5" height="18" rx="1" /></svg>Pause</button>
              <button className={"glass inline-flex size-11 items-center justify-center rounded-full transition-colors \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan"} type="button" aria-label="Previous testimonial">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button className={"glass inline-flex size-11 items-center justify-center rounded-full transition-colors \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan"} type="button" aria-label="Next testimonial">
                <svg className="size-5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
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
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Pricing</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Clear plans. <span className="text-gradient">Serious returns.</span></h2>
          <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>Every plan includes a forecast, a live dashboard and a named strategist. No setup fees.</p>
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
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:py-32" id="faq">
      <div className="mx-auto max-w-3xl">
        <div className="max-w-2xl mx-auto text-center">
          <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />FAQ</p>
          <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Questions, <span className="text-gradient">answered</span></h2>
        </div>
        <div className="mt-12">
          <div className={"\x73pace-y-3"}>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state="open">
                <h3 className="flex" data-state="open">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-controls="radix-_R_oqn7aq_" aria-expanded="true" data-state="open" id="radix-_R_8qn7aq_">How quickly will we see results?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)", transitionDuration: "0s", animationName: "none", "--radix-collapsible-content-height": "72px", "--radix-collapsible-content-width": "718px" } as CSSProperties} data-state="open" id="radix-_R_oqn7aq_" role="region" aria-labelledby="radix-_R_8qn7aq_">
                  <div className="pt-0 pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">Technical fixes often show movement within four to six weeks. Compounding growth in traffic and revenue typically builds from month three onward, and we share a forecast before you commit.</div>
                </div>
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_9an7aq_">How do you use AI in your work?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_pan7aq_" hidden role="region" aria-labelledby="radix-_R_9an7aq_" />
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_9qn7aq_">Will AI-written content hurt our rankings?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_pqn7aq_" hidden role="region" aria-labelledby="radix-_R_9qn7aq_" />
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_aan7aq_">Do you optimise for AI answers as well as classic search?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_qan7aq_" hidden role="region" aria-labelledby="radix-_R_aan7aq_" />
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_aqn7aq_">Is there a minimum contract?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_qqn7aq_" hidden role="region" aria-labelledby="radix-_R_aqn7aq_" />
              </div>
            </div>
            <div style={{ opacity: "1", transform: "none" }}>
              <div className={"glass neon-border relative rounded-2xl \x62order-b-0 px-5 transition-shadow duration-500 \x64ata-[\x73tate=\x6fpen]:\x73hadow-glow-blue sm:px-6"} data-state="closed">
                <h3 className="flex" data-state="closed">
                  <button className={"flex flex-1 items-center justify-between cursor-pointer transition-all text-left [&[\x64ata-state=\x6fpen]>\x73vg]:\x72otate-180 py-5 font-display text-base font-medium hover:text-neon-cyan \x68over:\x6eo-underline sm:text-lg [&>\x73vg]:\x73ize-5 [&>\x73vg]:\x74ext-neon-cyan"} type="button" aria-expanded="false" data-state="closed" id="radix-_R_ban7aq_">Can you work alongside our in-house team?<svg className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></button>
                </h3>
                <div className={"overflow-hidden text-sm \x64ata-[\x73tate=\x63losed]:\x61nimate-accordion-up \x64ata-[\x73tate=\x6fpen]:\x61nimate-accordion-down"} style={{ "--radix-accordion-content-height": "var(--radix-collapsible-content-height)", "--radix-accordion-content-width": "var(--radix-collapsible-content-width)" } as CSSProperties} data-state="closed" id="radix-_R_ran7aq_" hidden role="region" aria-labelledby="radix-_R_ban7aq_" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ImportedSectionLetSMapYour() {
  return (
    <section className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32" id="contact">
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl bottom-[-20%] left-[-10%] size-128 \x62g-neon-cyan/\x312"} aria-hidden="true" />
      <div className={"pointer-events-none absolute rounded-full \x62lur-3xl top-[-10%] right-[-10%] size-112 \x62g-neon-violet/\x314"} aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="min-w-0">
          <div className="max-w-2xl">
            <p className="eyebrow inline-flex items-center gap-2 text-neon-cyan" style={{ opacity: "1", transform: "none" }}><span className={"size-1.5 rounded-full \x62g-neon-cyan \x73hadow-glow-cyan"} />Contact</p>
            <h2 className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl" style={{ opacity: "1", transform: "none" }}>Let's map your <span className="text-gradient">search advantage</span></h2>
            <p className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg" style={{ opacity: "1", transform: "none" }}>Tell us about your goals and we will come back with a free AI-powered audit and a growth forecast.</p>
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
        <form className={"glass neon-border relative rounded-3xl p-6 \x73hadow-panel sm:p-9"} style={{ opacity: "1", transform: "none" }} noValidate>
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
              <input className={"flex w-full \x62order px-3 py-1 \x73hadow-sm \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x66ile:\x74ext-foreground \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 h-12 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base"} id="name" autoComplete="name" placeholder="Alex Morgan" maxLength={100} aria-invalid="false" name="name" />
            </div>
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="email">Work email</label>
              <input className={"flex w-full \x62order px-3 py-1 \x73hadow-sm \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x66ile:\x74ext-foreground \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 h-12 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base"} type="email" id="email" autoComplete="email" placeholder="alex@company.com" maxLength={255} aria-invalid="false" name="email" />
            </div>
          </div>
          <div className="mt-5">
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="website">Website (optional)</label>
              <input className={"flex w-full \x62order px-3 py-1 \x73hadow-sm \x66ile:\x62order-0 \x66ile:\x62g-transparent \x66ile:\x74ext-sm \x66ile:\x66ont-medium \x66ile:\x74ext-foreground \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 h-12 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base"} id="website" inputMode="url" autoComplete="url" placeholder="company.com" maxLength={255} name="website" />
            </div>
          </div>
          <fieldset className="mt-5">
            <legend className="text-sm font-medium">Monthly budget</legend>
            <div className="mt-2.5 flex flex-wrap gap-2">
              <button className={"min-h-11 rounded-full \x62order px-4 text-sm font-medium transition-all duration-300 \x62order-input \x62g-surface/\x370 text-muted-foreground \x68over:\x62order-neon-blue/\x350 hover:text-foreground"} type="button" aria-pressed="false">Under $2k</button>
              <button className={"min-h-11 rounded-full \x62order px-4 text-sm font-medium transition-all duration-300 \x62order-neon-cyan \x62g-neon-cyan/\x315 text-neon-cyan \x73hadow-glow-cyan"} type="button" aria-pressed="true">$2k – $5k</button>
              <button className={"min-h-11 rounded-full \x62order px-4 text-sm font-medium transition-all duration-300 \x62order-input \x62g-surface/\x370 text-muted-foreground \x68over:\x62order-neon-blue/\x350 hover:text-foreground"} type="button" aria-pressed="false">$5k – $10k</button>
              <button className={"min-h-11 rounded-full \x62order px-4 text-sm font-medium transition-all duration-300 \x62order-input \x62g-surface/\x370 text-muted-foreground \x68over:\x62order-neon-blue/\x350 hover:text-foreground"} type="button" aria-pressed="false">$10k+</button>
            </div>
          </fieldset>
          <div className="mt-5">
            <div className={"\x73pace-y-2"}>
              <label className={"text-sm font-medium leading-none \x70eer-disabled:\x63ursor-not-allowed \x70eer-disabled:\x6fpacity-70"} htmlFor="message">What would you like to achieve?</label>
              <textarea className={"flex w-full \x62order px-3 \x73hadow-sm \x66ocus-visible:\x6futline-hidden \x64isabled:\x63ursor-not-allowed disabled:opacity-50 rounded-xl \x62order-input \x62g-surface/\x370 text-base transition-shadow duration-300 \x70laceholder:\x74ext-muted-foreground/\x370 \x68over:\x62order-neon-blue/\x350 \x66ocus-visible:\x62order-neon-cyan \x66ocus-visible:\x72ing-2 \x66ocus-visible:\x72ing-neon-cyan/\x330 \x66ocus-visible:\x73hadow-glow-cyan md:text-base h-auto min-h-32 py-3"} id="message" name="message" rows={5} maxLength={1000} placeholder="We want to grow organic revenue in our main market..." aria-invalid="false" />
            </div>
          </div>
          <span className="inline-flex mt-7 w-full" style={{ transform: "none" }}>
            <button className={"inline-flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer \x66ocus-visible:\x6futline-hidden \x66ocus-visible:\x72ing-1 \x66ocus-visible:\x72ing-ring \x64isabled:\x70ointer-events-none disabled:opacity-50 \x64isabled:\x63ursor-not-allowed [&\x5fsvg]:\x70ointer-events-none [&\x5fsvg]:\x73ize-4 [&\x5fsvg]:\x73hrink-0 rounded-full \x62g-gradient-neon \x61nimate-gradient font-semibold text-primary-foreground \x73hadow-glow-cyan transition-shadow duration-300 \x68over:\x73hadow-glow-violet h-12 px-7 text-base w-full"} type="submit">Request my free audit <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z" /><path d="m21.854 2.147-10.94 10.939" /></svg></button>
          </span>
          <p className="mt-4 min-h-5 text-sm text-neon-cyan" role="status" aria-live="polite" />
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
        <div className={"flex flex-col gap-10 \x6dd:\x66lex-row \x6dd:\x69tems-start \x6dd:\x6austify-between"}>
          <div className="max-w-sm">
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
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-1 sm:grid-cols-3">
              <li>
                <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#services">Services</a>
              </li>
              <li>
                <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#about">About</a>
              </li>
              <li>
                <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#work">Work</a>
              </li>
              <li>
                <a className="inline-flex min-h-10 items-center text-sm text-muted-foreground transition-colors hover:text-neon-cyan" href="#process">Process</a>
              </li>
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
          </nav>
        </div>
        <div className={"mt-12 flex flex-col-reverse items-start justify-between gap-4 \x62order-t \x62order-border pt-6 \x73m:\x66lex-row \x73m:\x69tems-center"}>
          <p className="text-xs text-muted-foreground">© 2026 D4S. All rights reserved.</p>
          <a className={"glass inline-flex min-h-10 items-center gap-2 rounded-full px-4 text-xs font-medium transition-colors \x68over:\x62order-neon-cyan/\x360 hover:text-neon-cyan"} href="#top">Back to top <svg className="size-3.5" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7" /><path d="M12 19V5" /></svg></a>
        </div>
      </div>
    </footer>
  );
}

function ImportedAsideEditWithLovable() {
  return (
    <aside className="[will-change:transform,opacity]" id="lovable-badge" role="complementary" dir="ltr" lang="en" aria-label="Edit with Lovable"><a aria-label="Edit with Lovable" href="https://lovable.dev/projects/7823e668-6b98-449f-90fd-e63d0f896aa7?utm_source=lovable-badge" id="lovable-badge-cta" rel="noopener nofollow" target="_blank">{"\n\t\t"}<span id="lovable-badge-text">Edit with</span>{"\n\t\t"}<span id="lovable-badge-logo"><svg xmlns="http://www.w3.org/2000/svg" width="52" height="16" fill="none" viewBox="0 0 52 16">{"\n  "}<path fill="#FCFBF8" fillRule="evenodd" d="M20.318 5.25c.643 0 1.206.14 1.69.418a2.81 2.81 0 0 1 1.118 1.191c.266.513.4 1.115.4 1.807s-.134 1.296-.4 1.812a2.81 2.81 0 0 1-1.118 1.193c-.484.278-1.047.418-1.69.418s-1.208-.14-1.695-.418a2.85 2.85 0 0 1-1.125-1.193c-.262-.516-.393-1.12-.393-1.812s.131-1.294.393-1.807a2.848 2.848 0 0 1 1.125-1.191c.487-.279 1.052-.418 1.695-.418Zm0 1.425c-.27 0-.504.076-.7.228-.193.147-.34.37-.443.67-.102.295-.153.66-.153 1.093 0 .435.05.801.153 1.1.102.3.25.524.443.676.196.147.43.22.7.22.27 0 .502-.073.694-.22.193-.152.341-.375.443-.67.103-.299.153-.667.153-1.106 0-.65-.112-1.145-.337-1.481a1.08 1.08 0 0 0-.953-.51ZM32.7 5.25c.61 0 1.127.1 1.549.3.422.197.74.48.953.849.217.368.325.809.325 1.32v2.704c0 .29.02.562.062.812.044.245.108.4.19.466V12h-1.935a5.895 5.895 0 0 1-.105-.684 7.745 7.745 0 0 1-.02-.228 2.293 2.293 0 0 1-.151.203c-.205.242-.47.437-.793.584-.32.143-.685.215-1.094.215-.406 0-.77-.08-1.094-.24a1.845 1.845 0 0 1-.756-.682 1.984 1.984 0 0 1-.27-1.045c0-.606.178-1.069.535-1.388.356-.324.87-.534 1.542-.633l1.125-.16c.225-.032.403-.074.534-.123a.622.622 0 0 0 .288-.196.549.549 0 0 0 .093-.327.65.65 0 0 0-.11-.367.702.702 0 0 0-.32-.27c-.14-.07-.31-.105-.51-.105-.32 0-.576.083-.768.251-.193.164-.298.39-.314.676h-1.923c.016-.434.147-.82.393-1.155.25-.34.596-.604 1.039-.792.442-.189.954-.283 1.535-.283Zm.99 3.498a.98.98 0 0 1-.215.14 2.49 2.49 0 0 1-.584.178l-.473.092c-.315.061-.553.156-.713.283-.155.127-.233.305-.233.534 0 .23.084.412.252.547.168.135.383.203.645.203s.494-.058.694-.173c.201-.118.355-.282.461-.49.11-.21.166-.448.166-.714v-.6Zm4.526-2.375c.065-.125.138-.243.221-.349.197-.25.437-.44.719-.571.282-.135.6-.203.952-.203.528 0 .988.138 1.377.412.389.275.688.67.896 1.186.21.512.314 1.12.314 1.824 0 .7-.107 1.309-.32 1.825-.213.512-.518.906-.915 1.18-.393.275-.854.412-1.383.412-.352 0-.667-.062-.946-.184a1.832 1.832 0 0 1-.7-.554 2.2 2.2 0 0 1-.234-.383V12h-1.843V3h1.862v3.373Zm1.284.296c-.274 0-.51.085-.707.253-.192.163-.338.397-.436.7a3.376 3.376 0 0 0-.148 1.05c0 .406.05.759.148 1.058.098.299.243.53.436.694.197.164.433.246.707.246.279 0 .512-.082.7-.246.193-.164.336-.395.43-.694.099-.3.148-.652.148-1.058 0-.405-.05-.757-.147-1.056-.095-.299-.238-.53-.43-.694a1.015 1.015 0 0 0-.7-.253Zm9.416-1.419c.602 0 1.136.131 1.604.393.466.262.829.643 1.086 1.143.263.5.394 1.097.394 1.794 0 .25-.002.449-.006.596H47.51c.018.288.071.538.164.75a1.3 1.3 0 0 0 .491.596c.214.13.465.196.757.196.319 0 .583-.082.792-.246.209-.167.34-.403.393-.706h1.862a2.48 2.48 0 0 1-.485 1.235 2.54 2.54 0 0 1-1.051.805c-.439.188-.949.283-1.53.283-.655 0-1.225-.125-1.708-.375a2.672 2.672 0 0 1-1.13-1.143c-.267-.508-.4-1.137-.4-1.887 0-.712.14-1.327.418-1.843a2.86 2.86 0 0 1 1.155-1.186c.491-.27 1.051-.405 1.678-.405Zm-.044 1.345c-.274 0-.516.068-.725.203a1.29 1.29 0 0 0-.479.59 2.045 2.045 0 0 0-.132.498h2.562a1.873 1.873 0 0 0-.138-.602 1.061 1.061 0 0 0-.418-.516 1.243 1.243 0 0 0-.67-.173Z" clipRule="evenodd" />{"\n  "}<path fill="#FCFBF8" d="m26.605 9.995 1.342-4.566h1.924L27.628 12h-2.07l-2.33-6.57h1.98l1.397 4.565Zm-13.013.143h2.256c1.632 0 1.421 1.837 1.418 1.861h-5.603V3h1.93v7.138Zm31.516 1.861h-1.862V3h1.862v8.999Z" />{"\n  "}<path fill="url(#a)" fillRule="evenodd" d="M2.7 3c1.492 0 2.7 1.192 2.7 2.663v1.012h.9c1.49 0 2.7 1.192 2.7 2.662S7.791 12 6.3 12H0V5.663C0 4.193 1.209 3 2.7 3Z" clipRule="evenodd" />{"\n  "}<defs><radialGradient id="a" cx="0" cy="0" r="1" gradientTransform="matrix(-1.54236 7.07838 -10.231 -2.15602 4.627 5.022)" gradientUnits="userSpaceOnUse"><stop offset=".106" stopColor="#FE7B02" /><stop offset=".394" stopColor="#FE3F21" /><stop offset=".608" stopColor="#F858BC" /><stop offset=".929" stopColor="#575ECF" /></radialGradient></defs>{"\n"}</svg>{"\n\n"}</span>{"\n\t"}</a><span id="lovable-badge-divider" aria-hidden="true" /><button id="lovable-badge-close" aria-label="Dismiss" title="Dismiss" type="button">{"\n\t\t"}<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="none" viewBox="0 0 16 16" aria-hidden="true">{"\n\t\t\t"}<path d="M10.646 4.646a.5.5 0 1 1 .707.708L8.707 8l2.646 2.646a.5.5 0 1 1-.707.707L8 8.707l-2.646 2.646a.5.5 0 1 1-.708-.707L7.293 8 4.646 5.354a.5.5 0 1 1 .708-.708L8 7.293l2.646-2.647Z" />{"\n\t\t"}</svg>{"\n\t"}</button></aside>
  );
}


function useImportedLayout() {
  useEffect(() => {
    const scrollingAreas = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-root]"));
    const scrollTop = () =>
      scrollingAreas.find(
        (node) =>
          node.clientHeight > 0 &&
          node.scrollHeight > node.clientHeight &&
          /^(auto|scroll)$/.test(getComputedStyle(node).overflowY),
      )?.scrollTop ?? window.scrollY;
    const scrollHeaders = Array.from(document.querySelectorAll<HTMLElement>("[data-site-import-scroll-header]"))
      .slice(0, 128)
      .flatMap((node) => {
        try {
          const states = JSON.parse(node.dataset["siteImportScrollHeader"] || "{}");
          if (!states || typeof states !== "object") return [];
          for (const key of ["desktop", "mobile"]) {
            const state = states[key];
            if (
              !state ||
              !Array.isArray(state.added) ||
              !Array.isArray(state.removed) ||
              state.added.length + state.removed.length > 32
            )
              delete states[key];
          }
          return [
            {
              node,
              states,
              original: new Set(node.classList),
              originalFill: node.getAttribute("fill"),
              transform: node.style.getPropertyValue("transform"),
              priority: node.style.getPropertyPriority("transform"),
            },
          ];
        } catch {
          return [];
        }
      });
    function syncScrollHeaders(reset = false) {
      for (const { node, states, original, originalFill, transform, priority } of scrollHeaders) {
        if (!reset && node.getAttribute("data-import-menu-open") === "true") continue;
        const state = states[innerWidth < 768 ? "mobile" : "desktop"];
        if ([states.desktop, states.mobile].some((entry) => entry && Object.hasOwn(entry, "fill"))) {
          if (originalFill === null) node.removeAttribute("fill");
          else node.setAttribute("fill", originalFill);
        }
        if (states.desktop?.transform || states.mobile?.transform) {
          if (transform) node.style.setProperty("transform", transform, priority);
          else node.style.removeProperty("transform");
        }
        for (const value of [states.desktop, states.mobile].filter(Boolean) as {
          added: string[];
          removed: string[];
        }[]) {
          for (const token of [...(value.added || []), ...(value.removed || [])]) {
            if (typeof token !== "string" || !token || /\s/.test(token)) continue;
            node.classList.toggle(token, original.has(token));
          }
        }
        if (reset || !state || !Number.isFinite(state.threshold) || scrollTop() < state.threshold) continue;
        let until = state.until;
        if (
          typeof state.untilAnchor === "string" &&
          /^\d$/.test(state.untilAnchor) &&
          Number.isFinite(state.untilProgress) &&
          Math.abs(state.untilProgress) <= 2
        ) {
          const anchor = document.querySelector<HTMLElement>(
            '[data-site-import-header-end="' + state.untilAnchor + '"]',
          );
          if (anchor) until = anchor.getBoundingClientRect().top + scrollTop() + innerHeight * state.untilProgress;
        }
        if (Number.isFinite(until) && scrollTop() >= until) continue;
        if (state.fill === null) node.removeAttribute("fill");
        else if (typeof state.fill === "string" && state.fill.length <= 256 && !/url\(/i.test(state.fill))
          node.setAttribute("fill", state.fill);
        if (
          typeof state.transform === "string" &&
          state.transform.length <= 128 &&
          CSS.supports("transform", state.transform)
        )
          node.style.setProperty("transform", state.transform, "important");
        for (const token of state.added || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.add(token);
        for (const token of state.removed || [])
          if (typeof token === "string" && token && !/\s/.test(token)) node.classList.remove(token);
      }
    }
    const handleScroll = () => {
      syncScrollHeaders();
    };
    function resizeSummaries() {
      syncScrollHeaders();
    }
    document.addEventListener("load", handleScroll, true);
    resizeSummaries();
    const parallaxFrame = requestAnimationFrame(handleScroll);
    window.addEventListener("resize", resizeSummaries);
    document.addEventListener("scroll", handleScroll, { passive: true, capture: true });
    return () => {
      cancelAnimationFrame(parallaxFrame);
      syncScrollHeaders(true);
      document.removeEventListener("load", handleScroll, true);
      window.removeEventListener("resize", resizeSummaries);
      document.removeEventListener("scroll", handleScroll, true);
    };
  }, []);
}
