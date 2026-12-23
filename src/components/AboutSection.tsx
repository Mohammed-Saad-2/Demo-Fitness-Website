import { SITE_CONFIG } from "../config/siteConfig";
import { FadeUp, SafeImage } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section id="about" className="relative bg-pine py-20 md:py-28 lg:py-32">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 items-stretch gap-12 px-5 md:px-10 lg:grid-cols-12 lg:gap-16">
        {/* Left editorial text column */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <FadeUp>
            <p className="label-caps text-brass">{SITE_CONFIG.about.kicker}</p>
            <h2 className="font-headline section-title mt-3 text-beige">
              {SITE_CONFIG.about.heading}
            </h2>

            <blockquote className="font-editorial mt-8 max-w-[28ch] text-[1.45rem] leading-[1.35] text-beige md:text-[1.75rem]">
              &ldquo;{SITE_CONFIG.about.quote}&rdquo;
            </blockquote>

            <div className="mt-8 space-y-5">
              {SITE_CONFIG.about.paragraphs.map((paragraph, i) => (
                <p
                  key={i}
                  className="prose-measure text-[17px] leading-[1.65] text-sage"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </FadeUp>

          <FadeUp delay={0.14} className="mt-12 border-t brass-rule pt-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {SITE_CONFIG.about.pillars.map((pillar) => (
                <div key={pillar.title}>
                  <h3 className="text-sm font-semibold tracking-[0.04em] text-beige">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-[15px] leading-[1.55] text-sage">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </FadeUp>
        </div>

        {/* Right portrait image bleeding toward outer edge on large screens */}
        <FadeUp delay={0.1} className="lg:col-span-5 lg:-mr-10">
          <div className="relative h-full min-h-[420px] w-full overflow-hidden rounded-[4px] bg-moss lg:min-h-[580px] lg:rounded-r-none">
            <SafeImage
              src={SITE_CONFIG.about.image}
              alt={SITE_CONFIG.about.imageAlt}
              className="h-full w-full object-cover object-top"
            />
            <div className="image-scrim-bottom absolute inset-0" aria-hidden="true" />
            <p className="label-caps absolute bottom-5 left-5 right-5 text-beige/85">
              {SITE_CONFIG.brand.fullLocationLine}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
