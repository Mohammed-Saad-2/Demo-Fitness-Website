import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "../config/siteConfig";
import { FadeUp, GoldSparkle } from "./MotionPrimitives";

export function MembershipPlans() {
  return (
    <section
      id="plans"
      className="border-t brass-rule bg-pine py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <FadeUp className="max-w-[660px]">
          <p className="label-caps text-brass">{SITE_CONFIG.plans.kicker}</p>
          <h2 className="font-headline section-title mt-3 text-beige">
            {SITE_CONFIG.plans.heading}
          </h2>
          <p className="prose-measure mt-4 text-[17px] leading-[1.65] text-sage">
            {SITE_CONFIG.plans.intro}
          </p>
        </FadeUp>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {SITE_CONFIG.plans.items.map((plan, idx) => {
            const enquireUrl = buildWhatsAppUrl(
              `Hi ${SITE_CONFIG.brand.name}, I would like to enquire about the ${plan.name} (${plan.duration}) membership plan.`
            );

            return (
              <FadeUp
                key={plan.id}
                delay={idx * 0.08}
                className="flex h-full hover:relative hover:z-20"
              >
                <motion.article
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[4px] border p-7 transition-colors duration-200 will-change-transform md:p-9 ${
                    plan.highlight
                      ? "border-brass bg-moss lg:-my-3 hover:border-brass-lit"
                      : "brass-rule bg-moss/65 hover:border-brass"
                  }`}
                >
                  {/* Gold sparkle reserved strictly for the highlighted plan */}
                  {plan.highlight && <GoldSparkle variant="plan" />}

                  <div className="relative z-10">
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="label-caps text-brass">{plan.duration}</p>
                      {plan.badge && (
                        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-brass-lit">
                          {plan.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="font-headline mt-3 text-[2.75rem] text-beige md:text-[3.25rem]">
                      {plan.name}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.6] text-sage">
                      {plan.tagline}
                    </p>

                    <div className="my-7 border-t brass-rule" />

                    <ul className="space-y-3.5">
                      {plan.includes.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 text-[15px] leading-[1.55] text-beige/90"
                        >
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-brass"
                            strokeWidth={2}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="relative z-10 mt-10 pt-2">
                    <a
                      href={enquireUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex min-h-12 w-full items-center justify-center rounded-[4px] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                        plan.highlight
                          ? "bg-brass text-pine hover:bg-brass-lit"
                          : "border brass-rule text-beige hover:border-brass-lit hover:bg-brass hover:text-pine"
                      }`}
                    >
                      Enquire for Price
                    </a>
                  </div>
                </motion.article>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
