"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { DotGrid } from "@/components/fx/dot-grid";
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
  // The texture is decoration: fetch it once the page is up, so it never competes with the first paint.
  // Phones skip it (it is lazy and hidden there, so never fetched).
  const [texture, setTexture] = useState<"off" | "loading" | "shown">("off");

  useEffect(() => {
    const id = requestAnimationFrame(() => setTexture("loading"));
    return () => cancelAnimationFrame(id);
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
        className="absolute inset-0 -z-10 h-full w-full [mask-image:radial-gradient(140%_100%_at_60%_35%,#000_45%,transparent_100%)]"
        spacing={24}
      />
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
          className="mb-5 text-sm font-medium text-smoke sm:mb-7"
        >
          AI automation for clinics · {siteConfig.audiences.join(" · ")}
        </p>
        <h1
          id="hero-title"
          className="max-w-[24ch] font-display text-[clamp(2.15rem,0.8rem+5vw,6rem)] leading-[0.92] tracking-[-0.02em] font-semibold text-bone"
        >
          <Line index={1}>{siteConfig.headline.lines[0]}</Line>
          <Line index={2}>
            {siteConfig.headline.lines[1]}{" "}
            <span className="text-filament">
              {siteConfig.headline.hot}
            </span>
          </Line>
          <Line index={3}>{siteConfig.headline.lines[2]}</Line>
        </h1>

        <div className="mt-8 grid items-end gap-8 sm:mt-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              data-rise
              className="max-w-2xl rounded-r-2xl border-l-2 border-filament bg-gradient-to-r from-filament/[0.12] via-filament/[0.05] to-transparent px-5 py-4 text-lede font-medium leading-relaxed text-bone sm:px-6 sm:py-5"
            >
              {hero.subhead}
            </p>
          </div>
          <div data-fade className="lg:col-span-5 lg:justify-self-end" style={{ "--i": 0 } as CSSProperties}>
            {actions}
            <p className="mt-4 max-w-md text-sm text-ash">We check your workflow and software before quoting a build. Ongoing management is optional.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
