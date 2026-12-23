import { SITE_CONFIG } from "../config/siteConfig";
import { FadeUp } from "./MotionPrimitives";

export function CoachingSection() {
  return (
    <section
      id="coaching"
      className="border-t brass-rule bg-moss py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <FadeUp className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-caps text-brass">{SITE_CONFIG.coaching.kicker}</p>
            <h2 className="font-headline section-title mt-3 text-beige">
              {SITE_CONFIG.coaching.heading}
            </h2>
          </div>
          <p className="prose-measure text-[17px] leading-[1.65] text-sage lg:col-span-5">
            {SITE_CONFIG.coaching.intro}
          </p>
        </FadeUp>

        {/* Horizontal hairline bands — varied from card grids, speciality-only */}
        <div className="mt-14 divide-y divide-brass/30 border-y brass-rule">
          {SITE_CONFIG.coaching.roles.map((role, idx) => (
            <FadeUp
              key={role.speciality}
              delay={idx * 0.08}
              className="grid grid-cols-1 gap-6 py-9 md:grid-cols-12 md:items-start md:gap-8 md:py-11"
            >
              <div className="flex items-baseline gap-5 md:col-span-5">
                <span className="tabular-nums text-xs font-semibold tracking-[0.14em] text-brass">
                  {role.index}
                </span>
                <h3 className="font-headline text-[2.2rem] text-beige md:text-[2.75rem]">
                  {role.speciality}
                </h3>
              </div>

              <div className="md:col-span-4">
                <p className="font-editorial text-[1.15rem] leading-[1.45] text-beige/95">
                  {role.focus}
                </p>
              </div>

              <ul className="space-y-2 md:col-span-3">
                {role.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-sage"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1 w-1 shrink-0 bg-brass"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
