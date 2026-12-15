import { useEffect, useRef, useState } from "react";
import InteractiveHoverButton from "./InteractiveHoverButton";
import {
  CountUp,
  ScrambleWord,
} from "../lib/motion";
import { SERVICES, STATS } from "../lib/data";
import { goRoute, goSection, SERVICE_ROUTES } from "../lib/router";

const WORDS = ["SELL.", "SCALE.", "CONVERT.", "LEAD."];

const DISCIPLINES = SERVICES.map((s) => ({
  id: s.id,
  num: s.num,
  label:
    s.id === "website-designing"
      ? "Websites"
      : s.id === "ecommerce"
      ? "E-Commerce"
      : s.id === "shopify"
      ? "Shopify"
      : s.id === "medical-content"
      ? "Medical Content"
      : s.id === "app-development"
      ? "App Development"
      : "Agentic AI",
  tag: s.tag,
  route: SERVICE_ROUTES[s.id],
}));

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, []);

  const togglePlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-ink"
    >
      {/* ------------------------------------------------------------ */}
      {/* 1. Full-size background video with cinematic grading         */}
      {/* ------------------------------------------------------------ */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          poster="./hero-video-poster.jpg"
          style={{
            objectPosition: "100% center",
            transform: "scale(1.06) translate(3%, 0)",
            filter: "brightness(0.76) contrast(1.12)",
          }}
          className="h-full w-full object-cover transition-all duration-700"
        >
          <source src="./hero-pexels-office.mp4" type="video/mp4" />
          <source src="./hero-programming-dark.mp4" type="video/mp4" />
        </video>

        {/* Left-to-right dark gradient for sharp typographic contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 via-48% to-ink/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 via-30% to-ink/60" />

        {/* Subtle structural grid lines matching the site */}
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-20" />
      </div>

      {/* ------------------------------------------------------------ */}
      {/* 2. Foreground Editorial Content                              */}
      {/* ------------------------------------------------------------ */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-20 pb-4 md:px-8 md:pt-24 md:pb-6">
        {/* Quiet editorial meta line (no pill chrome) */}
        <div className="flex items-center justify-between gap-4 border-b border-line/60 pb-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mist sm:text-[11px]">
            <span className="text-coral">( 00 · Studio )</span>
            <span className="hidden sm:inline">
              <span className="mx-3 text-line">/</span>
              <span className="text-paper/85">Listen · Learn · Engage</span>
            </span>
          </p>

          <button
            type="button"
            onClick={togglePlayback}
            aria-label={isPlaying ? "Pause background reel" : "Play background reel"}
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-mist transition-colors hover:text-paper"
          >
            <span className="grid h-5 w-5 place-items-center border border-line bg-ink-2/70 text-coral">
              {isPlaying ? (
                <svg className="h-2.5 w-2.5" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4 3h3v10H4zM9 3h3v10H9z" />
                </svg>
              ) : (
                <svg className="h-2.5 w-2.5 translate-x-0.5" fill="currentColor" viewBox="0 0 16 16">
                  <path d="M4 3l9 5-9 5z" />
                </svg>
              )}
            </span>
            <span className="hidden sm:inline">{isPlaying ? "Pause Reel" : "Play Reel"}</span>
          </button>
        </div>

        {/* Monumental Headline */}
        <div className="my-auto py-4 md:py-6 max-w-5xl">
          <h1 className="font-display font-extrabold uppercase tracking-tight">
            <span className="block text-[10.5vw] leading-[0.9] text-paper sm:text-6xl md:text-[4.25rem] lg:text-[4.8rem] xl:text-[5.75rem]">
              We make brands
            </span>
            <span className="block text-[10.5vw] leading-[0.92] text-coral sm:text-6xl md:text-[4.25rem] lg:text-[4.8rem] xl:text-[5.75rem] drop-shadow-[0_4px_32px_rgba(255,77,46,0.2)]">
              <ScrambleWord words={WORDS} />
            </span>
          </h1>

          {/* Focused 2-line studio positioning */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-mist sm:text-base md:mt-5 md:text-[17px]">
            A digital growth studio engineering high-converting platforms,
            healthcare authority, and autonomous AI workflows built to turn
            attention into measurable revenue.
          </p>

          {/* Primary Actions */}
          <div className="mt-5 flex flex-wrap items-center gap-3.5 md:mt-6 md:gap-4">
            <InteractiveHoverButton
              href="about-us"
              onClick={() => goRoute("about-us")}
              className="border-coral bg-coral/15 px-7 py-3.5 backdrop-blur-sm hover:bg-coral hover:text-ink"
              dotClass="bg-coral"
              textClass="text-coral"
              hoverTextClass="text-ink"
            >
              More on LLE Social Media
            </InteractiveHoverButton>

            <InteractiveHoverButton
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                goSection("work");
              }}
              className="border-line bg-ink-2/70 px-7 py-3.5 backdrop-blur-sm hover:border-paper"
              dotClass="bg-paper"
              textClass="text-paper"
              hoverTextClass="text-ink"
            >
              See Our Works
            </InteractiveHoverButton>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------ */}
      {/* 3. Architectural Bottom Dock (Disciplines Directory + Stats) */}
      {/* ------------------------------------------------------------ */}
      <div className="relative z-10 border-t border-line/90 bg-ink/90 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          {/* Interactive 6-column Capability Directory (replaces AI pills) */}
          <div className="grid grid-cols-2 border-b border-line/70 sm:grid-cols-3 lg:grid-cols-6">
            {DISCIPLINES.map((d, i) => {
              const borders = [
                "border-line/60",
                i % 2 === 1 ? "border-l pl-4" : "pl-0",
                i >= 2 ? "border-t" : "",
                i % 3 !== 0 ? "sm:border-l sm:pl-4" : "sm:border-l-0 sm:pl-0",
                i >= 3 ? "sm:border-t" : "sm:border-t-0",
                i > 0 ? "lg:border-l lg:pl-4" : "lg:border-l-0 lg:pl-0",
                "lg:border-t-0",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <a
                  key={d.id}
                  href={d.route ?? `#${d.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (d.route) goRoute(d.route);
                    else goSection("services");
                  }}
                  className={`group flex items-center justify-between gap-2 py-2.5 pr-4 transition-colors hover:text-coral md:py-3 ${borders}`}
                >
                <div className="min-w-0">
                  <span className="block font-mono text-[9px] tracking-[0.2em] text-coral/80">
                    {d.num}
                  </span>
                  <span className="block truncate font-display text-xs font-semibold tracking-tight text-paper/90 transition-colors group-hover:text-coral sm:text-[13px]">
                    {d.label}
                  </span>
                </div>
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3 shrink-0 text-mist/50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-coral"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M3 13L13 3M6 3h7v7" />
                </svg>
              </a>
              );
            })}
          </div>

          {/* Flush Metrics & Scroll Bar */}
          <div className="flex flex-col justify-between gap-4 py-3 sm:flex-row sm:items-center md:py-4">
            <div className="grid flex-1 grid-cols-2 gap-y-4 sm:grid-cols-4">
              {STATS.map((s, i) => (
                <div
                  key={s.label}
                  className={`${
                    i > 0 ? "sm:border-l sm:border-line/60 sm:pl-6" : ""
                  }`}
                >
                  <p className="font-display text-2xl font-bold tracking-tight text-paper md:text-3xl">
                    <CountUp to={s.value} suffix={s.suffix} immediate />
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.2em] text-mist">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            <a
              href="#about"
              onClick={(e) => {
                e.preventDefault();
                goSection("about");
              }}
              aria-label="Scroll to next section"
              className="group inline-flex shrink-0 items-center gap-2.5 self-start font-mono text-[10px] uppercase tracking-[0.24em] text-mist transition-colors hover:text-coral sm:self-center sm:mr-44"
            >
              <span>Scroll · Discover</span>
              <span className="animate-cue grid h-7 w-7 place-items-center border border-line text-coral transition-colors group-hover:border-coral group-hover:bg-coral group-hover:text-ink">
                <svg
                  viewBox="0 0 16 16"
                  className="h-3 w-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M8 2v11M3 9l5 5 5-5" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
