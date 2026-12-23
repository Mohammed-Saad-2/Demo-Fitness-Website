import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../config/siteConfig";
import { FadeUp, SafeImage } from "./MotionPrimitives";

export function ProgramsSection() {
  const [activeId, setActiveId] = useState(SITE_CONFIG.programs.items[0].id);
  const activeProgram =
    SITE_CONFIG.programs.items.find((p) => p.id === activeId) ??
    SITE_CONFIG.programs.items[0];

  return (
    <section
      id="programs"
      className="border-t brass-rule bg-moss py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <FadeUp className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="label-caps text-brass">{SITE_CONFIG.programs.kicker}</p>
            <h2 className="font-headline section-title mt-3 text-beige">
              {SITE_CONFIG.programs.heading}
            </h2>
          </div>
          <p className="prose-measure max-w-[44ch] text-[17px] leading-[1.65] text-sage">
            {SITE_CONFIG.programs.intro}
          </p>
        </FadeUp>

        {/* Asymmetric editorial list + detail preview */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive program index */}
          <div className="divide-y divide-brass/30 border-y brass-rule lg:col-span-6">
            {SITE_CONFIG.programs.items.map((program) => {
              const isActive = program.id === activeId;
              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setActiveId(program.id)}
                  onMouseEnter={() => setActiveId(program.id)}
                  aria-expanded={isActive}
                  className="group w-full py-6 text-left transition-colors focus-visible:bg-pine/40"
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <div className="flex items-baseline gap-4">
                      <span
                        className={`tabular-nums text-xs font-semibold tracking-[0.14em] transition-colors ${
                          isActive ? "text-brass-lit" : "text-sage"
                        }`}
                      >
                        {program.index}
                      </span>
                      <h3
                        className={`font-headline text-[2rem] tracking-[0.02em] transition-colors md:text-[2.5rem] ${
                          isActive
                            ? "text-brass-lit"
                            : "text-beige group-hover:text-brass-lit"
                        }`}
                      >
                        {program.name}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                        isActive
                          ? "translate-x-0.5 -translate-y-0.5 text-brass-lit"
                          : "text-sage group-hover:text-beige"
                      }`}
                      strokeWidth={1.6}
                    />
                  </div>
                  <p className="mt-2 max-w-[48ch] pl-8 text-[15px] leading-[1.6] text-sage">
                    {program.summary}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Active program photograph & editorial breakdown */}
          <div className="lg:col-span-6">
            <div className="sticky top-24 overflow-hidden rounded-[4px] border brass-rule bg-pine">
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-pine">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeProgram.id}
                    initial={{ opacity: 0.2, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.2 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <SafeImage
                      src={activeProgram.image}
                      alt={activeProgram.imageAlt}
                      className="h-full w-full object-cover object-center"
                    />
                  </motion.div>
                </AnimatePresence>
                <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
                <p className="label-caps absolute bottom-4 left-6 text-brass-lit">
                  {activeProgram.index} · {activeProgram.name}
                </p>
              </div>

              <div className="p-6 md:p-8">
                <p className="font-editorial text-[1.2rem] leading-[1.45] text-beige md:text-[1.35rem]">
                  {activeProgram.description}
                </p>
                <p className="mt-5 text-sm text-sage">{activeProgram.focus}</p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t brass-rule pt-5">
                  <span className="text-xs uppercase tracking-[0.12em] text-sage">
                    {activeProgram.scheduleNote}
                  </span>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi ${SITE_CONFIG.brand.name}, I would like to try the ${activeProgram.name} program during a free trial session.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex whitespace-nowrap items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass transition-colors hover:text-brass-lit"
                  >
                    <span>Ask on WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
