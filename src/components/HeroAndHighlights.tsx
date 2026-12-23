import { motion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { FadeUp, GoldSparkle, SafeImage } from "./MotionPrimitives";

export function HeroAndHighlights() {
  return (
    <>
      <section
        id="top"
        className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-pine"
      >
        {/* Full-bleed dark gym photograph with subtle slow zoom */}
        <div className="absolute inset-0 overflow-hidden">
          <SafeImage
            src={SITE_CONFIG.hero.image}
            alt={SITE_CONFIG.hero.imageAlt}
            loading="eager"
            decoding="sync"
            className="hero-bg-zoom h-full w-full object-cover object-center"
          />
          <div className="hero-scrim absolute inset-0" aria-hidden="true" />
          <div className="hero-vignette absolute inset-0" aria-hidden="true" />
        </div>

        {/* Left-aligned editorial hero content */}
        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 pb-16 pt-32 md:px-10 md:pb-24 md:pt-40">
          <div className="relative max-w-[780px]">
            {/* Gold sparkle reserved strictly behind the hero headline */}
            <div className="pointer-events-none absolute -inset-x-6 -inset-y-8">
              <GoldSparkle variant="hero" />
            </div>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="label-caps relative z-10 text-brass"
            >
              {SITE_CONFIG.hero.kicker}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-headline hero-title relative z-10 mt-4 text-beige"
            >
              {SITE_CONFIG.hero.headline}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-6 max-w-[54ch] text-[17px] leading-[1.65] text-beige/85"
            >
              {SITE_CONFIG.hero.subtext}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#trial"
                className="inline-flex min-h-12 whitespace-nowrap shrink-0 items-center justify-center rounded-[4px] bg-brass px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-pine transition-colors hover:bg-brass-lit"
              >
                {SITE_CONFIG.hero.primaryCta}
              </a>
              <a
                href="#plans"
                className="inline-flex min-h-12 whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-[4px] border brass-rule px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-beige transition-colors hover:border-brass-lit hover:text-brass-lit"
              >
                <span>{SITE_CONFIG.hero.secondaryCta}</span>
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 3: Highlights Strip */}
      <section
        aria-label="Club highlights"
        className="border-y brass-rule bg-moss"
      >
        <div className="mx-auto max-w-[1320px] px-5 md:px-10">
          <div className="grid grid-cols-1 divide-y divide-brass/25 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x lg:divide-brass/25">
            {SITE_CONFIG.highlights.map((item, idx) => (
              <FadeUp
                key={item.label}
                delay={idx * 0.06}
                className={`py-7 sm:px-6 lg:py-9 lg:px-7 ${
                  idx % 2 === 0 ? "sm:pl-0" : "sm:border-l sm:border-brass/25 sm:pr-0 lg:border-l-0"
                } ${idx >= 2 ? "sm:border-t sm:border-brass/25 lg:border-t-0" : ""} ${
                  idx === 0 ? "lg:pl-0" : ""
                } ${idx === 3 ? "lg:pr-0" : ""}`}
              >
                <p className="label-caps text-brass">{item.label}</p>
                <p className="mt-2.5 text-[15px] leading-[1.55] text-sage">
                  {item.detail}
                </p>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
