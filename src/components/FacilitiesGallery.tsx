import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { SITE_CONFIG } from "../config/siteConfig";
import { FadeUp, SafeImage } from "./MotionPrimitives";

export function FacilitiesGallery() {
  const items = SITE_CONFIG.facilities.items;
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? null : (i - 1 + items.length) % items.length
    );
  }, [items.length]);
  const next = useCallback(() => {
    setSelectedIndex((i) => (i === null ? null : (i + 1) % items.length));
  }, [items.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, close, prev, next]);

  const activeItem = selectedIndex !== null ? items[selectedIndex] : null;

  return (
    <section
      id="facilities"
      className="border-t brass-rule bg-pine py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <FadeUp className="max-w-[680px]">
          <p className="label-caps text-brass">{SITE_CONFIG.facilities.kicker}</p>
          <h2 className="font-headline section-title mt-3 text-beige">
            {SITE_CONFIG.facilities.heading}
          </h2>
          <p className="prose-measure mt-4 text-[17px] leading-[1.65] text-sage">
            {SITE_CONFIG.facilities.intro}
          </p>
        </FadeUp>

        {/* Asymmetric editorial grid */}
        <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Tile 0: Wide leading feature */}
          <FadeUp className="md:col-span-8">
            <button
              type="button"
              onClick={() => setSelectedIndex(0)}
              className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[4px] border border-transparent bg-moss text-left transition-colors hover:border-brass"
            >
              <SafeImage
                src={items[0].image}
                alt={items[0].imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="label-caps text-brass-lit">{items[0].zone}</p>
                  <p className="mt-1 font-editorial text-xl text-beige">
                    {items[0].title}
                  </p>
                </div>
                <span className="hidden text-xs uppercase tracking-[0.12em] text-beige/80 sm:inline">
                  Expand
                </span>
              </div>
            </button>
          </FadeUp>

          {/* Tile 1: Tall vertical accent */}
          <FadeUp delay={0.08} className="md:col-span-4 md:row-span-2">
            <button
              type="button"
              onClick={() => setSelectedIndex(1)}
              className="group relative block h-full min-h-[380px] w-full overflow-hidden rounded-[4px] border border-transparent bg-moss text-left transition-colors hover:border-brass md:min-h-0"
            >
              <SafeImage
                src={items[1].image}
                alt={items[1].imageAlt}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="label-caps text-brass-lit">{items[1].zone}</p>
                <p className="mt-1 font-editorial text-xl text-beige">
                  {items[1].title}
                </p>
              </div>
            </button>
          </FadeUp>

          {/* Tile 2: Conditioning lane */}
          <FadeUp delay={0.12} className="md:col-span-4">
            <button
              type="button"
              onClick={() => setSelectedIndex(2)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-transparent bg-moss text-left transition-colors hover:border-brass"
            >
              <SafeImage
                src={items[2].image}
                alt={items[2].imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="label-caps text-brass-lit">{items[2].zone}</p>
                <p className="mt-1 font-editorial text-lg text-beige">
                  {items[2].title}
                </p>
              </div>
            </button>
          </FadeUp>

          {/* Tile 4: Coaching platform */}
          <FadeUp delay={0.16} className="md:col-span-4">
            <button
              type="button"
              onClick={() => setSelectedIndex(4)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[4px] border border-transparent bg-moss text-left transition-colors hover:border-brass"
            >
              <SafeImage
                src={items[4].image}
                alt={items[4].imageAlt}
                className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute bottom-4 left-5 right-5">
                <p className="label-caps text-brass-lit">{items[4].zone}</p>
                <p className="mt-1 font-editorial text-lg text-beige">
                  {items[4].title}
                </p>
              </div>
            </button>
          </FadeUp>

          {/* Tile 3: Full-width free-weights panorama */}
          <FadeUp delay={0.2} className="md:col-span-12">
            <button
              type="button"
              onClick={() => setSelectedIndex(3)}
              className="group relative block aspect-[16/9] w-full overflow-hidden rounded-[4px] border border-transparent bg-moss text-left transition-colors hover:border-brass md:aspect-[21/8]"
            >
              <SafeImage
                src={items[3].image}
                alt={items[3].imageAlt}
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
              <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                <div>
                  <p className="label-caps text-brass-lit">{items[3].zone}</p>
                  <p className="mt-1 font-editorial text-xl text-beige md:text-2xl">
                    {items[3].title}
                  </p>
                </div>
                <p className="max-w-[42ch] text-sm text-beige/80">
                  {items[3].caption}
                </p>
              </div>
            </button>
          </FadeUp>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={close}
            className="fixed inset-0 z-50 flex items-center justify-center bg-pine/95 p-4 backdrop-blur-sm md:p-10"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[1040px] flex-col overflow-hidden rounded-[4px] border brass-rule bg-moss"
            >
              <div className="flex items-center justify-between border-b brass-rule px-5 py-4">
                <div>
                  <p className="label-caps text-brass">
                    {activeItem.zone} ·{" "}
                    <span className="tabular-nums">
                      {selectedIndex + 1} / {items.length}
                    </span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close gallery lightbox"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border brass-rule text-beige transition-colors hover:border-brass-lit hover:text-brass-lit"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full bg-pine">
                <SafeImage
                  src={activeItem.image}
                  alt={activeItem.imageAlt}
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={prev}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] border brass-rule bg-pine/85 text-beige transition-colors hover:border-brass-lit hover:text-brass-lit"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={next}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[4px] border brass-rule bg-pine/85 text-beige transition-colors hover:border-brass-lit hover:text-brass-lit"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <div className="border-t brass-rule px-5 py-5 md:px-7">
                <h3 className="font-editorial text-xl text-beige">
                  {activeItem.title}
                </h3>
                <p className="mt-1.5 text-[15px] text-sage">{activeItem.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
