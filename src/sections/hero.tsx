"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { DotGrid, type DotGridHandle } from "@/components/fx/dot-grid";
import { onSiteReady, prefersReducedMotion } from "@/lib/gsap";
import { siteConfig } from "@/site.config";
import { blurFor } from "@/lib/image-blur";
import { hero } from "@/content/home";

function Line({ children, index }: { children: ReactNode; index: number }) {
  return (
    <span data-line className="block pb-[0.06em]" style={{ "--i": index } as CSSProperties}>
      {children}{" "}
    </span>
  );
}

/**
 * The intro is CSS (see .hero-intro in globals.css), so the headline paints with the
 * first frame instead of waiting for JavaScript; that keeps the page's largest paint fast.
 *
 * `actions` is the CTA pair, rendered on the server (it checks which demo exists) and
 * passed in, since this component runs in the browser.
 */
export function Hero({ actions }: { actions: ReactNode }) {
  const gridRef = useRef<DotGridHandle>(null);
  const hotRef = useRef<HTMLSpanElement>(null);
  // The texture is decoration: fetch it once the page is up, so it never competes with the first paint.
  // Phones skip it (it is lazy and hidden there, so never fetched).
  const [texture, setTexture] = useState<"off" | "loading" | "shown">("off");

  useEffect(() => {
    const id = requestAnimationFrame(() => setTexture("loading"));
    return () => cancelAnimationFrame(id);
  }, []);

  // Once the filament has flickered on, the water answers
  useEffect(() => {
    const hot = hotRef.current;
    if (!hot || prefersReducedMotion()) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    const off = onSiteReady(() => {
      t = setTimeout(() => {
        const r = hot.getBoundingClientRect();
        gridRef.current?.rippleAt(r.left + r.width / 2, r.top + r.height / 2, 30);
      }, 700);
    });
    return () => {
      off();
      clearTimeout(t);
    };
  }, []);

  return (
    <section aria-labelledby="hero-title" className="relative isolate min-h-svh overflow-hidden">
      {siteConfig.assets.heroTexture && texture !== "off" && (
        <Image
          src={siteConfig.assets.heroTexture}
          alt="Liquid-metal texture with glowing red filament threads"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          placeholder="blur"
          blurDataURL={blurFor(siteConfig.assets.heroTexture)}
          onLoad={() => setTexture("shown")}
          className={`-z-20 hidden object-cover md:block object-[70%_50%] transition-opacity duration-1000 [mask-image:linear-gradient(100deg,transparent_30%,#000_80%)] ${texture === "shown" ? "opacity-35" : "opacity-0"}`}
        />
      )}
      <DotGrid
        ref={gridRef}
        className="absolute inset-0 -z-10 h-full w-full [mask-image:radial-gradient(140%_100%_at_60%_35%,#000_45%,transparent_100%)]"
        spacing={24}
      />
      <div aria-hidden="true" className="ambient -z-10 -right-40 bottom-[-20%] h-[38rem] w-[56rem] opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 bg-gradient-to-b from-transparent to-void"
      />

      <div className="hero-intro shell relative flex min-h-svh flex-col justify-end pt-32 pb-8 sm:pb-10">
        {/* Answers "who is this for" before the headline is read — the other half of
            the Mirror Test. Rides the same staggered intro as the headline lines. */}
        <p
          data-line
          style={{ "--i": 0 } as CSSProperties}
          className="mb-5 font-mono text-xs tracking-[0.2em] text-smoke uppercase sm:mb-7"
        >
          {siteConfig.audiences.join(" · ")}
        </p>
        <h1
          id="hero-title"
          className="max-w-[20ch] font-display text-[clamp(2.6rem,0.9rem+6.6vw,8.25rem)] leading-[0.92] tracking-[-0.02em] font-semibold text-bone"
        >
          <Line index={1}>{siteConfig.headline.lines[0]}</Line>
          <Line index={2}>
            {siteConfig.headline.lines[1]}{" "}
            <span className="relative inline-block">
              <span className="text-void [paint-order:stroke_fill] [-webkit-text-stroke:2px_rgb(158_10_18/0.9)]">
                {siteConfig.headline.hot}
              </span>
              {/* The glowing copy comes from CSS content, so the heading text (what search engines read) says the word once */}
              <span
                ref={hotRef}
                data-ignite
                data-text={siteConfig.headline.hot}
                aria-hidden="true"
                className="filament-text absolute inset-0 after:content-[attr(data-text)]"
              >
                <span className="absolute -inset-x-[0.25em] inset-y-[0.05em] -z-10 rounded-full bg-[radial-gradient(closest-side,rgb(232_16_26/0.4),transparent)] blur-2xl" />
              </span>
            </span>
          </Line>
          <Line index={3}>{siteConfig.headline.lines[2]}</Line>
        </h1>

        <div className="mt-8 grid items-end gap-8 sm:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              data-rise
              className="max-w-2xl rounded-r-2xl border-l-2 border-filament bg-gradient-to-r from-filament/[0.12] via-filament/[0.05] to-transparent px-5 py-4 text-lede font-medium leading-relaxed text-bone shadow-[inset_1px_0_18px_rgb(232_16_26/0.08)] sm:px-6 sm:py-5"
            >
              {hero.subhead}
            </p>
          </div>
          <div data-fade className="lg:col-span-5 lg:justify-self-end" style={{ "--i": 0 } as CSSProperties}>
            {actions}
          </div>
        </div>
      </div>
    </section>
  );
}
